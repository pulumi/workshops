# Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi

A 90-minute hands-on workshop for platform and DevOps engineers who write Pulumi in TypeScript. It runs about 20 minutes of slides, 60 minutes of hands-on work and 10 minutes of questions. Attendees build one small AWS Lambda app and put it behind four checks that run before anything reaches production.

> By the end, a pull request that breaks your infrastructure fails in seconds on a unit test, fails again on a policy check during preview, and gets its own live environment that is destroyed when the pull request closes.
>
> — Workshop page: not published yet.

## Sessions and speakers

The workshop is not scheduled yet. Sessions and speakers are not announced.

## What attendees learn

1. Write a unit test with `pulumi.runtime.setMocks` that fails when a Lambda timeout or memory size goes over the limit, with no cloud credentials.
2. Write a policy pack with two rules and run it as a property test with `pulumi preview --policy-pack`, then trigger one violation.
3. Write an Automation API integration test that creates a stack, deploys it, calls the function URL, asserts on the response and always destroys the stack.
4. Run the tests and a preview with a comment on the pull request from a GitHub Actions workflow that uses `pulumi/actions`. Cloud credentials are short-lived and come from Pulumi ESC, so no cloud keys are stored.
5. Configure a review stack with `pulumiservice.DeploymentSettings`, open a pull request, call the review stack URL, and confirm the stack is gone after the pull request closes.

## Layout

```
testing-and-deploying-iac-with-pulumi/
├── README.md              this file
├── AGENTS.md              conventions for agents (and humans) editing this folder
├── 01-app/                the Pulumi project `status-app`; steps 1, 3 and 5
│   ├── app.ts             Lambda function, role, log group, function URL and permissions
│   ├── index.ts           the stack's entry point; exports `url`
│   ├── handler/index.mjs  the function code; returns {"status":"ok","stage":"<stack>"}
│   ├── test/unit.spec.ts  step 3: mocha unit tests with setMocks, no credentials
│   ├── test/integration.spec.ts  step 5: Automation API test, always destroys its stack
│   ├── try-big-memory.sh  step 3: plants memory 3008, shows the failing test, restores the code
│   └── Pulumi.{dev,production,pr}.yaml  stack config; each imports the ESC environment
├── 02-esc/                step 2: the ESC environment with AWS OIDC login
│   ├── aws-oidc.yaml      the environment definition
│   ├── trust-policy.json, permissions-policy.json  the IAM role the environment assumes
│   └── create.sh, delete.sh
├── 03-policy/             step 4: the policy pack with two rules
│   ├── index.ts           log retention must be set; Lambda runtime must be on the allowlist
│   └── try-no-retention.sh  removes the retention, runs preview with the pack, restores the code
├── 04-workflow/           step 6: the pull request workflow
│   ├── pr.yml             becomes .github/workflows/pr.yml in your repository
│   └── new-repo.sh        creates your repository from these folders
├── 05-platform/           step 7: the Pulumi project `status-platform` that sets Deployment Settings
├── 06-review-stack/       steps 8 and 9: open, compare, close and check a pull request's review stack
│   └── open-pr.sh, compare.sh, close-pr.sh, check-gone.sh, merge-next.sh, lib.sh
└── 07-teardown/           teardown.sh removes everything; check.sh lists what is left
```

The numbered folders follow the order of the demo. Your own repository uses the paths the workflow and Pulumi Deployments expect: `01-app` becomes `app/`, `03-policy` becomes `policy/`, `05-platform` becomes `platform/` and `04-workflow/pr.yml` becomes `.github/workflows/pr.yml`. `04-workflow/new-repo.sh` does that mapping.

Steps 3 and 5 live in `01-app` because the tests import the program and must share its copy of `@pulumi/pulumi` for `setMocks` to work, and because the workflow runs `npm test` in `app/`. Steps 8 and 9 share one folder because step 9 undoes what step 8 starts.

## Prerequisites

Participants:

- A Pulumi Cloud account and organization with the Pulumi GitHub App installed on a GitHub organization or account you control.
- An AWS account where you can create an IAM OIDC provider, an IAM role, Lambda functions and log groups. The workshop uses `us-east-1`.
- Node.js 22, Pulumi CLI 3.282.0, the AWS CLI, `gh` (or `git`), `jq` and `curl`. Docker is not required.

Presenter:

- Rehearse all nine steps within 7 days of the session.
- Keep a spare Pulumi organization and AWS account.
- Prepare the step 8 pull request on a branch ahead of time.
- Prepare the AWS IAM OIDC trust for ESC as described in [Configuring OpenID Connect for AWS](https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/).

Pinned versions, all read on npm or GitHub on 2026-12-22:

