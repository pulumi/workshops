// Onboarding a non-human platform engineer, as code.
//
//   1. The badge for AWS     an IAM role that can look but not touch
//   2. The key cabinet       an ESC environment that hands out that role, for an hour
//   3. The badge for Pulumi  a role that can preview one stack and open two environments
//   4. The contract          the Pulumi Agent: instructions, role and tools
import * as fs from "fs";
import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";
import * as pulumiservice from "@pulumi/pulumiservice";

const orgName = pulumi.getOrganization();
const config = new pulumi.Config();
const entireRepo = config.require("entireRepo");
const escProject = "onboarding-agent";
const escName = "agent-readonly";

const provider = new aws.Provider("aws", {
    region: new pulumi.Config("aws").require("region") as aws.Region,
    defaultTags: {
        tags: {
            Owner: "platform-team",
            Workshop: "onboarding-your-first-non-human-platform-engineer",
            ManagedBy: "pulumi",
        },
    },
});

// 1. The badge for AWS. Only the ESC environment below can assume this role.
// The OIDC provider already exists in the account and is shared, so look it up.
const oidcHost = "api.pulumi.com/oidc";
const oidc = aws.iam.getOpenIdConnectProviderOutput({ url: `https://${oidcHost}` }, { provider });

const awsRole = new aws.iam.Role("agent-readonly", {
    name: "acme-agent-readonly",
    description: "Read-only AWS access for the acme-commerce platform agent, through Pulumi ESC",
    assumeRolePolicy: pulumi.jsonStringify({
        Version: "2012-10-17",
        Statement: [{
            Effect: "Allow",
            Principal: { Federated: oidc.arn },
            Action: "sts:AssumeRoleWithWebIdentity",
            Condition: {
                StringEquals: {
                    [`${oidcHost}:aud`]: `aws:${orgName}`,
                    [`${oidcHost}:sub`]: `pulumi:environments:org:${orgName}:env:${escProject}/${escName}`,
                },
            },
        }],
    }),
}, { provider });

const readOnly = new aws.iam.RolePolicyAttachment("agent-readonly", {
    role: awsRole.name,
    policyArn: "arn:aws:iam::aws:policy/ReadOnlyAccess",
}, { provider });

// ReadOnlyAccess also reads data. The agent may look at infrastructure, not at data.
const denyData = new aws.iam.RolePolicy("deny-data-plane-reads", {
    role: awsRole.name,
    policy: JSON.stringify({
        Version: "2012-10-17",
        Statement: [{
            Sid: "DenyDataPlaneReads",
            Effect: "Deny",
            Action: [
                "s3:GetObject*",
                "dynamodb:GetItem", "dynamodb:BatchGetItem", "dynamodb:Query", "dynamodb:Scan",
                "dynamodb:GetRecords", "dynamodb:PartiQLSelect",
                "ssm:GetParameter", "ssm:GetParameters", "ssm:GetParametersByPath",
                "secretsmanager:GetSecretValue",
                "logs:GetLogEvents", "logs:FilterLogEvents", "logs:StartQuery", "logs:GetQueryResults",
                "kinesis:GetRecords",
                "sqs:ReceiveMessage",
            ],
            Resource: "*",
        }],
    }),
}, { provider });

// 2. The key cabinet. No imports, so it can never reach the deploy credentials.
const readonlyEnv = new pulumiservice.Environment("agent-readonly", {
    organization: orgName,
    project: escProject,
    name: escName,
    yaml: awsRole.arn.apply(arn => new pulumi.asset.StringAsset(
        fs.readFileSync("../esc/agent-readonly.yaml", "utf8")
            .replace("__ROLE_ARN__", arn)
            .replace("__REGION__", "us-east-2"))),
}, { dependsOn: [readOnly, denyData] });

// The login for Entire's shared memory, created by hand: an Entire service account
// with the role reader. It can recall memories, not write them or push code.
const entireEnv = pulumiservice.getEnvironmentOutput({ organizationName: orgName, projectName: escProject, name: "entire" });

// 3. The badge for Pulumi Cloud. Stack read is enough to preview. Without
// stack:write, Pulumi Cloud refuses `pulumi up`, whatever the agent is told.
const shop = pulumiservice.getStackOutput({
    organizationName: orgName,
    projectName: "acme-commerce-infra",
    stackName: "dev",
});
const { RbacStackScope: stackScope, RbacEnvironmentScope: envScope } = pulumiservice;

const badge = new pulumiservice.OrganizationRole("badge", {
    organizationName: orgName,
    name: "acme-platform-agent",
    description: "Preview acme-commerce-infra/dev with read-only AWS credentials. No updates.",
    permissions: pulumiservice.buildRolePermissionsOutput({
        stackRules: [{
            id: shop.stackId,
            scopes: [stackScope.StackRead, stackScope.StackExport, stackScope.StackDecrypt, stackScope.StackEncrypt],
        }],
        environmentRules: [{
            id: readonlyEnv.environmentId.apply(id => id!),
            scopes: [envScope.EnvironmentRead, envScope.EnvironmentOpen],
        }, {
            id: entireEnv.environmentId,
            scopes: [envScope.EnvironmentRead, envScope.EnvironmentOpen],
        }],
    }).permissions,
});

// 4. The contract.
const agent = new pulumiservice.api.agents.Definition("platform-engineer", {
    orgName,
    name: "acme-platform-engineer",
    displayName: "Acme Platform Engineer",
    purpose: "Takes acme-commerce infrastructure tickets from Linear and opens trails in Entire.",
    customInstructions: fs.readFileSync("instructions.md", "utf8")
        .replace(/{{org}}/g, orgName)
        .replace(/{{repo}}/g, entireRepo),
    roleId: badge.roleId,
    enabledIntegrations: [{ id: "linear" }],
    // Routine steps run on their own; sensitive ones wait for a person.
    approvalMode: "balanced",
});

export const agentName = agent.displayName;
export const agentId = agent.definitionID;
