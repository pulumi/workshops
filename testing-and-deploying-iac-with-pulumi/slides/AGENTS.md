# AGENTS.md: the deck's story, headlines and sources

This file records what the deck was asked to be and which sources it was built from, so anyone (human or agent) editing `slides.md` works from the same brief. Conventions for the whole workshop folder are in `../AGENTS.md`.

## The workshop

"Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi". 90 minutes: about 20 minutes of slides, 60 minutes hands-on, 10 minutes of questions. Audience: platform and DevOps engineers who already write Pulumi in TypeScript and run `pulumi up` by hand or from a basic pipeline. Level: intermediate. The deck follows the demo in `../README.md` step for step.

Inputs, in this order of authority: the Workshop brief (internal), the demo in this folder (`../README.md` and the numbered folders), and the Pulumi docs listed under Sources.

## Story

1. **The moment.** On 2025-06-12 a policy change with unintended blank fields was inserted into the regional Spanner tables that Google's Service Control reads. It replicated globally within seconds and put the binary into a crash loop, so external API requests saw increased 503 errors. The report says the code path was added on 2025-05-29, was never exercised during the region by region rollout, had no error handling and was not protected by a feature flag, and that with a flag "the issue would have been caught in staging". Source: Google Cloud incident report, https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW (read 2026-12-22). The deck uses only facts from that report and adds no cause of its own.
2. **The tension.** "A change to infrastructure looks fine until the one path nobody exercised runs." / "Most teams find that path after the merge."
3. **Why it is hard.** A diff and a preview describe what will change; they do not run the path that breaks. The Google rollout went region by region and still never ran the failing code. You need something that exercises the path before merge.
4. **The questions.** Five, in the order Act 2 answers them:
   1. Can I catch obvious mistakes in seconds, without cloud access?
   2. Can I enforce rules on the real values the provider returns?
   3. How do I prove the deployed thing works, and clean up after?
   4. How do I run all of this on every pull request, with no stored cloud keys?
   5. How do reviewers see the real result before merge, and what stops the cost from piling up?
5. **The answers.** 1: unit tests with mocks (`pulumi.runtime.setMocks`). 2: property tests with Pulumi Policies during `pulumi preview`. 3: integration tests with the Automation API on an ephemeral stack. 4: GitHub Actions with `pulumi/actions`, `pulumi/auth-actions` and Pulumi ESC with OIDC. 5: review stacks in Pulumi Deployments, a smaller `Pulumi.pr.yaml`, and automatic destroy when the pull request closes.
6. **The proof.** The demo builds one small Lambda function and puts it behind all four answers, then opens and closes a pull request. It ends on question 5: the pull request gets its own live URL, production keeps the old response, and the review stack is gone after close.

## Headlines

Every slide, in order. Act 1 is the pain, Act 2 the tech, Act 3 the demo. Minutes are the speaker-note budgets and add up to 90. The deck has 44 slides; Act 3 (slides 31 to 40, divider included) plus the closing recap on slide 41 is 11 of them, exactly a quarter.

