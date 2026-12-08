// acme-commerce on AWS.
//
// Two Go services from https://github.com/dirien/acme-commerce run on ECS Fargate.
// The only public endpoint is an API Gateway HTTP API. It sends each API route
// through a VPC link to one internal Application Load Balancer, which forwards
// it to the service that owns the path:
//   orders    :8080  /orders*                     (calls inventory through Service Connect)
//   inventory :8081  /products*, /reservations*
// Neither the ALB nor the tasks accept traffic from the internet.
// Plus the DynamoDB orders ledger.
//
// Modeled on docker-pulumi/solutions/aws-dbc-done/index.ts, with a local build
// instead of Docker Build Cloud. Credentials come from the ESC environment the
// stack imports (Pulumi.dev.yaml); nothing here reads or stores a key.
import * as aws from "@pulumi/aws";
import * as awsx from "@pulumi/awsx";
import * as dockerBuild from "@pulumi/docker-build";
import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config();
const stack = pulumi.getStack();

// One provider for the whole program. The region is pinned in Pulumi.dev.yaml
// (aws:region) and every taggable resource gets the three house-rule tags.
// Pass `provider` to custom resources and `providers` to awsx components:
// a resource on the default provider would miss the tags.
const provider = new aws.Provider("aws", {
    region: new pulumi.Config("aws").require("region") as aws.Region,
    defaultTags: {
        tags: {
            Owner: config.get("owner") ?? "platform-team",
            Workshop: config.get("workshop") ?? "onboarding-your-first-non-human-platform-engineer",
            ManagedBy: "pulumi",
        },
    },
});
const opts: pulumi.CustomResourceOptions = { provider };
const componentOpts: pulumi.ComponentResourceOptions = { providers: [provider] };

// ---------------------------------------------------------------------------
// Network: the default VPC, public subnets (no NAT), three security groups.
// The chain is API Gateway VPC link -> internal ALB -> tasks; each group only
// accepts traffic from the one before it.
// ---------------------------------------------------------------------------
const vpc = new awsx.ec2.DefaultVpc("default-vpc", {}, componentOpts);

// The VPC link's network interfaces only talk to the ALB listener.
const vpcLinkSg = new aws.ec2.SecurityGroup("vpc-link-sg", {
    vpcId: vpc.vpcId,
    description: "acme-commerce API Gateway VPC link: HTTP to the internal ALB",
    egress: [{ protocol: "tcp", fromPort: 80, toPort: 80, cidrBlocks: ["0.0.0.0/0"] }],
}, opts);

const albSg = new aws.ec2.SecurityGroup("alb-sg", {
    vpcId: vpc.vpcId,
    description: "acme-commerce internal ALB: HTTP from the API Gateway VPC link only",
    ingress: [{ protocol: "tcp", fromPort: 80, toPort: 80, securityGroups: [vpcLinkSg.id] }],
    egress: [{ protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] }],
}, opts);

// The tasks accept traffic from the ALB, and from each other (orders -> inventory
// through the Service Connect proxy). Egress is open so the tasks can pull from ECR.
// The tasks get a public IP only for that pull (there is no NAT); no ingress rule
// admits the internet, so the IP is not an endpoint.
const servicesSg = new aws.ec2.SecurityGroup("services-sg", {
    vpcId: vpc.vpcId,
    description: "acme-commerce tasks: app ports from the ALB and from each other",
    ingress: [
        { protocol: "tcp", fromPort: 8080, toPort: 8081, securityGroups: [albSg.id] },
        { protocol: "tcp", fromPort: 8080, toPort: 8081, self: true },
    ],
    egress: [{ protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] }],
}, opts);

// ---------------------------------------------------------------------------
// Cluster, with a Service Connect namespace so orders can reach inventory by name.
// ---------------------------------------------------------------------------
const namespace = new aws.servicediscovery.HttpNamespace("acme", {
    name: `acme-${stack}`,
    description: "Service Connect namespace for acme-commerce",
}, opts);

const cluster = new aws.ecs.Cluster("cluster", {
    serviceConnectDefaults: { namespace: namespace.arn },
}, opts);

// ---------------------------------------------------------------------------
// Images: built from the public acme-commerce repository and pushed to one ECR
// repository, tagged :orders and :inventory.
// ---------------------------------------------------------------------------
const repo = new awsx.ecr.Repository("repo", { forceDelete: true }, componentOpts);

