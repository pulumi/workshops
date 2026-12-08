# acme-commerce-infra

House rules for the infrastructure of acme-commerce. Read this before your first change.

## How to work here

- The Pulumi program is `index.ts` (project `acme-commerce-infra`, stack `dev`). The application code lives in another repository.
- Open a trail for every change and put the preview summary in its description. A human merges, and Pulumi Deployments applies.
- You never run `pulumi up`, `destroy`, `refresh`, `import`, `state` or `stack rm`.
- Start with `tools/entire.sh start`. Then run `tools/entire.sh recall "<topic>"` for what you are about to change, and follow the decisions it returns. Say in the trail which ones applied.
- Commit, then run `tools/entire.sh attach` before you push. It adds your session to the commit, so the reviewer sees why you did it.
- Humans decide what goes into the shared memory. To propose a lesson, open a trail that only adds `lessons/<issue>.md` with one sentence: the decision and the reason. When a human merges it, the "remember" pipeline saves it. Do not propose a lesson that `recall` already returns.
- Run `npm ci`, then preview the stack `dev`. `Pulumi.dev.yaml` gives you read-only AWS credentials.
- An `AccessDenied` means you tried to change something. Stop and tell a human. Do not look for other credentials.
- Check your change with `npx tsc --noEmit`.

## Rules

- Stateful resources (the DynamoDB table, and any database, bucket or volume you add) must never be replaced or deleted without a human. If the preview shows `replace` or `delete` on one, stop, hand it to a human with the preview output, and propose a lesson. Do not hide the diff with `ignoreChanges` or `aliases`.
- Do not remove `protect` from a resource.
- Credentials only come from Pulumi ESC. No access keys, profiles or `.env` files. Do not change the `environment:` block of a config file.
- Keep the `config:` blocks of `Pulumi.dev.yaml` and `Pulumi.dev.deploy.yaml` identical. The region is pinned there; do not set it on a provider or a resource.
- Pass `{ provider }` to every AWS resource and `{ providers: [provider] }` to every awsx component, so that everything gets the default tags.
- API Gateway is the only public endpoint. Do not make the load balancer internet-facing.
- A new endpoint needs a route in `routeKeys`. Do not add a catch-all route.

## Only in the workshop folder

The setup in `TUTORIAL.md` copies everything above this heading to the demo repository.

- `tools/` lives in `agent/entire/` here. `README.md` is the reference, `slides/AGENTS.md` covers the deck.
- `agent/` and `delivery/access/` change the shared AWS account and Pulumi Cloud. Only a human runs `pulumi up` or `pulumi destroy` there.
- Never add `imports:` to `esc/agent-readonly.yaml`: it must never reach write credentials.
- Check your change: `npx tsc --noEmit` here, in `agent/` and in `delivery/`, `shellcheck agent/entire/entire.sh delivery/remember.sh`, and `make lint` from the repository root. Every link to `pulumi.com` carries `utm_source=GitHub&utm_medium=referral&utm_campaign=workshops`.
- `.gitignore` drops every `*.md` that is not on its list; presenter-only notes stay local.