| # | Act | Headline | Pattern | Min |
|---|---|---|---|---|
| 1 | Frame | Title: Testing and deploying infrastructure as code | frame | 0.5 |
| 2 | Frame | Speaker slide (placeholder until speakers are set in frame.json) | frame | 0.5 |
| 3 | Frame | Housekeeping and Agenda | frame | 0.25 |
| 4 | Frame | Housekeeping | frame | 0.5 |
| 5 | Frame | Today's Agenda | frame | 0.75 |
| 6 | 1 | A code path nobody had run caused 503 errors on Google Cloud APIs on 2025-06-12 | quote-card | 1 |
| 7 | 1 | Infrastructure changes look fine until the one path nobody exercised runs | big-statement | 0.5 |
| 8 | 1 | Most teams find that path after the merge | big-statement | 0.5 |
| 9 | 1 | Without tests, the first real run of a change is production | flow | 0.75 |
| 10 | 1 | A diff shows what will change; only a run shows what breaks | compare | 0.75 |
| 11 | 1 | Other teams are building the same safety net with other tools | compare | 0.75 |
| 12 | 1 | Five questions decide whether you trust a change before merge | card-grid | 1.5 |
| 13 | 2 | Can I catch obvious mistakes in seconds, without cloud access? | section-opener | 0.25 |
| 14 | 2 | Three kinds of test trade speed for how much they can see | options | 0.75 |
| 15 | 2 | Unit tests mock every external call, so they run in memory | flow | 0.75 |
| 16 | 2 | A unit test checks resource inputs and cannot call your endpoint | compare | 0.75 |
| 17 | 2 | Can I enforce rules on the real values the provider returns? | section-opener | 0.25 |
| 18 | 2 | Policies run before and after provisioning and see real values | zones | 0.75 |
| 19 | 2 | Two questions answered, three to go | recap-grid | 0.5 |
| 20 | 2 | How do I prove the deployed thing works, and clean up after? | section-opener | 0.25 |
| 21 | 2 | An integration test deploys, checks the URL, then destroys the stack | flow | 1 |
| 22 | 2 | How do I run all of this on every pull request, with no stored cloud keys? | section-opener | 0.25 |
| 23 | 2 | CI should hold no cloud keys at all | big-statement | 0.5 |
| 24 | 2 | A short-lived credential is minted for each run through OIDC | chain | 0.75 |
| 25 | 2 | Four questions answered, one to go | recap-grid | 0.5 |
| 26 | 2 | How do reviewers see the real result before merge, without the cost piling up? | section-opener | 0.25 |
| 27 | 2 | A review stack lives exactly as long as its pull request | flow | 0.75 |
| 28 | 2 | A smaller pr config keeps review stacks cheap | compare | 1 |
| 29 | 2 | Each level has a limit you should plan around | card-grid | 1 |
| 30 | 2 (solution) | One repository, three test levels, one workflow, one review stack per pull request | zones | 1.5 |
| 31 | Frame | Demo: Testing and deploying IaC | frame | 0.5 |
| 32 | 3 | Nine steps build the safety net around one small Lambda function | demo-overview | 3 |
| 33 | 3 | Short-lived AWS credentials let one pulumi up put the status function on a public URL | demo-checks | 12 |
| 34 | 3 | A planted memory change fails the unit test in seconds, with no credentials | demo-step | 7 |
| 35 | 3 | One policy violation stops a log group that has no retention | demo-checks | 6 |
| 36 | 3 | The integration test deploys, calls the URL and always destroys its stack | demo-step | 7 |
| 37 | 3 | The pull request shows green checks and a preview comment | demo-outcome | 7 |
| 38 | 3 | Deployment Settings turn the pr stack into the review stack template | demo-step | 6 |
| 39 | 3 | The pull request gets its own live URL while production keeps the old response | demo-outcome | 6 |
| 40 | 3 | Closing the pull request destroys the review stack | demo-checks | 5.5 |
| 41 | Close | All five questions have an answer you just ran | recap-grid | 1 |
| 42 | Frame | Resources | frame | 0.5 |
| 43 | Frame | Continue your Pulumi journey! | frame | 0.25 |
| 44 | Frame | Thank you / Questions? | frame | 8.25 |

Slides 1 to 5, 31 and 42 to 44 are generated from `frame.json` by `deck_frame.py` and never edited by hand. Time split: slides 1 to 30 take 20 minutes, slides 31 to 40 take 60, and slides 41 to 44 take 10, which includes the question time.

## Demo slides

One slide per demo step, one command each, copied from `../README.md` with the same flags (placeholders such as `<org>` stay as written there):

| Slide | Step | Command |
|---|---|---|
| 33 | 1 and 2, ESC credentials and the app | `pulumi up` (in `~/status-demo/app`); the ESC command `pulumi env run <org>/workshop/aws-oidc -- aws sts get-caller-identity` is in the notes |
| 34 | 3, unit tests | `npm test` (the planted failure is `./try-big-memory.sh`, named in the notes) |
| 35 | 4, policy pack | `pulumi preview --policy-pack ../policy` |
| 36 | 5, integration test | `pulumi env run <org>/workshop/aws-oidc -- npm run test:integration` |
| 37 | 6, pull request workflow | none: the README gives no command for step 6; the slide shows what the workflow does |
| 38 | 7, Deployment Settings | `pulumi up` (in `~/status-demo/platform`) |
| 39 | 8, review stack | `./06-review-stack/open-pr.sh` |
| 40 | 9, teardown on close | `./06-review-stack/close-pr.sh` |

