import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config();
const memorySize = config.getNumber("memorySize") ?? 256;
const stack = pulumi.getStack();

const role = new aws.iam.Role("status-role", {
    assumeRolePolicy: aws.iam.assumeRolePolicyForPrincipal({ Service: "lambda.amazonaws.com" }),
});

new aws.iam.RolePolicyAttachment("status-logs", {
    role: role.name,
    policyArn: aws.iam.ManagedPolicy.AWSLambdaBasicExecutionRole,
});

const functionName = `status-${stack}`;

const logGroup = new aws.cloudwatch.LogGroup("status-logs", {
    name: `/aws/lambda/${functionName}`,
    retentionInDays: 7,
});

export const fn = new aws.lambda.Function("status", {
    name: functionName,
    runtime: aws.lambda.Runtime.NodeJS22dX,
    handler: "index.handler",
    role: role.arn,
    timeout: 10,
    memorySize,
    code: new pulumi.asset.FileArchive("./handler"),
    environment: { variables: { STAGE: stack } },
}, { dependsOn: [logGroup] });

export const functionUrl = new aws.lambda.FunctionUrl("status-url", {
    functionName: fn.name,
    authorizationType: "NONE",
});

new aws.lambda.Permission("status-url-invoke", {
    function: fn.name,
    action: "lambda:InvokeFunctionUrl",
    principal: "*",
    functionUrlAuthType: "NONE",
});

new aws.lambda.Permission("status-invoke-via-url", {
    function: fn.name,
    action: "lambda:InvokeFunction",
    principal: "*",
    invokedViaFunctionUrl: true,
});

export const url = functionUrl.functionUrl;
export { logGroup };