| Tool | Version |
|---|---|
| Pulumi CLI | 3.282.0 |
| `@pulumi/pulumi` | 3.282.0 |
| `@pulumi/aws` | 7.58.0 |
| `@pulumi/pulumiservice` | 1.12.0 |
| `@pulumi/policy` | 1.22.0 |
| mocha | 12.0.3 |
| tsx | 4.23.16 |
| `@types/mocha` | 10.0.10 |
| `@types/node` | 22.20.8 |
| TypeScript | 5.9.3 |
| `pulumi/actions` | v7.2.0 (workflow uses `@v7`) |
| `pulumi/auth-actions` | v2.1.2 (`@v2`) |
| `pulumi/esc-action` | v4.0.0 (`@v4`) |
| `actions/checkout` | v7.0.1 (`@v7`) |
| `actions/setup-node` | v7.2.0 (`@v7`) |

The brief asked for TypeScript 7.1.2. `npm install` refuses it, because `@pulumi/pulumi` 3.282.0 declares the peer range `typescript >= 3.8.3 < 7`. The folder pins 5.9.3, the fallback the brief allows.

## Run the slides

The deck follows on this branch. When it lands:

```bash
cd slides
npm install
npm run dev      # present with live reload
npm run build    # static build into dist/
npm run export   # PDF
```

## Run the demo

All commands run from this folder unless a step says otherwise. Replace `<org>` with your Pulumi organization.

### Once-only setup

```bash
pulumi login
aws sts get-caller-identity            # confirms the AWS account you are about to use
./04-workflow/new-repo.sh <github-owner>/status-demo ~/status-demo
```

`new-repo.sh` creates the private repository `<github-owner>/status-demo` from the numbered folders and pushes it. Then install the Pulumi GitHub App on that repository and set the repository variable `PULUMI_ORG` to your Pulumi organization. The commands below use the paths in your new repository (`~/status-demo/app` and so on) wherever a step says "in your repository". Scripts that come from this folder are run from here.

### Step 1: the app

In `~/status-demo/app`:

```bash
npm install
pulumi stack init dev
```

`Pulumi.dev.yaml` imports the ESC environment from step 2, so complete step 2 before the first `pulumi up`. Then:

```bash
pulumi up
curl "$(pulumi stack output url)"
```

End state: `pulumi up` on `dev` outputs `url`, and `curl` returns `{"status":"ok","stage":"dev"}`.

### Step 2: short-lived credentials from Pulumi ESC

```bash
./02-esc/create.sh <org>
pulumi env run <org>/workshop/aws-oidc -- aws sts get-caller-identity
```

`create.sh` creates the IAM OIDC provider (or adds your organization to the existing one), the role `pulumi-workshop-esc`, and the ESC environment `<org>/workshop/aws-oidc` with `fn::open::aws-login`. No access keys are created. In `~/status-demo/app`, run `pulumi preview` with no AWS keys in your shell.

End state: `pulumi preview` on `dev` works with no AWS keys in the shell.

### Step 3: a unit test with mocks

In `~/status-demo/app`:

```bash
npm test
```

The five tests check the runtime (`nodejs22.x`), a timeout of at most 10 seconds, memory of at most 256 MB, the log retention and the function URL. They run against mocks, so no credentials are involved. Now plant a regression:

```bash
./try-big-memory.sh
```

The script sets the default memory to 3008, shows the failing test and restores `app.ts`.

End state: `npm test` passes in under 5 seconds with no credentials, the planted failure fails, and the code is back to the original.

### Step 4: a policy pack as a property test

In `~/status-demo/policy`: `npm install`. Then in `~/status-demo/app`:

```bash
pulumi preview --policy-pack ../policy
pulumi env run <org>/workshop/aws-oidc -- ../policy/try-no-retention.sh
```

The first command passes. `try-no-retention.sh` removes `retentionInDays` from the log group, runs the same preview and gets one mandatory violation from `log-groups-set-retention`. The second rule, `lambda-runtime-allowlist`, only accepts `nodejs22.x`.

End state: preview passes with the retention in place and fails with one violation without it.

### Step 5: an integration test with the Automation API

In `~/status-demo/app`:

```bash
pulumi env run <org>/workshop/aws-oidc -- npm run test:integration
```

The test creates a stack named `it-<random>`, sets `aws:region`, runs `up`, calls the function URL, asserts a 200 response and the JSON body, and destroys the stack and removes it in an `after` hook that runs even when the assertions fail. It takes a few minutes. Start it before the policy segment and let it run in the background.

End state: the test passes, and `aws lambda list-functions --region us-east-1` shows no `status-it-*` function.

### Step 6: the pull request workflow

The workflow is already in your repository from `new-repo.sh`. Push a small change on a branch and open a pull request. The `test-and-preview` job runs `npm test`, then `pulumi/actions` with `command: preview`, the policy pack and `comment-on-pr: true`. Label the pull request `integration` to run the second job, which runs the integration test. Credentials come from `pulumi/auth-actions` (OIDC to Pulumi Cloud, no `PULUMI_ACCESS_TOKEN` secret) and `pulumi/esc-action`.

End state: green checks and a preview comment on the pull request.

### Step 7: review stacks with Deployment Settings