## Deviations from the brief

- **Demo steps 1 and 2 share slide 33.** The check allows at most a quarter of the deck in the demo region, and the closing recap (slide 41) counts toward it. Merging steps 1 and 2 (as the brief did) keeps the deck at 44 slides with 11 in that region. The slide shows `pulumi up`; the ESC command is in the notes.

- **Slide count and Act 3 share.** The brief outlines about 32 slides and asks for no code outside Act 3. The skill's rules ask for one slide per demo step with at most a quarter of the deck in Act 3. Nine steps plus an overview and the divider need 11 slides; steps 1 and 2 share one slide, and the closing recap counts toward the quarter, so the deck has 44. The brief's slides 1 to 23 map to slides 1 to 30 here. Each question also gets a section opener, and two recaps come between sections.
- **Demo slides.** The brief groups steps 1 and 2 and steps 7 and 8 on one slide each and ends on "What to take back". This deck gives every step its own slide, and puts the closing recap (slide 41) before Resources instead of a separate takeaway slide.
- **Brief slides 4 to 6** (how changes reach production, what a preview shows, the cost of finding out after merge) are merged into slides 9 and 10. The cost claim is dropped because no source gives a cost figure.
- **Brief slide 17** ("choosing between the three") is folded into slide 14, which compares speed and scope from the Pulumi testing guide.
- **Closing frame.** The skill says nothing comes between the last demo slide and the closing frame. Slide 42 sits there so the five questions return at the close, as the brief and the skill's checks require.
- **Pinned versions** follow the README, not the brief: Pulumi CLI 3.282.0, `@pulumi/pulumi` 3.282.0, `@pulumi/aws` 7.58.0, `@pulumi/pulumiservice` 1.12.0, `@pulumi/policy` 1.22.0, mocha 12.0.3, and TypeScript 5.9.3. The brief asked for TypeScript 7.1.2; `@pulumi/pulumi` 3.282.0 declares the peer range `typescript >= 3.8.3 < 7`, so npm refuses it.
- **Azure.** The brief's note that review stacks do not work on Azure is not in the review stacks docs read on 2026-12-22, so no slide states it.
- **Speakers.** `frame.json` holds one placeholder speaker slide until real speakers are set.

## Sources

Pulumi docs and registry pages, read on 2026-12-22:

- Testing overview, https://www.pulumi.com/docs/iac/guides/testing/ (the table of unit, property and integration tests; slides 14 to 16, 18, 21)
- Unit testing, https://www.pulumi.com/docs/iac/guides/testing/unit/
- Integration testing, https://www.pulumi.com/docs/iac/guides/testing/integration/ and with the Automation API, https://www.pulumi.com/docs/iac/guides/testing/integration/automation-api/
- Write a policy pack, https://www.pulumi.com/docs/discovery-governance/guides/write-a-policy-pack/
- Review stacks, https://www.pulumi.com/docs/deployments/concepts/review-stacks/ (slides 27 to 29, 38 to 40)
- Cloud credentials for Pulumi Deployments, https://www.pulumi.com/docs/deployments/guides/cloud-credentials/
- GitHub Actions, https://www.pulumi.com/docs/iac/guides/continuous-delivery/github-actions/
- Configuring OpenID Connect for AWS, https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/ (slides 23, 24, 33)
- `pulumiservice.DeploymentSettings`, https://www.pulumi.com/registry/packages/pulumiservice/api-docs/deploymentsettings/

Other:

- Google Cloud incident report, https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW (slides 6 to 8)
- Pulumi pricing, https://www.pulumi.com/pricing/ (workflow minutes on the Free edition; slides 29, 38, 39)
- KubeCon + CloudNativeCon North America 2026 end-user sessions (slide 11): "When Infrastructure Breaks in Production: How EarnIn Brought Testing to the Full CNCF Stack" (2026-11-10), https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1246033, and "Robust CI as a Safety Net: Moving Fast at Scale with AI-Generated GitOps" (Ford, 2026-11-11), https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1247455. Use the titles as written. Their tools are Testkube, Flux, Tekton and Kustomize, not Pulumi.
- Slidev mechanics: the `slidev-deck` skill in pulumi/marketing-web, commit 9b37f9afe8c7b0d406f19bc9116b16d5689389ce (latest commit on `.agents/skills/slidev-deck` when read), and the theme package `@pulumi/slidev-theme`.
- Frame and patterns: `deck_frame.py` and `deck_patterns.json`, derived from `neo-in-a-docker-sandbox/slides`.

Pulumi terminology: Pulumi IaC, Pulumi ESC, Pulumi Cloud, Pulumi Deployments, Pulumi Policies, Pulumi console; never Copilot, Pulumi Service, Insights.

## Rules that still bind

- Facts come from the sources above, not memory. Unclear docs become an open question, not a guess. Nothing unverified stays on a slide or in a note.
- Every command on a slide is one the demo runs, with the same flags. No program code outside the demo folders: the solution slide (30) shows the architecture as cards, not code. The whole deck carries at most 20 lines of code and commands.
- Headlines are claims. One idea per slide. Every story and demo slide is built from a pattern in `deck_frame.py patterns`; never use a theme layout other than `image`.
- The frame (slides 1 to 5, 31, 42 to 44) comes from `frame.json`. Change it there and run `deck_frame.py init . frame.json --frame-only`.
- Every slide has a speaker note with its time budget; the budgets sum to 90 minutes.
- The QR links on Resources point to pages that were opened when the frame was written; the workshop repo link resolves once the folder is on `main`.

## Check before committing

```bash
python3 ~/.workprentice/workshop-deck/deck_frame.py check .
npm run build && npm run export          # both must pass
```

Read the exported pages for overflow, clipped text and empty slides, and compare them with the reference deck's pages.

## Fact-check

Separate pass after the draft, read 2026-12-22. Each claim was checked against a page opened in that pass; the demo facts were checked against the demo files in this folder.

