import * as assert from "node:assert";
import { randomBytes } from "node:crypto";
import * as path from "node:path";
import { LocalWorkspace, Stack } from "@pulumi/pulumi/automation";

// Integration test: deploys the real program into a throwaway stack, calls it, and always destroys it.
// Cloud credentials come from the environment (pulumi env run, or the pulumi/esc-action in CI).
describe("status app, deployed", function () {
    this.timeout(15 * 60 * 1000);

    const stackName = `it-${randomBytes(4).toString("hex")}`;
    const workDir = path.resolve(__dirname, "..");
    let stack: Stack | undefined;

    it("answers on its function URL", async () => {
        stack = await LocalWorkspace.createOrSelectStack({ stackName, workDir });
        await stack.setConfig("aws:region", { value: "us-east-1" });
        await stack.up({ onOutput: (line) => process.stdout.write(line) });

        const outputs = await stack.outputs();
        const url = String(outputs["url"].value);

        const response = await fetch(url);
        assert.strictEqual(response.status, 200);
        const body = (await response.json()) as { status: string; stage: string };
        assert.strictEqual(body.status, "ok");
        assert.strictEqual(body.stage, stackName);
    });

    // Runs whether the test passed or failed, so no function is left behind.
    after(async () => {
        if (!stack) {
            return;
        }
        await stack.destroy({ onOutput: (line) => process.stdout.write(line) });
        await stack.workspace.removeStack(stackName);
    });
});
