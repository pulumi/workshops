import * as assert from "node:assert";
import * as pulumi from "@pulumi/pulumi";

// Unit tests run the program against mocks. No cloud calls, no credentials.
pulumi.runtime.setMocks(
    {
        newResource(args: pulumi.runtime.MockResourceArgs) {
            return { id: `${args.name}-id`, state: { ...args.inputs } };
        },
        call(args: pulumi.runtime.MockCallArgs) {
            return args.inputs;
        },
    },
    "status-app",
    "unit",
    false,
);

const valueOf = <T>(output: pulumi.Output<T>) => new Promise<T>((resolve) => output.apply(resolve));

describe("status app", () => {
    let infra: typeof import("../app");

    // Import the program after the mocks are set, so its resources are mocked.
    before(async () => {
        infra = await import("../app");
    });

    it("runs on Node.js 22", async () => {
        assert.strictEqual(await valueOf(infra.fn.runtime), "nodejs22.x");
    });

    it("times out after at most 10 seconds", async () => {
        const timeout = await valueOf(infra.fn.timeout);
        assert.ok(timeout !== undefined && timeout <= 10, `timeout is ${timeout}, limit is 10`);
    });

    it("uses at most 256 MB of memory", async () => {
        const memory = await valueOf(infra.fn.memorySize);
        assert.ok(memory !== undefined && memory <= 256, `memorySize is ${memory}, limit is 256`);
    });

    it("sets a retention period on the log group", async () => {
        const days = await valueOf(infra.logGroup.retentionInDays);
        assert.ok(days !== undefined && days > 0, "retentionInDays is not set");
    });

    it("exposes a public function URL", async () => {
        assert.strictEqual(await valueOf(infra.functionUrl.authorizationType), "NONE");
    });
});