First create the two stacks in `~/status-demo/app`, and deploy production:

```bash
pulumi stack init production
pulumi stack init pr
pulumi up --stack production
```

`Pulumi.pr.yaml` sets `status-app:memorySize` to 128 and imports the ESC environment. It is copied into every review stack. Then, in `~/status-demo/platform`:

```bash
npm install
pulumi stack init platform
pulumi config set repository <github-owner>/status-demo
pulumi up
```

This sets Deployment Settings for `production` (`deployCommits` and `previewPullRequests` on) and for `pr` (`pullRequestTemplate` on, the others off).

End state: `pulumi up` in `platform` configures both stacks.

### Step 8: a pull request gets its own environment

```bash
export REPO_DIR=~/status-demo REPO=<github-owner>/status-demo PULUMI_ORG=<org>
./06-review-stack/open-pr.sh
```

Wait for the Pulumi Deployments update on the pull request, which comments the stack outputs. Then:

```bash
./06-review-stack/compare.sh
```

End state: a review stack exists, its outputs are commented on the pull request, the review URL returns the new response and production still returns the old one.

### Step 9: the review stack disappears

```bash
./06-review-stack/close-pr.sh
./06-review-stack/check-gone.sh
```

`close-pr.sh` closes the pull request without merging it. After a minute or two `check-gone.sh` shows no review stack and only `status-production` among the `status-*` functions. Then merge a second pull request and watch production update:

```bash
./06-review-stack/merge-next.sh <pull-request-number>
```

End state: the review stack is destroyed, and the merge updates production through push-to-deploy.

### Reset between runs

Run `./07-teardown/teardown.sh <org> ~/status-demo`, then start again from the once-only setup. If a run was cut short, `./07-teardown/check.sh <org> ~/status-demo` lists anything left behind.

### Teardown

`./07-teardown/teardown.sh <org> ~/status-demo` destroys and removes every stack in `app` (including any `it-*` or review stacks), destroys and removes the `platform` stack (which removes the Deployment Settings), and runs `02-esc/delete.sh` to remove the ESC environment and the role. Then:

- Delete the IAM OIDC provider if you created it for this workshop: `aws iam delete-open-id-connect-provider --open-id-connect-provider-arn <arn>`. `delete.sh` leaves it alone because other environments in the account may use it.
- Archive the GitHub repository: `gh repo archive <github-owner>/status-demo`.
- Run `./07-teardown/check.sh <org> ~/status-demo` and confirm every section is empty.

Cost per participant is expected to stay under 1 USD: a few Lambda requests, a few log lines and 7 days of CloudWatch retention. There is no NAT gateway and no database. That figure is an estimate from the resource list and has not been measured.

### Fallbacks

- Review stacks need Deployment Settings on the stack, a `pullRequestTemplate` stack on the target branch, and a native version control integration. They are not available with custom VCS. If they fail live, show the `pulumi/actions` preview comment from step 6 and a recorded run of steps 8 and 9.
- Review stacks do not support Azure, which is why the demo runs on AWS.
- Pulumi Deployments can be limited on a free organization. The presenter's organization hosts the live run.
- The function URL uses authorization type `NONE`, so it is public. It returns nothing sensitive, and teardown happens the same day. If a call returns 403, check that both permissions exist: `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction` with `invokedViaFunctionUrl`.
- The integration test takes minutes. Run it in the background during the policy segment, and keep a recording as the fallback.

## Sources

Pulumi documentation and registry pages, read on 2026-12-22:

- Testing overview: https://www.pulumi.com/docs/iac/guides/testing/
- Unit testing: https://www.pulumi.com/docs/iac/guides/testing/unit/
- Integration testing: https://www.pulumi.com/docs/iac/guides/testing/integration/
- Testing with the Automation API: https://www.pulumi.com/docs/iac/guides/testing/integration/automation-api/
- Write a policy pack: https://www.pulumi.com/docs/discovery-governance/guides/write-a-policy-pack/
- Review stacks: https://www.pulumi.com/docs/deployments/concepts/review-stacks/
- Cloud credentials for Pulumi Deployments: https://www.pulumi.com/docs/deployments/guides/cloud-credentials/
- GitHub Actions: https://www.pulumi.com/docs/iac/guides/continuous-delivery/github-actions/
- Configuring OpenID Connect for AWS: https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/
- Pulumi Delivery: https://www.pulumi.com/docs/delivery/
- `pulumiservice.DeploymentSettings`: https://www.pulumi.com/registry/packages/pulumiservice/api-docs/deploymentsettings/
- `pulumi/actions` v7.2.0 `action.yml` and README: https://github.com/pulumi/actions/tree/v7.2.0
- Automation API examples: https://github.com/pulumi/automation-api-examples/tree/main/nodejs/localProgram-tsnode-mochatests

Background on why the topic matters now:

- KubeCon + CloudNativeCon North America 2026 sessions: https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1246033 and https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1247455
- Google Cloud incident report: https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW
