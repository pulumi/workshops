# Slides: onboarding-your-first-non-human-platform-engineer

Slidev deck for "Onboarding your first non-human platform engineer". 60 minutes, presented by Engin Diri (Principal Solutions Architect, Pulumi) and Lizzie Siegle (Staff Developer Advocate, Entire) on 2026-12-08. 41 slides. Engin presents the Pulumi parts and runs every demo. Lizzie runs no demo: Lizzie's four slides are one Entire overview and three deep dives.

Event page: [pulumi.com/events/onboarding-your-first-non-human-platform-engineer](https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops)

## Abstract (verbatim from the event page)

> Your next platform engineer doesn't need a laptop, a desk, or a welcome lunch. It does need what every new hire needs: scoped access, the house rules, a first task, a code review, and room to make a mistake without taking down prod.
> In this session we onboard an AI coding agent onto a real infrastructure repo in one week. Pulumi IaC gives it a plan for every change, and Pulumi ESC gives it credentials that can look but not touch. Entire gives it memory, a record of why it did what it did, and a review process built for agent-written code. You'll leave with an onboarding checklist you can run on your own team.

What you'll learn:

1. How to give an AI agent cloud access with Pulumi ESC so it can preview changes to production but never apply them.
2. How to teach an agent your team's infrastructure rules once with Entire's Continuous Memory, so every future session starts with them.
3. How to review agent-written infrastructure on an Entire Trail, where the intent, the agent session, the review findings, and the Pulumi preview check sit with the diff.
4. Why a one-line change can pass code review and still delete your database, and how a preview gate stops it before merge.
5. A five-step onboarding checklist for bringing coding agents onto your own infrastructure repos.

Each outcome has at least one slide. Those slides carry a small "What you'll learn · N" tag bottom left (`.outcome` in `style.css`).

## Story

One ticket through the agentic SDLC, with Linear, Pulumi Agents and Entire. The new hire is a Pulumi Agent, "Acme Platform Engineer", created by `pulumi up` in `../agent/`. The onboarding week in the abstract is a metaphor: keep the paperwork, badges, key cabinet, contract and manager, and do not use day labels. The thread: agents do the work, humans decide what ships.

The Pulumi Agent is the only coding agent in the story. Its session is the one on the trail, and it is the one that uses Continuous Memory. Do not add a second coding agent for either.

