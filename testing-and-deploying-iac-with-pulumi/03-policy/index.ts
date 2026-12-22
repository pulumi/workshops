import * as aws from "@pulumi/aws";
import { PolicyPack, validateResourceOfType } from "@pulumi/policy";

const allowedRuntimes = ["nodejs22.x"];

new PolicyPack("status-app-policies", {
    policies: [
        {
            name: "log-groups-set-retention",
            description: "CloudWatch log groups must set retentionInDays so logs do not pile up forever.",
            enforcementLevel: "mandatory",
            validateResource: validateResourceOfType(aws.cloudwatch.LogGroup, (logGroup, _args, reportViolation) => {
                if (!logGroup.retentionInDays) {
                    reportViolation("Set retentionInDays on the log group.");
                }
            }),
        },
        {
            name: "lambda-runtime-allowlist",
            description: `Lambda functions must use one of: ${allowedRuntimes.join(", ")}.`,
            enforcementLevel: "mandatory",
            validateResource: validateResourceOfType(aws.lambda.Function, (fn, _args, reportViolation) => {
                if (!fn.runtime || !allowedRuntimes.includes(fn.runtime)) {
                    reportViolation(`Runtime ${fn.runtime ?? "(none)"} is not allowed. Use one of: ${allowedRuntimes.join(", ")}.`);
                }
            }),
        },
    ],
});