const auth = aws.ecr.getAuthorizationTokenOutput({
    registryId: repo.repository.registryId,
}, { provider });

// The build context is the repository root: both services share a Go workspace
// (go.work, pkg/httpx), so a per-service context would not compile.
// The provider checks a relative Dockerfile path on the local disk, so each
// Dockerfile is given as the raw URL of services/<name>/Dockerfile at the same
// ref as the context. Change acmeRef to build another branch, tag or commit.
const acmeRepo = "dirien/acme-commerce";
const acmeRef = config.get("acmeRef") ?? "main";

function buildImage(service: "orders" | "inventory"): dockerBuild.Image {
    return new dockerBuild.Image(service, {
        // Build and push only on `pulumi up`. The agent previews with read-only
        // credentials and may have no Docker daemon, so preview must not build.
        buildOnPreview: false,
        context: { location: `https://github.com/${acmeRepo}.git#${acmeRef}` },
        dockerfile: {
            location: `https://raw.githubusercontent.com/${acmeRepo}/${acmeRef}/services/${service}/Dockerfile`,
        },
        platforms: [dockerBuild.Platform.Linux_amd64],
        push: true,
        registries: [{
            address: repo.repository.repositoryUrl,
            username: auth.userName,
            password: auth.password,
        }],
        tags: [pulumi.interpolate`${repo.repository.repositoryUrl}:${service}`],
    });
}

const ordersImage = buildImage("orders");
const inventoryImage = buildImage("inventory");

// ---------------------------------------------------------------------------
// Internal load balancer, reachable only through the API Gateway VPC link.
// An ALB cannot rewrite paths, so the services keep their own paths and the
// listener routes on them:
//   /orders*                    -> orders
//   /products*, /reservations*  -> inventory
//   anything else               -> 404
// awsx always creates a default target group; it is the orders target group.
// ---------------------------------------------------------------------------
const healthCheck = { path: "/healthz", matcher: "200", interval: 15, healthyThreshold: 2 };

const alb = new awsx.lb.ApplicationLoadBalancer("alb", {
    internal: true,
    subnetIds: vpc.publicSubnetIds,
    securityGroups: [albSg.id],
    defaultSecurityGroup: { skip: true },
    defaultTargetGroup: {
        port: 8080,
        protocol: "HTTP",
        targetType: "ip",
        healthCheck,
    },
    listener: {
        port: 80,
        protocol: "HTTP",
        defaultActions: [{
            type: "fixed-response",
            fixedResponse: { contentType: "text/plain", statusCode: "404", messageBody: "no route" },
        }],
    },
}, componentOpts);

const ordersTg = alb.defaultTargetGroup;
const inventoryTg = new aws.lb.TargetGroup("inventory", {
    vpcId: vpc.vpcId,
    port: 8081,
    protocol: "HTTP",
    targetType: "ip",
    healthCheck,
}, opts);

const listenerArn = alb.listeners.apply(listeners => listeners![0].arn);

const ordersRule = new aws.lb.ListenerRule("orders", {
    listenerArn,
    priority: 10,
    conditions: [{ pathPattern: { values: ["/orders*"] } }],
    actions: [{ type: "forward", targetGroupArn: ordersTg.arn }],
}, opts);

const inventoryRule = new aws.lb.ListenerRule("inventory", {
    listenerArn,
    priority: 20,
    conditions: [{ pathPattern: { values: ["/products*", "/reservations*"] } }],
    actions: [{ type: "forward", targetGroupArn: inventoryTg.arn }],
}, opts);

// ---------------------------------------------------------------------------
// API Gateway: the one public endpoint. An HTTP API with a VPC link to the
// internal ALB listener. The routes are the services' public API (from the
// acme-commerce OpenAPI specs); any other path, /healthz included, gets a 404
// from API Gateway and never reaches the VPC. Paths pass through unchanged, so
// the ALB rules above pick the service. A new endpoint needs a route here and,
// for a new path prefix, a listener rule.
// ---------------------------------------------------------------------------
const vpcLink = new aws.apigatewayv2.VpcLink("acme", {
    name: `acme-${stack}`,
    subnetIds: vpc.publicSubnetIds,
    securityGroupIds: [vpcLinkSg.id],
}, opts);

const api = new aws.apigatewayv2.Api("acme", {
    name: `acme-commerce-${stack}`,
    protocolType: "HTTP",
    description: "acme-commerce public API",
}, opts);