1. Intro (7 min, slides 1 to 11): cover, speakers, housekeeping, the classic SDLC as a reminder, "Now it's 2026", "Agents are everywhere", the agenda (the agentic SDLC with brackets for what agents do and what humans decide, plus the big `StageMap`), what a new hire needs, the repo. The stack `dev` plays production. Then Lizzie's overview, "What is Entire?".
2. Hire (14 min, slides 12 to 18, outcomes 1 and 2): the contract (`../agent/index.ts`), the two badges and why, "Demo: hire the agent", `AGENTS.md`, Lizzie on Continuous Memory.
3. Plan (2 min, slides 19 and 20): ACME-1 in Linear.
4. Build (6 min, slides 21 to 23): "Demo: the agent takes the ticket". Engin types "Take ACME-1." in Pulumi Cloud and explains the loop while it works.
5. Review (11 min, slides 24 to 29, outcome 3): "Demo: review the trail" (the finished trail, with the agent's session), Lizzie on Trails and Gates, the merge gate.
6. Deploy (4 min, slides 30 to 32, outcome 3): "Demo: ship it". A human merges, Pulumi Deployments applies. Engin types "Take ACME-2." here.
7. Guardrail (10 min, slides 33 to 38, outcomes 4 and 2): "Would you approve this?" shows the diff and asks before it answers. Then the agent stops at the replace; on a prepared trail, a human pushes it anyway and `protect` and the gate block it. Then the twist: the agent proposes a lesson on a trail, a human merges it, and the `remember` pipeline (Pulumi Delivery) saves it to Continuous Memory.
8. Wrap (6 min with Q&A, slides 39 to 41, outcome 5): the checklist (mirrors the five needs on slide 9), "Take it home" with QR codes, Questions.

Slide patterns: a divider per stage (`divider: true`), Why + building blocks (`.wb`), and "Demo: ..." slides with a `DemoBadge`. Say each thing on one slide: when a concept slide already lists what the demo shows, put the `DemoBadge` on it instead of adding a second slide. No terminal schematics.

Every demo note comes from a rehearsal on 2026-12-06, except the live `pulumi up` from zero, which has not been timed. Linear does not start the agent, and its Linear comments carry the name of the API key's owner.

## Lizzie's slides

- Four slides with `speaker: lizzie` in the frontmatter (it shows the bookmark from `global-top.vue`): What is Entire? (Intro), Continuous Memory (Hire), Entire Trails and "Gates enforce your merge rules" (Review). Text and pictures come from Lizzie's Google Slides copy of this deck, 2026-12-08.
- The pictures are in `public/img/entire/`. The screenshots are cropped on purpose: the full ones show open security findings and a local home directory. Do not replace them with the full versions.
- The two memory pictures are screenshots of entire.com/about#continuous-memory.
- Lizzie's photo (`public/img/lizzie-siegle.jpg`) comes from the event page (`/images/people/lizzie-siegle.jpg` on pulumi.com). The handles on the speaker slide (X, LinkedIn, GitHub) and the Questions slide (X, GitHub) come from lizziesiegle.com and github.com/elizabethsiegle.
- Do not put a live demo on these slides.

## Navigation

- `routeAlias: stage-<name>` on the first slide of each section: `intro`, `hire`, `plan`, `build`, `review`, `deploy`, `guardrail`, `wrap`. `components/StageMap.vue` holds the order; the alias is the label.
- The agenda slide has `routeAlias: stage-map` and the stage dividers have `divider: true`. Both render `<StageMap size="lg" />`, and `global-top.vue` hides the corner strip on them.
- `components/PartnerLogos.vue` shows the Pulumi and Entire logos at the bottom right of every slide except the video slides. The page number is at the bottom left. `style.css` hides the theme's own logo.
- `components/DemoBadge.vue` marks the six demo slides (Hire, Build, Review, Deploy, two in Guardrail) as live or recorded. Their titles start with "Demo:". Deploy is live, because Engin merges the trail there.
- `components/DemoVideo.vue` plays a demo on its own slide, right after the demo slide: `video: <name>`, `clicks: 1` and `transition: none` in the frontmatter, and a `.vid` title card as the body. The first click plays the video, Space pauses, the next click goes on. The files are `../recordings/<name>.mp4`, which Git ignores; without them, and in the PDF, the slide shows the title card.
- `components/QRCode.vue` (copied from `neo-in-a-docker-sandbox/slides/`): one QR code. `components/FollowAlong.vue` shows a row of them with labels, and `docs.ts` holds every link. Codes are on Housekeeping, the stage dividers, the memory slide, "Take it home" and Questions. Keep them at 10rem or larger, so they scan from a video stream. The repo code points to `pulumi/workshops`.
- The architecture picture (slide 10) is `public/img/architecture.svg`, in the hand-drawn Excalidraw style with AWS icons. `diagrams/architecture.mmd` is the Mermaid source; it was converted with `@excalidraw/mermaid-to-excalidraw` and then laid out by hand. To change it, open `diagrams/architecture.excalidraw` on excalidraw.com export the SVG again (no background), and run `python3 diagrams/dark.py` for the dark variant.
- State is carried by a glyph and a word (✓, ✕), never by colour alone. `pre.term` (a terminal schematic) is still in `style.css` if a slide needs one.

## Rules

- Every slide ends with a `<!-- ... -->` presenter notes block.
- Product names: Pulumi IaC, Pulumi ESC, Pulumi Cloud, Pulumi Deployments, Pulumi Agents, Entire, Entire Trail, Continuous Memory.
- Names must match the workshop folder: the ESC environments `agent-readonly` and `acme-commerce/deploy`, the table `acme-orders-ledger`, the services orders (8080) and inventory (8081). The demo program sets `protect` on the table, on `dev` only; This guard fails the ACME-2 check (`../README.md`, "The guardrail"). Keep the diff on "Would you approve this?" in sync with `../index.ts`, and the contract slide with `../agent/index.ts`.
- Every markdown link to `pulumi.com` carries `utm_source=GitHub&utm_medium=referral&utm_campaign=workshops`. Run `make lint` from the repo root.
- Style and layout follow `bedrock-per-team-token-metering/slides/`: brand colours through `var(--p-*)` tokens, the cover is the only theme layout.
- Do not commit `dist/` or `node_modules/`. The exported PDF is committed as `../onboarding-your-first-non-human-platform-engineer.pdf`. After a slide change, update it with `npm run export -- --dark --output ../onboarding-your-first-non-human-platform-engineer.pdf`.
- Build: `npm ci && npm run build`. Dev: `npm run dev`. If `npm ci` fails while installing `playwright-chromium` browsers, set `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`; the browser is needed only for `npm run export`.

## Sources (checked 2026-12-06)

- Event page: https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops
- Pulumi Entire integration: https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops (checks, merge gates and required checks, deployments, trail previews, push-to-deploy, review stacks, credentials, Pulumi Agents).
- Entire public docs: https://docs.entire.com/guides/trails/overview (Trails), https://docs.entire.com/guides/trails/agents (review agents: Code review, Security review, Slop), https://docs.entire.com/guides/trails/gates (Gates), https://docs.entire.com/guides/brain/overview (entire-brain, the shared project memory), and https://entire.com (lists Continuous Memory as "Turn your repo into a multi-agent brain").
- Pulumi Agents: https://www.pulumi.com/docs/ai/agents/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops (subpages `as-code`, `permissions`, `instructions`, `integrations/linear`).
