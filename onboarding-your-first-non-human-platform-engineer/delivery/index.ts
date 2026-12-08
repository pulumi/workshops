// The "remember" pipeline. An agent proposes a lesson in a trail, a human merges
// it, and the merge starts this pipeline, which saves it to Entire's shared memory.
import * as delivery from "@pulumi/delivery";
import * as pulumi from "@pulumi/pulumi";

const repo = new delivery.EntireSource("repo", {
    repository: "pulumi-ws/acme-commerce-infra",
    branch: "main",
    trigger: { paths: ["lessons/*.md"] },
});

const pipeline = new delivery.Pipeline("remember");
const memory = new delivery.Stage("memory", { pipeline });

// Only this job can write memories. The agent's own Entire account is read-only.
new delivery.Job("remember", {
    stage: memory,
    source: repo,
    directory: ".",
    command: `pulumi env run ${pulumi.getOrganization()}/acme-commerce/memory-writer -- bash delivery/remember.sh`,
    timeout: "5m",
});
