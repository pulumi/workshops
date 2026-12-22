import * as pulumi from "@pulumi/pulumi";
import * as pulumiservice from "@pulumi/pulumiservice";

// Config: `repository` is "<github owner>/<repo>". `appProject` is the project name of ../app.
const config = new pulumi.Config();
const repository = config.require("repository");
const appProject = config.get("appProject") ?? "status-app";
const organization = pulumi.getOrganization();

const sourceContext = { git: { branch: "refs/heads/main", repoDir: "app" } };

// production: every commit to main deploys, every pull request gets a preview.
new pulumiservice.DeploymentSettings("production", {
    organization,
    project: appProject,
    stack: "production",
    sourceContext,
    github: {
        repository,
        deployCommits: true,
        previewPullRequests: true,
    },
});

// pr: the review stack template. Each pull request gets its own stack, created from this one,
// and destroyed when the pull request closes. Its Pulumi.pr.yaml (memorySize 128) is copied to every review stack.
new pulumiservice.DeploymentSettings("pr", {
    organization,
    project: appProject,
    stack: "pr",
    sourceContext,
    github: {
        repository,
        deployCommits: false,
        previewPullRequests: false,
        pullRequestTemplate: true,
    },
});
