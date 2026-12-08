# Onboarding your first non-human platform engineer

Code, tutorial and slides for the workshop [Onboarding your first non-human platform engineer](https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) (Dec 8, 2026, 60 min), with Engin Diri (Pulumi) and Lizzie Siegle (Entire).

> Your next platform engineer doesn't need a laptop, a desk, or a welcome lunch. It does need what every new hire needs: scoped access, the house rules, a first task, a code review, and room to make a mistake without taking down prod.

The new hire is a [Pulumi Agent](https://www.pulumi.com/docs/ai/agents/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops), created by a Pulumi program. It takes tickets from Linear, changes the infrastructure of [acme-commerce](https://github.com/dirien/acme-commerce), and opens trails in Entire. A human merges, and Pulumi Deployments applies.

```mermaid
flowchart LR
  Linear[Linear ticket] --> Agent[Pulumi Agent]
  Agent -- "preview, read-only" --> AWS
  Agent -- "change + session" --> Trail[Entire Trail]
  Trail -- "preview check, review stack" --> Human{{A human merges}}
  Human -- "code" --> Deploy[Pulumi Deployments] --> AWS
  Human -- "lesson" --> Delivery["Pulumi Delivery: remember"] --> Memory[Continuous Memory]
  Memory -- recall --> Agent
```

To build it and run the session, follow [TUTORIAL.md](TUTORIAL.md).

## What is where

| Path | What |
| --- | --- |
| `index.ts` | The shop: two Go services on ECS Fargate behind API Gateway and an internal load balancer, and the DynamoDB orders ledger |
| `Pulumi.dev.yaml` | The default config, with read-only AWS credentials for people and agents |
| `Pulumi.dev.deploy.yaml` | The same config with the deploy credentials, for Pulumi Deployments only |
| `AGENTS.md` | The house rules the agent reads |
| `agent/` | The program that hires the agent: AWS role, ESC environment, Pulumi Cloud role, agent definition |
| `agent/entire/` | Connects the agent's sandbox to Entire. It is `tools/` in the demo repository |
| `delivery/` | The `remember` pipeline |
| `delivery/access/` | Lets that pipeline open the memory writer's environment |
| `esc/` | Templates for the two AWS environments |
| `slides/` | The deck |

## Who can do what

| Who | AWS | Pulumi Cloud | Entire |
| --- | --- | --- | --- |
| The agent | Reads infrastructure, not data (`onboarding-agent/agent-readonly`) | Previews `acme-commerce-infra/dev` | Pushes branches and opens trails through the Pulumi plugin. Reads the memory (`onboarding-agent/entire`) |
| Pulumi Deployments | Deploys (`acme-commerce/deploy`) | Updates `dev` and the review stacks | Reads the repository |
| The `remember` pipeline | Nothing | Opens `acme-commerce/memory-writer` | Writes the memory |
| A human | | | Approves and merges |

There are no AWS keys. The two Entire logins are service account secrets in Pulumi ESC, and they expire.

Two limits to know before you copy this setup:

- **Trail previews run the code on the branch with the deploy credentials.** Whoever can push a branch can run code with them, and that includes the agent. The two badges don't cover this path. For a real production stack, give trail previews read-only credentials and run review stacks in a separate AWS account.
- **The plugin's access to the repository is enough to merge.** Turn on Entire's [Approvals gate](https://docs.entire.com/guides/trails/gates), so that the agent can't merge its own trail.

## The agent's session and memory

Entire has no built-in support for Pulumi Agents. `agent/entire/entire-agent-pulumi` turns the agent's task log into an Entire session, and `tools/entire.sh attach` adds it to the commit. The reviewer then sees why the agent did something.

Entire refuses memory reads with the plugin's token, so the agent has a second, read-only login for `recall`. It can't write memories. To propose one, it opens a trail that adds one sentence in `lessons/`. When a human merges it, the [Pulumi Delivery](https://www.pulumi.com/docs/delivery/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) pipeline saves the sentence with the commit that approved it. Pulumi Delivery is in public preview.

## The guardrail

Renaming the hash key of `acme-orders-ledger` looks like a tidy-up. DynamoDB can't change a key in place, so Pulumi would delete the table and create an empty one. On `dev`, the table has [`protect`](https://www.pulumi.com/docs/iac/concepts/resources/options/protect/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops), so the preview fails:

```text
error: unable to replace resource "urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger"
as it is currently marked for protection. ...
```

The failing check blocks the merge. Review stacks are not protected, so they can be destroyed.