const albIntegration = new aws.apigatewayv2.Integration("alb", {
    apiId: api.id,
    integrationType: "HTTP_PROXY",
    integrationMethod: "ANY",
    integrationUri: listenerArn,
    connectionType: "VPC_LINK",
    connectionId: vpcLink.id,
    payloadFormatVersion: "1.0",
}, opts);

const routeKeys: Record<string, string> = {
    "list-orders": "GET /orders",
    "create-order": "POST /orders",
    "list-products": "GET /products",
    "get-product": "GET /products/{sku}",
    "create-reservation": "POST /reservations",
};
const routes = Object.entries(routeKeys).map(([name, routeKey]) =>
    new aws.apigatewayv2.Route(name, {
        apiId: api.id,
        routeKey,
        target: pulumi.interpolate`integrations/${albIntegration.id}`,
    }, opts));

// $default stage with auto-deploy: route changes go live on `pulumi up`.
// The throttle caps what the public endpoint can push into the services.
const apiStage = new aws.apigatewayv2.Stage("default", {
    apiId: api.id,
    name: "$default",
    autoDeploy: true,
    defaultRouteSettings: { throttlingBurstLimit: 100, throttlingRateLimit: 50 },
}, { ...opts, dependsOn: routes });

// ---------------------------------------------------------------------------
// Services. Service Connect needs a named port mapping. inventory publishes
// the alias inventory:8081 in the namespace; orders is a client of it.
// ---------------------------------------------------------------------------
const networkConfiguration = {
    subnets: vpc.publicSubnetIds,
    securityGroups: [servicesSg.id],
    assignPublicIp: true,
};

const inventory = new awsx.ecs.FargateService("inventory", {
    cluster: cluster.arn,
    networkConfiguration,
    serviceConnectConfiguration: {
        enabled: true,
        namespace: namespace.arn,
        services: [{
            portName: "http",
            discoveryName: "inventory",
            clientAlias: [{ dnsName: "inventory", port: 8081 }],
        }],
    },
    taskDefinitionArgs: {
        container: {
            name: "inventory",
            image: inventoryImage.ref,
            cpu: 256,
            memory: 512,
            essential: true,
            environment: [{ name: "PORT", value: "8081" }],
            portMappings: [{
                name: "http",
                appProtocol: "http",
                containerPort: 8081,
                targetGroup: inventoryTg,
            }],
        },
    },
}, { ...componentOpts, dependsOn: [inventoryRule] });

const orders = new awsx.ecs.FargateService("orders", {
    cluster: cluster.arn,
    networkConfiguration,
    serviceConnectConfiguration: {
        enabled: true,
        namespace: namespace.arn,
    },
    taskDefinitionArgs: {
        container: {
            name: "orders",
            image: ordersImage.ref,
            cpu: 256,
            memory: 512,
            essential: true,
            environment: [
                { name: "PORT", value: "8080" },
                // The Service Connect alias inventory publishes above.
                { name: "INVENTORY_URL", value: "http://inventory:8081" },
            ],
            portMappings: [{
                name: "http",
                appProtocol: "http",
                containerPort: 8080,
                targetGroup: ordersTg,
            }],
        },
    },
    // Start orders after inventory, so its first calls find the alias.
}, { ...componentOpts, dependsOn: [ordersRule, inventory] });

// ---------------------------------------------------------------------------
// The orders ledger. Stateful: see AGENTS.md before you change it.
//
// The table has a fixed name, so a replacement has to delete it first.
// `protect` is on for `dev` only, so that review stacks can be destroyed.
// ---------------------------------------------------------------------------
const ledger = new aws.dynamodb.Table("ledger", {
    name: `acme-orders-ledger-${stack}`,
    billingMode: "PAY_PER_REQUEST",
    hashKey: "orderId",
    attributes: [{ name: "orderId", type: "S" }],
}, { ...opts, deleteBeforeReplace: true, protect: stack === "dev" });

// The $default stage serves at the API root. apiEndpoint has no trailing slash,
// so `$URL/products` works. Waiting on the stage keeps the URL from appearing
// before it serves.
export const url = pulumi.all([api.apiEndpoint, apiStage.id]).apply(([endpoint]) => endpoint);
export const tableName = ledger.name;
export const ordersService = orders.service.name;
export const inventoryService = inventory.service.name;