| Claim | Source | Read | Outcome |
|---|---|---|---|
| Incident 2025-06-12: policy change with unintended blank fields inserted into regional Spanner tables that Service Control uses | [Incident report](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) | 2026-12-22 | Confirmed |
| Metadata replicated globally within seconds; binary crash loop | Same report | 2026-12-22 | Confirmed |
| Increased 503 errors in external API requests | Same report | 2026-12-22 | Confirmed. Slide and headline reworded from "took down" and "Google and Google Cloud APIs returned 503" to the report's wording |
| Code added 2025-05-29, went through the region by region rollout, failing path never exercised because it needed a policy change | Same report | 2026-12-22 | Confirmed; the slide quote matches the report word for word |
| No error handling, not feature flag protected; "If this had been flag protected, the issue would have been caught in staging." | Same report | 2026-12-22 | Confirmed; quote matches word for word |
| Unit, property and integration tests: speed, scope, language, CLI needs | [Testing guide](https://www.pulumi.com/docs/iac/guides/testing/) | 2026-12-22 | Confirmed (table on the page) |
| Unit tests cannot make HTTP requests to endpoints | Same guide | 2026-12-22 | Confirmed |
| Many teams combine all three kinds | Same guide | 2026-12-22 | Confirmed |
| Property tests are Pulumi Policies, run inside the CLI before and after provisioning, see real provider values | Same guide | 2026-12-22 | Confirmed |
| Mocks have `newResource` and `call` handlers and answer inside the same process | [Unit testing](https://www.pulumi.com/docs/iac/guides/testing/unit/) | 2026-12-22 | Fixed: the docs say mocks stand in for the Pulumi CLI, not the engine; slide 15 reworded |
| `--policy-pack` flag with `pulumi preview`; enforcement levels advisory, mandatory, remediate, disabled; mandatory blocks the update | [Write a policy pack](https://www.pulumi.com/docs/discovery-governance/guides/write-a-policy-pack/) | 2026-12-22 | Confirmed |
| Automation API workflow: create stack, configure, `up()`, validate, runtime checks, `destroy()` | [Automation API testing](https://www.pulumi.com/docs/iac/guides/testing/integration/automation-api/) | 2026-12-22 | Confirmed |
| Integration tests deploy to an ephemeral environment and destroy it afterwards | [Integration testing](https://www.pulumi.com/docs/iac/guides/testing/integration/) | 2026-12-22 | Confirmed |
| `id-token: write`, plus `pull-requests: write` when commenting | [GitHub Actions](https://www.pulumi.com/docs/iac/guides/continuous-delivery/github-actions/) | 2026-12-22 | Confirmed |
| `pulumi/auth-actions` swaps the GitHub OIDC token for a short-lived Pulumi Cloud token; `pulumi/esc-action` opens an ESC environment and injects its variables; no `PULUMI_ACCESS_TOKEN` secret and no stored cloud keys | Same page | 2026-12-22 | Confirmed |
| ESC `fn::open::aws-login` issues an OIDC token, calls STS `AssumeRoleWithWebIdentity`, returns temporary credentials; no access key stored; the `sub` condition decides which environments assume the role | [Configuring OIDC for AWS](https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/) | 2026-12-22 | Confirmed |
| Review stacks are ephemeral, created on pull request open, updated on each commit, destroyed on merge or close; outputs commented on the pull request | [Review stacks](https://www.pulumi.com/docs/deployments/concepts/review-stacks/) | 2026-12-22 | Confirmed |
| Needs Deployment Settings and `pullRequestTemplate` on the template stack; not available with Custom VCS | Same page | 2026-12-22 | Confirmed |
| `Pulumi.pr.yaml` is copied into every review stack; the template stack is never updated; docs example 32 to 2 for `apiServiceDesiredCount` with a smaller instance type | Same page | 2026-12-22 | Confirmed |
| Free organizations can limit Pulumi Deployments | [Pricing](https://www.pulumi.com/pricing/) | 2026-12-22 | Reworded: the Free edition includes Pulumi Deployments with up to 500 workflow minutes. The review stacks page says nothing about this |
| Review stacks do not support Azure | Review stacks page | 2026-12-22 | Not supported by the page (it lists Azure DevOps and names Azure as a possible cloud account); not on any slide |
| KubeCon NA 2026, end-user talk "When Infrastructure Breaks in Production: How EarnIn Brought Testing to the Full CNCF Stack", Tuesday (2026-11-10); Testkube and Flux | [Event schedule](https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/program/schedule/?id=1246033) | 2026-12-22 | Confirmed. The sessionize page itself renders only a script template, so the schedule page was the source |
| KubeCon NA 2026, end-user talk "Robust CI as a Safety Net: Moving Fast at Scale with AI-Generated GitOps" (Ford), Wednesday (2026-11-11); Kustomize and Tekton | [Event schedule](https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/program/schedule/?id=1247455) | 2026-12-22 | Confirmed |
| Demo: function defaults (nodejs22.x, timeout 10, memory 256, retention 7 days), five unit tests, `pr` memory 128, `deployCommits` and `previewPullRequests` on production, `pullRequestTemplate` only on `pr`, stack `it-<random>`, workflow label `integration`, `comment-on-pr: true` | Demo files in this folder (`01-app`, `05-platform`, `04-workflow`) and `../README.md` | 2026-12-22 | Confirmed |
| Demo commands, flags, end states, under 1 USD per participant (README calls it an unmeasured estimate), 403 permission hint | `../README.md` | 2026-12-22 | Confirmed against the README; the cost figure is labelled an estimate in the notes |
| Pinned versions on slide 30 (Pulumi CLI 3.282.0, `@pulumi/pulumi` 3.282.0, `@pulumi/aws` 7.58.0) | `../README.md` version table | 2026-12-22 | Confirmed against the README (npm and GitHub reads are logged there) |
