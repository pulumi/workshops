# AGENTS.md — testing-and-deploying-iac-with-pulumi

Guidance for coding agents (and humans) working in this workshop folder of `pulumi/workshops`.

## What this folder is

The material for the workshop "Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi", a 90-minute hands-on session. It holds a small Pulumi app with unit and integration tests, an ESC environment, a policy pack, a pull request workflow, a platform project that configures review stacks, and scripts for the review stack steps and teardown. See `README.md` for the layout and the nine demo steps. The slides follow on the same branch.

The repo carries what an attendee or a future presenter needs: the demo code and these notes. Presenter working documents stay on the presenter's machine; `.gitignore` keeps every `*.md` out except `README.md`, the `AGENTS.md` files and `slides/slides.md`. A new working document is ignored by default. That is deliberate, do not force-add it.

## Rules

- Stay inside this folder. Never modify other workshop folders in this repo.
- Facts about Pulumi products come from the docs listed under "Sources" in `README.md`. If a doc is unclear, write the question in the pull request description instead of guessing.
- Canonical names: Pulumi IaC, Pulumi ESC, Pulumi Cloud, Pulumi Deployments, Pulumi Policies, Pulumi console (lowercase console). Never "Copilot", "Pulumi Service", "Insights", "CrossGuard".
- Conventional Commits, scoped to this folder, for example `feat(testing-and-deploying-iac-with-pulumi): …` or `docs(testing-and-deploying-iac-with-pulumi): …`.
- Do not commit credentials, `node_modules/`, `bin/`, `dist/`, Pulumi state or recordings.
- Versions are pinned in each `package.json` and listed in `README.md`. Change both together.

## Demo code

- `01-app/`: the Pulumi program `status-app`. Resources live in `app.ts`, so the tests can import them; `index.ts` only exports `url`. Check: `npm install && npx tsc --noEmit && npm test`. `npm test` must pass in a few seconds with no AWS variables set, and `./try-big-memory.sh` must fail the memory test and leave `git diff` empty.
- `01-app/test/integration.spec.ts` needs AWS credentials and creates real resources. Run it only through `pulumi env run <org>/workshop/aws-oidc -- npm run test:integration`. It must destroy its stack in the `after` hook.
- `03-policy/`: two mandatory rules. Check: `npx tsc --noEmit`, then `pulumi preview --policy-pack` on the app passes, and `./try-no-retention.sh` reports exactly one violation.
- `05-platform/`: `npx tsc --noEmit` must pass. It uses the `github` block of `DeploymentSettings` the way the review stacks guide does.
- Shell scripts: bash, `set -euo pipefail`, `shellcheck -x` clean (`.shellcheckrc` in this folder).
- `04-workflow/pr.yml`: keep it valid for `actionlint`. Credentials come from OIDC and ESC only; never add a stored cloud key or `PULUMI_ACCESS_TOKEN` secret.
- Every command on a slide must be one the demo runs, with the same flags.
