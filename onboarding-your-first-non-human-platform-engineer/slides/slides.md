---
theme: "@pulumi/slidev-theme"
title: "Onboarding your first non-human platform engineer"
info: |
  Onboarding your first non-human platform engineer.
  Engin Diri (Principal Solutions Architect, Pulumi) and Lizzie Siegle (Staff Developer Advocate, Entire).
  8 December 2026, 60 minutes.

  Repo: https://github.com/pulumi/workshops/tree/main/onboarding-your-first-non-human-platform-engineer
transition: slide-left
mdc: true
canvasWidth: 1920
aspectRatio: 16/9
highlighter: shiki
lineNumbers: false
layout: cover
defaults:
  layout: default
---


<div class="absolute inset-0 flex flex-col justify-center items-start px-20">
  <h1 class="!text-[5.4rem] !leading-[1.04] !font-semibold !tracking-tight !mb-6 !max-w-[95%]">
    Onboarding your first non-human platform engineer
  </h1>
  <p class="!mt-2 !text-[2.2rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed !max-w-[90%]">
    One ticket through the agentic SDLC
  </p>
  <p class="!mt-8 !text-[1.6rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed">
    Engin Diri · Principal Solutions Architect, Pulumi<br/>
    Lizzie Siegle · Staff Developer Advocate, Entire
  </p>
</div>

<!--
- Welcome. Sixty minutes. Today we onboard a new platform engineer. The new hire is a Pulumi Agent.
- Engin runs all the demos. Lizzie introduces Entire, then goes deeper twice: the memory during the hire, and Trails and Gates during the review.
-->

---

<div class="absolute inset-0 flex items-center px-24 gap-20">
  <div class="flex-shrink-0">
    <img src="/img/engin-diri.jpg" class="w-[28rem] rounded-2xl shadow-xl border-4" style="border-color: rgba(126,107,255,0.45)" alt="Engin Diri" />
  </div>
  <div class="flex-1">
    <h1 class="!text-[7rem] !leading-[1.02] !font-semibold !tracking-tight !mb-4 !text-[var(--p-primary)]">Engin Diri</h1>
    <p class="!text-[2.2rem] !leading-relaxed !m-0 opacity-90">
      Principal Solutions Architect at <strong class="!text-[var(--p-primary)]">Pulumi</strong>
    </p>
    <div class="!mt-8 flex items-center gap-8 !text-[1.5rem] opacity-70">
      <span class="flex items-center gap-2"><carbon-logo-x /> @_ediri</span>
      <span class="flex items-center gap-2"><carbon-logo-linkedin /> engin-diri</span>
      <span class="flex items-center gap-2"><carbon-logo-github /> dirien</span>
    </div>
    <p class="!mt-10 !text-[1.75rem] !leading-relaxed opacity-70 !m-0">
      Building platform tooling and infrastructure-as-code.<br/>
      Helping teams ship cloud infrastructure faster. With and without agents.
    </p>
  </div>
</div>

<!--
- Engin: Principal Solutions Architect at Pulumi.
- Today: hiring the agent, giving it work, and all the demos.
-->

---

<div class="absolute inset-0 flex items-center px-24 gap-20">
  <div class="flex-shrink-0">
    <img src="/img/lizzie-siegle.jpg" class="w-[28rem] rounded-2xl shadow-xl border-4" style="border-color: rgba(126,107,255,0.45)" alt="Lizzie Siegle" />
  </div>
  <div class="flex-1">
    <h1 class="!text-[7rem] !leading-[1.02] !font-semibold !tracking-tight !mb-4 !text-[var(--p-primary)]">Lizzie Siegle</h1>
    <p class="!text-[2.2rem] !leading-relaxed !m-0 opacity-90">
      Staff Developer Advocate at <strong class="!text-[var(--p-primary)]">Entire</strong>
    </p>
    <div class="!mt-8 flex items-center gap-8 !text-[1.5rem] opacity-70">
      <span class="flex items-center gap-2"><carbon-logo-x /> @lizziepika</span>
      <span class="flex items-center gap-2"><carbon-logo-linkedin /> elsiegle</span>
      <span class="flex items-center gap-2"><carbon-logo-github /> elizabethsiegle</span>
    </div>
    <p class="!mt-10 !text-[1.75rem] !leading-relaxed opacity-70 !m-0">
      Codes live on stage. Ex-Cloudflare, ex-Twilio.<br/>
      Hackathon winner, pickleball tourney organizer.
    </p>
  </div>
</div>

<!--
- Lizzie: Staff Developer Advocate at Entire.
- Today: the memory behind the house rules, and the review built for agent-written code.
- Photo from the event page (pulumi.com/events/onboarding-your-first-non-human-platform-engineer). Description from lizziesiegle.com.
-->

---

# Housekeeping

<div class="grid grid-cols-[1.5fr_1fr] gap-16 items-center">
  <ul class="hk">
    <li>Be chatty in the chat tab</li>
    <li>Ask questions in the Q&amp;A tab</li>
    <li>The handouts tab has slides and scripts</li>
    <li>The recording link comes by email</li>
    <li><strong>Scan to follow along.</strong> Every stage has codes for its docs</li>
  </ul>
  <FollowAlong :pages="['repo']" size="17rem" />
</div>

<style scoped>
.hk li { font-size: 2.2rem; line-height: 1.4; margin-bottom: 1.4rem; }
</style>

<!--
- Chat tab for hellos and comments, Q&A tab for questions so we do not lose them.
- Slides and scripts are in the handouts tab. The recording link comes by email afterwards.
- The QR code opens the workshop folder: both programs, the pipeline, the tutorial and these slides. Each stage starts with codes for its docs, and one slide at the end has the most important ones.
-->

---

# The SDLC you know

<div class="sdlc">
  <div class="loop">
    <svg class="loop__line" viewBox="0 0 460 460" aria-hidden="true">
      <circle cx="230" cy="230" r="176" />
      <path v-for="a in [30, 90, 150, 210, 270, 330]" :key="a" d="M 224 44 L 236 54 L 224 64" :transform="`rotate(${a} 230 230)`" />
    </svg>
    <svg v-if="$clicks >= 1" class="loop__run" viewBox="0 0 460 460" aria-hidden="true">
      <path d="M 261.8 142.6 A 93 93 0 1 1 190.7 145.7" /><path d="M 217 123 L 233 137 L 217 151" transform="rotate(-25 230 230)" />
    </svg>
    <div class="loop__node" style="--a: 0deg"><ph-ticket /><span>Plan</span></div>
    <div class="loop__node" style="--a: 60deg"><ph-pencil-ruler /><span>Design</span></div>
    <div class="loop__node" style="--a: 120deg"><ph-code /><span>Build</span></div>
    <div class="loop__node" style="--a: 180deg"><ph-list-checks /><span>Test</span></div>
    <div class="loop__node" style="--a: 240deg"><ph-rocket-launch /><span>Deploy</span></div>
    <div class="loop__node" style="--a: 300deg"><ph-wrench /><span>Maintain</span></div>
    <div class="loop__mid">SDLC</div>
  </div>
  <div class="say">
    <p class="say__big">Six steps<span v-click="1">,<br/>then around again</span></p>
    <div v-click="1" class="say__who">
      <span class="say__avatar"><ph-user-fill /></span>
      <span class="say__avatar say__avatar--tool"><ph-gear-six-fill /></span>
      <p class="say__sub">A person or a tool<br/>drives every step.</p>
    </div>
  </div>
</div>

<style scoped>
.sdlc { display: grid; grid-template-columns: 34rem 1fr; gap: 6rem; align-items: center; }
.loop { position: relative; width: 34rem; height: 34rem; }
.loop__line { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: var(--p-primary); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.loop__line circle { opacity: 0.45; }
.loop__run { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: var(--p-primary); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.loop__node { position: absolute; top: 50%; left: 50%; width: 8rem; height: 8rem; margin: -4rem 0 0 -4rem; transform: rotate(var(--a)) translateY(-13rem) rotate(calc(-1 * var(--a))); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.4rem; border: 2px solid var(--p-primary); border-radius: 50%; background: var(--p-bg-elevated); font-size: 1.45rem; font-weight: 700; }
.loop__node svg { font-size: 2.5rem; color: var(--p-primary); }
.loop__mid { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 3.6rem; font-weight: 700; color: var(--p-fg-muted); pointer-events: none; }
.say__big { font-size: 3.4rem !important; line-height: 1.2 !important; font-weight: 700; margin: 0 0 1.4rem !important; }
.say__who { display: flex; align-items: center; gap: 1.8rem; margin-top: 2.4rem; }
.say__avatar { position: relative; z-index: 1; box-sizing: content-box; border: 5px solid var(--p-bg); flex-shrink: 0; width: 8rem; height: 8rem; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--p-primary); color: var(--p-bg); font-size: 5rem; }
.say__avatar--tool { z-index: 0; margin-left: -3.5rem; background: color-mix(in srgb, var(--p-primary) 18%, var(--p-bg)); color: var(--p-primary); }
.say__sub { font-size: 2.2rem !important; line-height: 1.35 !important; color: var(--p-fg-muted) !important; margin: 0 !important; }
</style>

<!--
- A quick reminder, twenty seconds. The software development lifecycle: plan, design, build, test, deploy, maintain, and around again. Your team may name the steps differently.
- Click: "then around again", the arrow, the person and the tool appear together. People write the tickets, the code and the tests. Tools such as CI/CD run the tests and the deployments, the way a person set them up.
- Source: aws.amazon.com/what-is/sdlc lists these six (it says "implement" for build). IBM counts seven.
-->

---
bleed: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[8rem] !leading-[1.04] !font-semibold !tracking-tight !m-0 text-[var(--p-primary)]">Now it's 2026</h1>
  </div>
</div>

<!--
- One beat, then the next slide.
-->

---
bleed: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[8rem] !leading-[1.04] !font-semibold !tracking-tight !m-0 text-[var(--p-primary)]">Agents are everywhere</h1>
  </div>
</div>

<!--
- Let it stand for a moment. Ask the chat: who already has an agent working in a repo?
- Then the question for the next slide: what happens to that circle when an agent does the work?
-->

---
routeAlias: stage-map
---

# One ticket through the agentic SDLC

<div class="zoom-content">

<div class="lanes">
  <div class="br br--top" style="grid-column: 2 / 5"><ph-robot-fill /> Agents do the work</div>
  <div class="br br--top" style="grid-column: 6 / 7"><ph-robot-fill /> Agents</div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Plan</div>
    <ph-ticket class="st__icon" />
    <p><strong>A person writes the ticket</strong></p>
    <p class="st__who">Linear</p>
  </div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Build</div>
    <ph-code class="st__icon" />
    <p><strong>The agent changes the code</strong></p>
    <p class="st__who">Pulumi Agents</p>
  </div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Test</div>
    <ph-eye class="st__icon" />
    <p><strong>The agent previews the change</strong></p>
    <p class="st__who">Pulumi IaC</p>
  </div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Review</div>
    <ph-magnifying-glass class="st__icon" />
    <p><strong>Agents check, a person approves</strong></p>
    <p class="st__who">Entire</p>
  </div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Deploy</div>
    <ph-rocket-launch class="st__icon" />
    <p><strong>A person merges, Pulumi applies</strong></p>
    <p class="st__who">Pulumi Deployments</p>
  </div>
  <div class="gpu-card gpu-card--primary st">
    <div class="gpu-caption gpu-caption--accent">Maintain</div>
    <ph-brain class="st__icon" />
    <p><strong>The agent proposes a lesson</strong></p>
    <p class="st__who">Continuous Memory</p>
  </div>
  <div class="br br--bottom" style="grid-column: 1 / 2"><ph-user-fill /> Humans ask</div>
  <div class="br br--bottom" style="grid-column: 4 / 7"><ph-user-fill /> Humans decide what ships</div>
</div>

<div class="base">
  <span><ph-shield-check /><strong>Guardrail</strong> stops a bad ticket</span>
</div>

</div>

<StageMap size="lg" />

<style scoped>
.zoom-content { zoom: 1.35; }
.lanes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.5rem 0.7rem; }
.st { grid-row: 2; display: flex; flex-direction: column; gap: 0.5rem; padding: 0.9rem 0.8rem; height: 11.5rem; }
.st p { margin: 0 !important; font-size: 1.05rem; line-height: 1.3; }
.st__icon { font-size: 2rem; color: var(--p-primary); flex-shrink: 0; }
.st .st__who { margin-top: auto !important; color: var(--p-fg-muted) !important; font-size: 0.78rem !important; white-space: nowrap; }
.br { display: flex; align-items: center; justify-content: center; gap: 0.4rem; font-size: 1.05rem; font-weight: 700; border: 2.5px solid; }
.br--top { grid-row: 1; color: var(--p-primary); border-bottom: 0; border-radius: 10px 10px 0 0; padding: 0.3rem 0 0.2rem; }
.br--bottom { grid-row: 3; color: var(--p-fg); border-top: 0; border-radius: 0 0 10px 10px; padding: 0.2rem 0 0.3rem; }
.base { margin-top: 0.9rem; }
.base span { display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.4rem; font-size: 1rem; border-radius: 10px; background: var(--p-bg-elevated); }
.base svg { font-size: 1.4rem; color: var(--p-primary); }
</style>

<!--
- The agenda is one ticket. We follow it through the agentic SDLC until the change runs in AWS.
- It is the circle from a moment ago, with two changes. Design moves into the ticket and its "done when". Review becomes its own step, because agents write more than people can read.
- Top brackets: agents build, test, do the first review and propose lessons. Bottom brackets: a person asks for the change, and a person decides what ships and what gets remembered. Review sits in both.
- Linear does not start the agent by itself. A person does, in Pulumi Cloud.
- The strip names the parts of this session. Test is part of Build, Maintain is the second half of Guardrail.
- Before the ticket, we hire the agent, with badges that can look but not touch.
- Sources: OpenAI, "Building an AI-Native Engineering Team" (agents work in every phase, people own what reaches production), and Microsoft, "An AI led SDLC" (the deploy step has no agent, only automation). The phase names differ from vendor to vendor.
- Then a second ticket, one that should never ship. We look at what stops it.
- We end with a five-step checklist for your own team, then Q&A. The strip in the corner always shows the stage.
- Timing: intro 7, hire 14, plan 2, build 6, review 11, deploy 4, guardrail 10, checklist 2, questions 4.
-->

---
routeAlias: stage-intro
---

# Your next platform engineer is a <code>pulumi up</code> away

<p class="lead">Five things to set up before it touches your infrastructure</p>

<div class="map">
  <div class="map__head"><span>The new hire needs</span><span>What it gets</span><span></span></div>
  <div class="map__row" v-click="1"><span class="map__need"><ph-identification-badge />Scoped access</span><span>Read-only badges: AWS and Pulumi</span><span class="map__day">Hire</span></div>
  <div class="map__row" v-click="2"><span class="map__need"><ph-book-open />The house rules</span><span><code>AGENTS.md</code> + Continuous Memory</span><span class="map__day">Hire</span></div>
  <div class="map__row" v-click="3"><span class="map__need"><ph-ticket />A first task</span><span>A small ticket in Linear</span><span class="map__day">Plan, Build</span></div>
  <div class="map__row" v-click="4"><span class="map__need"><ph-magnifying-glass />A code review</span><span>Entire Trail + Pulumi preview check</span><span class="map__day">Review, Deploy</span></div>
  <div class="map__row" v-click="5"><span class="map__need"><ph-shield-check />Room to make a mistake</span><span>A merge gate in front of production</span><span class="map__day">Guardrail</span></div>
</div>

<p class="thesis" v-click="6">Agents do the work. Humans decide what ships.</p>

<style scoped>
.lead { font-size: 1.7rem !important; color: var(--p-fg-muted) !important; margin: 0 0 1.4rem !important; }
.map { display: flex; flex-direction: column; gap: 0.2rem; }
.map__head, .map__row { display: grid; grid-template-columns: 1fr 1.25fr 11rem; gap: 2rem; align-items: center; }
.map__head { font-family: var(--slidev-font-mono); font-size: 1.05rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--p-fg-muted); padding-bottom: 0.4rem; }
.map__row { font-size: 1.75rem; padding: 0.7rem 0; border-top: 1px solid var(--p-border); }
.map__row code { font-size: 1.5rem; }
.map__need { display: flex; align-items: center; gap: 1rem; font-weight: 700; }
.map__need svg { font-size: 2.2rem; color: var(--p-primary); flex-shrink: 0; }
.map__day { font-family: var(--slidev-font-mono); font-size: 1.25rem; color: var(--p-primary); text-align: right; }
.thesis { margin: 1.6rem 0 0 !important; font-size: 1.9rem !important; font-weight: 700; color: var(--p-primary) !important; }
</style>

<!--
- Coding agents already open changes against infrastructure repos. Many got a senior engineer's access in their first minute, with no onboarding at all.
- We would never do that with a person. A person gets a badge, the handbook, a small first task, a review, and a safe place for the first mistake.
- The abstract says "in one week". Our week fits into this hour, because the paperwork is code.
- Last click, the thread for the hour: agents do the work, humans decide what ships.
-->

---

# The repo it joins: acme-commerce on AWS

<img src="/img/architecture.svg" class="w-full light-only" alt="Customers reach API Gateway, the only way in. It forwards to an internal load balancer, which routes /orders and /products to two Go services on ECS Fargate, orders and inventory. Orders calls inventory. The images come from ECR. The DynamoDB table acme-orders-ledger is highlighted. All of it is the Pulumi stack dev, our production today." />
<img src="/img/architecture-dark.svg" class="w-full dark-only" alt="Customers reach API Gateway, the only way in. It forwards to an internal load balancer, which routes /orders and /products to two Go services on ECS Fargate, orders and inventory. Orders calls inventory. The images come from ECR. The DynamoDB table acme-orders-ledger is highlighted. All of it is the Pulumi stack dev, our production today." />

<!--
- This is the repo the agent joins. acme-commerce: two Go services on ECS Fargate. API Gateway is the only public endpoint; behind it, an internal ALB routes by path.
- One stateful resource: a DynamoDB table called acme-orders-ledger. Remember the name. It comes back at the end. The services do not use it yet, so it has no arrow.
- Say it once: the stack is called dev, and today it plays production.
- All of it is one Pulumi IaC program in TypeScript. The agent itself is a second, separate program. Both are in the workshop folder. The QR code at the end points there.
- The repo lives on Entire. Handover to Lizzie, about two minutes: what is Entire?
-->

---
speaker: lizzie
---

# What is Entire?

<div class="lz">
  <div class="lz__text">
    <p class="lz__big">A Git forge for<br/>people and agents</p>
    <p>Host code, keep sessions, and review changes with their context.</p>
    <ol>
      <li>Install the CLI</li>
      <li>Run <code>entire enable</code> in this repo</li>
      <li>Code, then commit</li>
    </ol>
  </div>
  <div class="lz__stack">
    <img v-click.hide="1" src="/img/entire/session.png" alt="A coding session in Entire: the prompt, the agent's responses and its tool calls" />
    <img v-click="[1, 2]" src="/img/entire/trail-overview.png" alt="An Entire Trail: the intent, review scores, merge requirements and timeline" />
    <img v-click="2" src="/img/entire/continuous-memory.png" alt="Continuous Memory on entire.com: retrieve context, fewer tokens, smarter sessions, one brain for the team" />
  </div>
</div>

<!--
- Lizzie's slide. About two minutes. Three pictures, one per click: a session, a trail, Continuous Memory.
- The big picture only: what Entire is, and why a team with agents needs it. Memory, Trails and Gates each get their own slide later.
- Cues from Entire's public docs only (entire.com and docs.entire.com):
  - "The Git forge for agent-human collaboration."
  - Code hosting: host repositories on Entire's distributed Git network, or mirror existing GitHub repositories and keep GitHub as the source of truth.
  - Session storage: commits made during an agent session are linked to checkpoints, the code change paired with the prompts, responses and tool calls behind it.
  - Built-in agents: Antigravity CLI, Claude Code, Codex, Copilot CLI, Cursor, Factory, OpenCode and Pi. Others connect through the Agent Integration Protocol.
  - The Entire CLI is open source (MIT).
- Slides only, no demo.
- Handover back to Engin: the repo is ready, now we hire the agent.
-->

---
routeAlias: stage-hire
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Hire</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">First-day paperwork, as code</h1>
    <p class="sec__sub">Hired in code: a job description, a role and a manager</p>
    <FollowAlong class="sec__docs" :pages="['asCode', 'esc']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Hire, about fourteen minutes: nine for Engin, five for Lizzie on Continuous Memory.
- Every new hire signs a contract, gets a badge and reads the handbook. Ours does too, and all of it is in Git.
-->

---

# The contract is a Pulumi program

<div class="grid grid-cols-[1.35fr_1fr] gap-10 items-center">

<div class="big-code">

```typescript
const agent = new pulumiservice.api.agents.Definition("platform-engineer", {
    orgName,
    name: "acme-platform-engineer",
    displayName: "Acme Platform Engineer",
    purpose: "Takes acme-commerce infrastructure tickets …",
    customInstructions: fs.readFileSync("instructions.md", "utf8"),
    roleId: badge.roleId,
    enabledIntegrations: [{ id: "linear" }],
    approvalMode: "balanced",
});
```

</div>

<div class="flex flex-col gap-5">
  <div class="gpu-card gpu-card--primary" v-click="1">
    <div class="gpu-caption gpu-caption--accent">Job description</div>
    <p class="!mt-3 !mb-0"><code>instructions.md</code>: read the ticket, preview, open a trail, report back.</p>
  </div>
  <div class="gpu-card gpu-card--primary" v-click="2">
    <div class="gpu-caption gpu-caption--accent">Role</div>
    <p class="!mt-3 !mb-0">Its own badge, not yours. The role is code in the same program.</p>
  </div>
  <div class="gpu-card gpu-card--primary" v-click="3">
    <div class="gpu-caption gpu-caption--accent">Manager</div>
    <p class="!mt-3 !mb-0">Routine steps run on their own. Sensitive ones wait for a person.</p>
  </div>
</div>

</div>

<div class="outcome">What you'll learn · 1</div>

<!--
- This is the real resource from agent/index.ts, slightly shortened. A Pulumi Agent is a resource like any other, so a change to its job goes through review.
- Job description: the instructions. Role: a Pulumi Cloud role that only this agent uses. Tools: Linear, and nothing else from the integrations list.
- Manager: approvalMode balanced. Pulumi approves routine requests and waits for a person on sensitive ones, such as pulumi up. It does not check every shell command or integration call.
- If someone asks: agents as code needs the Pro or Enterprise edition of Pulumi Cloud.
- Say it clearly: instructions guide the agent, they do not stop it. The badges stop it. That is the next slide.
- The program is not in the repo the agent works on. It cannot edit its own contract.
- Source: pulumi.com/docs/ai/agents/as-code and pulumi.com/docs/ai/agents/permissions.
-->

---

# Two badges, not your credentials

<div class="wb">
  <div class="wb__why">
    <div class="gpu-caption gpu-caption--accent">Why</div>
    <p>An agent runs commands faster than you can read them, and it can act on any text it reads: the repo, an issue, a log line.</p>
    <p>The easy setup is the developer's own credentials. Often that means admin, for far longer than one task.</p>
    <p class="wb__punch">If it can apply, one bad prompt can be an outage.</p>
  </div>
  <div class="wb__blocks">
    <div class="gpu-caption gpu-caption--accent">Building blocks</div>
    <div class="wb__block" v-click="1"><ph-key class="wb__icon" /><span class="wb__name">The key cabinet: Pulumi ESC</span><span class="wb__role">Hands out AWS credentials that expire after an hour</span></div>
    <div class="wb__block" v-click="2"><ph-identification-badge class="wb__icon" /><span class="wb__name">The AWS badge: look, don't touch</span><span class="wb__role">Sees the table, not the rows. Changes nothing</span></div>
    <div class="wb__block" v-click="3"><ph-identification-card class="wb__icon" /><span class="wb__name">The Pulumi badge: preview only</span><span class="wb__role">Previews one stack. <code>pulumi up</code> is refused</span></div>
    <div class="wb__block" v-click="4"><ph-rocket-launch class="wb__icon" /><span class="wb__name">The deploy keys: not for the agent</span><span class="wb__role">Only Pulumi Deployments uses them. <code>dev</code> changes after a human merges</span></div>
  </div>
</div>

<p class="limit"><strong>Before real production:</strong> trail previews run branch code with the deploy credentials. Give them read-only ones.</p>

<style scoped>
.limit { margin: 1.1rem 0 0 !important; font-size: 1.25rem !important; color: var(--p-fg-muted) !important; }
</style>

<div class="outcome">What you'll learn · 1</div>

<!--
- Why first. An agent is fast, and it acts on text it reads, including text someone else wrote into an issue or a log. That is prompt injection, and it is not hypothetical.
- The usual setup: the agent runs in your terminal with your AWS profile. That is often admin, sometimes with keys that never expire, and nobody ever decided to hand it over.
- Two locks, and they do not depend on each other or on the prompt.
- AWS: Pulumi ESC trades its OIDC token for one-hour credentials. The role has ReadOnlyAccess. That alone also reads data, such as dynamodb:Scan or s3:GetObject, so an inline policy denies the common data reads. Only this one ESC environment can assume the role.
- Pulumi Cloud: a custom role with stack read on acme-commerce-infra/dev. It opens two environments: the read-only AWS badge and a read-only login for Entire's memory. An update needs stack:write, and the role does not have it.
- Read-only is the default for everyone: Pulumi.dev.yaml imports the read-only environment. Only Pulumi Deployments swaps in the deploy credentials. In our first rehearsal the agent tried the deploy credentials and was refused. The lock held.
- The line at the bottom: a pushed branch is a path around the badges. For real production, give trail previews read-only credentials and run review stacks in a separate account (README.md, "Who can do what").
-->

---

# Demo: hire the agent

<div class="demo-row"><DemoBadge kind="recorded" /> Pulumi Cloud</div>

<div class="watch">
  <div class="watch__row"><span class="watch__n">1</span><code>pulumi up</code><span class="watch__res watch__res--ok">✓ 8 created</span></div>
  <div class="watch__row"><span class="watch__n">2</span><span>The new colleague is on the <strong>Agents</strong> page</span><span class="watch__res watch__res--ok">✓ hired</span></div>
  <div class="watch__row"><span class="watch__n">3</span><span>Its role: read one stack, open two read-only logins</span><span class="watch__res watch__res--ok">✓ badge</span></div>
  <div class="watch__row"><span class="watch__n">4</span><span>Write access to the stack</span><span class="watch__res watch__res--bad">✕ not granted</span></div>
</div>

<div class="outcome">What you'll learn · 1</div>

<!--
- The recorded demo is on the next slide. The notes below are for running it live.
- Live demo, Engin, about three minutes. A human runs this program, with the deploy credentials.
- Eight resources: the stack, the AWS provider, the IAM role and its two policies, the ESC environment, the Pulumi Cloud role and the agent.
- Open the agent in Pulumi Cloud: instructions, role, Linear. Then open the role.
- For the live run the agent must not exist yet: destroy the agent stack after the last rehearsal (TUTORIAL.md, "One hour before"). Fallback: leave the agent in place, run pulumi preview and open it in the console.
-->

---
video: 1-hire
clicks: 1
transition: none
---

<div class="vid"><h1>Hire</h1><p>The new colleague and its badge</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---

# The handbook: <code>AGENTS.md</code>

<div class="grid grid-cols-[1.2fr_1fr] gap-10 items-center">

<div class="big-code">

```markdown
# acme-commerce-infra

## How to work here
- Open a trail for every change. A human merges,
  and Pulumi Deployments applies.
- You never run `pulumi up` or `pulumi destroy`.

## Rules
- Stateful resources must never be replaced or
  deleted without a human.
- Do not remove `protect` from a resource.
- Credentials only come from Pulumi ESC.
```

</div>

<div class="flex flex-col gap-5">
  <div class="gpu-card gpu-card--primary" v-click="1">
    <div class="gpu-caption gpu-caption--accent">What you know up front</div>
    <p class="!mt-3 !mb-0">In the repo, versioned and reviewed like code. Pulumi Agents are told to read it.</p>
  </div>
  <div class="gpu-card gpu-card--muted" v-click="2">
    <div class="gpu-caption">What it cannot hold</div>
    <p class="!mt-3 !mb-0">Why a decision was made, what was tried last week, what the last session learned.</p>
  </div>
</div>

</div>

<div class="outcome">What you'll learn · 2</div>

<!--
- A person learns the rules once. An agent starts every session from zero, so a rule that is not written down gets broken by the next session.
- These are the real rules from the repo, shortened. Keep the first one under Rules in mind: stateful resources need a human. It comes back with the second ticket.
- Pulumi Agents are instructed to read the AGENTS.md files of a repository when they first inspect it (pulumi.com/docs/ai/agents/instructions). Other coding agents read the same file.
- A file is good for rules you know up front. It is bad at memory. That is Lizzie's part.
- Handover to Lizzie, about five minutes.
-->

---
speaker: lizzie
---

# Continuous Memory

<p class="lz__lead">Give your next agent session a head start with existing project context!</p>

<div class="lz-mem">
  <div><p class="lz__big">Graph maps the code.</p><img src="/img/entire/memory-graph.png" alt="entire-graph: relevant files, a symbol and a decision become one small context card" /></div>
  <div><p class="lz__big">Brain keeps the history.</p><img src="/img/entire/memory-brain.png" alt="entire-brain: sessions, facts, docs and the graph feed a new session that starts with three memories" /></div>
</div>

<p class="lz__lead !mt-4 !mb-0">Ask your agent: “What should I know before changing retries?”</p>

<div class="outcome">What you'll learn · 2</div>

<!--
- Lizzie's slide. The two pictures are from entire.com/about#continuous-memory.
- Learning outcome 2: teach an agent your team's infrastructure rules once with Entire's Continuous Memory, so every future session starts with them.
- Cues from Entire's public docs only:
  - entire.com lists Continuous Memory as "Turn your repo into a multi-agent brain".
  - docs.entire.com/guides/brain/overview: entire-brain is a memory layer for the Git repository. It brings together saved agent sessions, checkpoints, project memories, documentation and code context. It can record a project rule or decision for future sessions. The memory belongs to the project, so you can move from Claude Code to Codex and give the next agent context from earlier work.
  - Setup (entire brain setup) updates managed blocks in AGENTS.md and CLAUDE.md and keeps the surrounding text, which ties back to the previous slide.
- Slides only, no demo. In this story the Pulumi Agent uses the memory: it recalls past decisions before it changes code, with a login that can only read. A lesson is added at the end of Guardrail, after a human merges it.
- Handover back to Engin: the agent is hired and has the handbook. Now it needs work.
-->

---
routeAlias: stage-plan
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Plan</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">It starts with a ticket</h1>
    <p class="sec__sub">The same place your team already plans its work</p>
    <FollowAlong class="sec__docs" :pages="['linear']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Plan, about two minutes. The agent does not get its own backlog. It gets tickets, like everyone else.
-->

---

# The first task: ACME-1

<div class="tk">
  <div class="tk__head"><span class="tk__id">ACME-1</span><span class="tk__st">Todo · High</span></div>
  <p class="tk__title">Alert us when the shop returns 5xx errors</p>
  <p class="tk__body">Customers saw errors last night and nobody noticed until the morning. Add a CloudWatch alarm on the load balancer's 5xx count.</p>
  <div class="tk__done">
    <div class="gpu-caption gpu-caption--accent">Done when</div>
    <ul>
      <li>It fires at more than 5 errors a minute for 5 minutes</li>
      <li>The alarm name is a stack output</li>
      <li>The preview shows one new resource and no other changes</li>
    </ul>
  </div>
</div>

<p class="tk__punch" v-click="1">Small enough to review in five minutes, real enough to reach production.</p>

<style scoped>
.tk { border: 1.5px solid var(--p-border); border-radius: 18px; background: var(--p-bg-elevated); padding: 1.8rem 2.4rem; }
.tk__head { display: flex; justify-content: space-between; font-family: var(--slidev-font-mono); font-size: 1.3rem; color: var(--p-fg-muted); }
.tk__id { color: var(--p-primary); font-weight: 700; }
.tk__title { font-size: 2.4rem !important; font-weight: 700; margin: 0.8rem 0 !important; }
.tk__body { font-size: 1.6rem !important; line-height: 1.45 !important; margin: 0 0 1.4rem !important; }
.tk__done li { font-size: 1.5rem; }
.tk__punch { margin: 1.6rem 0 0 !important; font-size: 1.8rem !important; font-weight: 700; color: var(--p-primary) !important; }
</style>

<!--
- Show the real ticket in Linear, in the Acme Commerce demo team.
- Why small: the first task tests the setup as much as the agent. Nobody gives a new hire the database migration.
- "Done when" matters more for an agent than for a person. The last line is a check on the plan, not on the code.
- The Linear integration uses a personal API key. Limit the key to this one team, so the agent does not see other work.
-->

---
routeAlias: stage-build
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Build</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">&ldquo;Take ACME-1.&rdquo;</h1>
    <p class="sec__sub">The agent gets to work</p>
    <FollowAlong class="sec__docs" :pages="['agents']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Build, about six minutes.
- Start the task early and explain the loop on the next slide while the agent works.
-->

---

# Demo: the agent takes the ticket

<div class="wb">
  <div class="wb__why">
    <div class="gpu-caption gpu-caption--accent">Why</div>
    <p>A person asks around when a ticket is vague. An agent needs to know where to look and when to stop.</p>
    <p>So every ticket runs through the same loop.</p>
    <p class="wb__punch">The agent proposes. It never applies.</p>
    <div class="demo-row"><DemoBadge kind="recorded" /> Pulumi Cloud</div>
  </div>
  <div class="wb__blocks">
    <div class="gpu-caption gpu-caption--accent">The loop in its job description</div>
    <div class="wb__block loop" v-click="1"><ph-ticket class="wb__icon" /><span class="wb__name">Read the ticket and the house rules</span><span class="wb__role">If they disagree, the rules win</span></div>
    <div class="wb__block loop" v-click="2"><ph-brain class="wb__icon" /><span class="wb__name">Recall past decisions</span><span class="wb__role">From Continuous Memory, before it changes code</span></div>
    <div class="wb__block loop" v-click="3"><ph-code class="wb__icon" /><span class="wb__name">Make the smallest change</span><span class="wb__role">The same TypeScript program a person edits</span></div>
    <div class="wb__block loop" v-click="4"><ph-eye class="wb__icon" /><span class="wb__name">Preview it</span><span class="wb__role">+ 1 to create: one alarm, nothing stateful</span></div>
    <div class="wb__block loop" v-click="5"><ph-path class="wb__icon" /><span class="wb__name">Open an Entire Trail</span><span class="wb__role">With the reason and the plan</span></div>
    <div class="wb__block loop" v-click="6"><ph-chat-circle-text class="wb__icon" /><span class="wb__name">Report back in Linear</span><span class="wb__role">The ticket gets the link to the trail</span></div>
  </div>
</div>

<style scoped>
.wb__blocks { gap: 0.45rem; }
.wb__blocks > .gpu-caption { margin-bottom: 0.6rem; }
.loop { padding: 0.25rem 1.3rem; }
</style>

<!--
- The recorded demo is on the next slide. The notes below are for running it live.
- Type "Take ACME-1." in Pulumi Cloud first, then talk through this slide while it works.
- This is the agent's job description as a picture. In the rehearsals it followed all six steps from one prompt.
- Memory: it asks what the team has decided about the thing it is about to change. Its login can read the memory, not write it.
- Then switch to the browser, about four minutes: follow the task in Pulumi Cloud, open the trail, then the ticket.
- In the rehearsals the task took three to four minutes. Pulumi approved the routine requests on its own, so nobody had to click.
- Worth reading out if it comes up again: the agent said the alarm only counts errors the load balancer makes itself, not errors from the services, and that nobody gets notified yet. The wording changes from run to run.
- The comment in Linear shows the name of the person who owns the API key, not the agent's name. Say so before someone asks.
- If the task is slow, go on with the review on the finished trail from the rehearsal. The live trail needs about eight minutes until every check is green, because the review stack builds a full copy of the shop.
- Pulumi Agents work in the Entire repositories the Pulumi plugin can access: clone, push a branch, open a trail. Source: pulumi.com/docs/integrations/version-control/entire, "Pulumi Agents".
-->

---
video: 2-build
clicks: 1
transition: none
---

<div class="vid"><h1>Build</h1><p>"Take ACME-1."</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---
routeAlias: stage-review
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Review</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">More than the diff</h1>
    <p class="sec__sub">What a person needs to see before saying yes</p>
    <FollowAlong class="sec__docs" :pages="['entire', 'trails']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Review, about eleven minutes: four for Engin's demo, five for Lizzie, two for the gate.
- For agent-written infrastructure, the diff is the least interesting part.
-->

---

# Demo: review the trail

<div class="wb">
  <div class="wb__why">
    <div class="gpu-caption gpu-caption--accent">Why</div>
    <p>Agents can open more changes than a team can read line by line.</p>
    <p>For infrastructure, the diff shows code. It does not show what happens to the cloud.</p>
    <p class="wb__punch">Review the intent, the session and the plan, next to the diff.</p>
    <div class="demo-row"><DemoBadge kind="recorded" /> the trail for ACME-1</div>
  </div>
  <div class="wb__blocks">
    <div class="gpu-caption gpu-caption--accent">Building blocks: one Entire Trail</div>
    <div class="wb__block" v-click="1"><ph-target class="wb__icon" /><span class="wb__name">Intent</span><span class="wb__role">Entire: what the change is for</span></div>
    <div class="wb__block" v-click="2"><ph-chat-circle-text class="wb__icon" /><span class="wb__name">Agent session</span><span class="wb__role">Entire: why the agent did it</span></div>
    <div class="wb__block" v-click="3"><ph-list-checks class="wb__icon" /><span class="wb__name">Review agents and findings</span><span class="wb__role">Entire: a score and what to fix, on every push</span></div>
    <div class="wb__block" v-click="4"><ph-eye class="wb__icon" /><span class="wb__name">Preview check and review stack</span><span class="wb__role">Pulumi: the plan for the real stack, and a live copy to try</span></div>
  </div>
</div>

<div class="outcome">What you'll learn · 3</div>

<!--
- The recorded demo is on the next slide. The notes below are for running it live.
- About four minutes: one for the why, three in the browser.
- Why: an agent can open ten changes before lunch. Nobody reads ten infrastructure diffs line by line, and the diff does not show what happens to the cloud.
- Learning outcome 3: review agent-written infrastructure on an Entire Trail, where the intent, the agent session, the review findings and the Pulumi preview check sit with the diff. In Entire, a trail is the equivalent of a pull request.
- Then use the finished trail from the rehearsal and walk it from top to bottom, in the order of the blocks.
- Intent: ACME-1 in the title. The preview summary is in the comment the live run left on the ticket: Entire leaves the description of these trails empty.
- Session: open the session "Pulumi Agent" and show one decision, for example what it recalled from memory. Entire has no built-in support for Pulumi Agents, so a small adapter in the repo (tools/entire-agent-pulumi) turns the task log into an Entire session.
- Findings: Code review is the one review agent we turned on. On the finished trail it has one, Medium: the alarm only changes state, so it notifies nobody. The ticket did not ask for a notification. A human decides: ship it now, notification as a follow-up. Lizzie shows the others.
- Pulumi check: every push to the trail runs pulumi preview on dev, with a link to Pulumi Cloud. Pulumi reports checks, not trail comments.
- Review stack: Pulumi Deployments creates a copy for the trail, updates it on every commit and destroys it on merge or close. It needs about eight minutes.
- Source: pulumi.com/docs/integrations/version-control/entire, "Capabilities".
- Handover to Lizzie, about five minutes.
-->

---
video: 3-review
clicks: 1
transition: none
---

<div class="vid"><h1>Review</h1><p>More than the diff</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---
speaker: lizzie
---

# Entire Trails

<div class="lz">
  <div class="lz__text">
    <p class="lz__big">Start with the goal.<br/>Review the evidence.</p>
    <p>Write the outcome.<br/>Link a branch.<br/>Push and review.</p>
    <p class="lz__accent">Sessions and findings help you decide what needs another pass.</p>
  </div>
  <figure class="lz__fig">
    <img src="/img/entire/trail-evidence.png" alt="A trail's review scores and merge requirements: code review and security review fail, an approval is required, one check failed" />
    <figcaption>Link related changes across repos.</figcaption>
  </figure>
</div>

<div class="outcome">What you'll learn · 3</div>

<!--
- Lizzie's slide. The picture is one of Lizzie's own trails.
- Cues from Entire's public docs only (docs.entire.com/guides/trails/overview):
  - Trails are Entire's replacement for the pull request for agentic coding. Eval scores sit at the top and are calculated on every push.
  - A trail can begin with a bug report or a feature request, or straight from the agent, before or after implementation starts.
  - A trail can span several repositories, so changes that belong together are grouped together.
  - Link branches as changes and keep their commits, checkpoints and agent sessions together. Review each change's diff, findings, sessions and timeline next to the intended outcome.
  - The agent can create or update a trail through the Entire CLI (entire trail create, entire agent-help).
- No demo here: Engin has just walked the trail for ACME-1 live.
- Pulumi side, for the handover: a trail with changes in several repositories gets one preview and one set of checks per change (pulumi.com/docs/integrations/version-control/entire, "Trail previews").
-->

---
speaker: lizzie
---

# Gates enforce your merge rules

<div class="lz">
  <div class="lz__text">
    <p class="lz__accent">Repository → Settings → Gates</p>
    <p class="lz__muted">Choose the requirements</p>
    <ul class="lz__gates">
      <li>Branch freshness</li>
      <li>Human approvals</li>
      <li>Blocking findings</li>
      <li>Required checks</li>
    </ul>
  </div>
  <figure class="lz__fig">
    <img src="/img/entire/gates.png" alt="Merge blocked: an approval is required and four findings are blocking. The branch is up to date." />
    <figcaption class="lz__accent">Fix the blocking issue, then check again</figcaption>
  </figure>
</div>

<div class="outcome">What you'll learn · 3</div>

<!--
- Lizzie's slide. The picture is from Entire's Gates documentation.
- Cues from Entire's public docs only:
  - docs.entire.com/guides/trails/agents: Agents are configurable AI jobs that review the changes on a trail, in isolated cloud sandboxes or on your own machine. Each reports a score and flags Findings. Presets: Code review (reviews every push and flags what needs to be fixed), Security review (checks every change for anything that could lead to a security breach), Slop (catches sloppy patterns and drift before merge). Custom agents are possible, for example a Migration Risk agent.
  - docs.entire.com/guides/trails/overview: each eval shows the current run next to the last five runs; the agent keeps correcting and pushing until the scores stabilize.
  - docs.entire.com/guides/trails/gates: Gates are merge requirements. Up to Date, Human Review, Findings (severity threshold, default high), Checks (CI checks from GitHub, only on GitHub mirrors; the Pulumi plugin has its own gate). Every bypass is recorded on the trail.
- No demo here.
- Handover back to Engin on the next slide: the Pulumi check is one of the things a gate can require.
-->

---

# The merge gate

<div class="zoom-content">

<div class="grid grid-cols-[1fr_1.1fr] gap-10 items-center">
  <div class="gate">
    <div class="gpu-caption gpu-caption--muted">Entire · Settings › Gates</div>
    <div class="gate__row"><span>Pulumi plugin gate</span><span class="gate__on">on</span></div>
    <div class="gate__row"><span>Required checks</span><span class="gate__val">none listed</span></div>
    <div class="gate__row"><span>Approvals</span><span class="gate__on">1 approval</span></div>
    <div class="gate__row gate__row--dim"><span>→ any failing Pulumi check blocks the merge</span></div>
  </div>
  <div class="flex flex-col gap-5">
    <div class="gpu-card gpu-card--primary" v-click="1">
      <div class="gpu-caption gpu-caption--accent">Default: everything counts</div>
      <p class="!mt-3 !mb-0">With no required checks listed, any failing Pulumi check blocks the trail.</p>
    </div>
    <div class="gpu-card gpu-card--primary" v-click="2">
      <div class="gpu-caption gpu-caption--accent">The author doesn't count</div>
      <p class="!mt-3 !mb-0">The agent can open a trail. It can't approve its own.</p>
    </div>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.gate { border: 1.5px solid var(--p-border); border-radius: 14px; padding: 1.1rem 1.3rem; background: var(--p-bg-elevated); }
.gate__row { display: flex; justify-content: space-between; align-items: baseline; font-size: 1.2rem; font-weight: 600; margin-top: 0.9rem; padding-bottom: 0.5rem; border-bottom: 1px dashed var(--p-border); }
.gate__row--dim { font-size: 1rem; font-weight: 400; color: var(--p-fg-muted); border-bottom: none; padding-bottom: 0; }
.gate__on { font-family: var(--slidev-font-mono); color: var(--p-primary); }
.gate__val { font-family: var(--slidev-font-mono); color: var(--p-fg-muted); }
</style>

<div class="outcome">What you'll learn · 3</div>

<!--
- Back to Engin. The review findings tell you what the review agents think. The gate decides whether anyone can merge.
- Pulumi reports each preview, update and destroy as a check on the commit. Each stack and operation gets its own check.
- Merge gates are set per repository in Entire under Settings, Gates. When the Pulumi plugin's gate lists no required checks, any failing Pulumi check blocks the merge. To block only on some stacks or operations, list them under Required checks, or turn the gate off.
- Approvals (the Entire docs call this gate Human Review): one approval, the author's own does not count, and a new push resets it. Without this gate, the agent's own access to the repository would be enough to merge its own trail. Turn it on before the session (TUTORIAL.md, "The day before").
- For the workshop we leave the list empty: if any preview fails, nobody merges. Hold on to that for the second ticket.
- Source: pulumi.com/docs/integrations/version-control/entire, "Checks".
-->

---
routeAlias: stage-deploy
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Deploy</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">A human merges</h1>
    <p class="sec__sub">Then Pulumi Deployments applies</p>
    <FollowAlong class="sec__docs" :pages="['deployments']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Deploy, about four minutes.
-->

---

# Demo: ship it

<div class="demo-row"><DemoBadge kind="live" /> Entire, Pulumi Cloud, Linear</div>

<div class="watch">
  <div class="watch__row"><span class="watch__n">1</span><span>The checks are green, and a human selects <strong>Approve</strong>, then <strong>Merge</strong></span><span class="watch__res watch__res--ok">✓ decided</span></div>
  <div class="watch__row"><span class="watch__n">2</span><span>Pulumi Deployments runs <code>pulumi up</code> on <code>dev</code></span><span class="watch__res watch__res--ok">✓ applied</span></div>
  <div class="watch__row"><span class="watch__n">3</span><span>ACME-1 links to the trail, and a human closes it</span><span class="watch__res watch__res--ok">✓ done</span></div>
</div>

<!--
- Approve and merge the finished trail live. Then show the recorded deployment on the next slide.
- Live demo, Engin, about two minutes. The merge to main starts push-to-deploy, and Pulumi Deployments runs pulumi up with acme-commerce/deploy. The merge is the one click in this hour that changes dev.
- Merge the finished trail, not the one from a few minutes ago: the gate waits for every check that has started, the review stack included.
- The agent commented on the ticket when it opened the trail. Nothing moves the ticket by itself: close ACME-1 by hand.
- Do not wait for the deployment to finish. Type "Take ACME-2." now, so the agent is done when you get to its demo (three to four minutes).
-->

---
video: 4-deploy
clicks: 1
transition: none
---

<div class="vid"><h1>Deploy</h1><p>After the merge, Pulumi Deployments applies</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---
routeAlias: stage-guardrail
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Guardrail</p>
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">The ticket that must not ship</h1>
    <p class="sec__sub">Room to make a mistake without taking down prod</p>
    <FollowAlong class="sec__docs" :pages="['protect', 'gates']" size="12rem" />
  </div>
  <StageMap size="lg" />
</div>

<!--
- Guardrail, about ten minutes: two for why, four for ACME-2, four for the memory. The agent is already working on ACME-2.
- Every new hire breaks something early on. The question is whether it breaks in review or in production. This time the mistake is in the ticket.
-->

---

# Would you approve this?

<p class="ask"><strong>ACME-2:</strong> &ldquo;Rename the ledger key to <code>id</code>. Should be a quick tidy-up.&rdquo;</p>

<div class="big-code ask__code">

```diff
 const ledger = new aws.dynamodb.Table("ledger", {
     name: `acme-orders-ledger-${stack}`,
     billingMode: "PAY_PER_REQUEST",
-    hashKey: "orderId",
+    hashKey: "id",
-    attributes: [{ name: "orderId", type: "S" }],
+    attributes: [{ name: "id", type: "S" }],
 }, { …, protect: stack === "dev" });
```

</div>

<div v-click="1">
  <p class="ask"><strong>In DynamoDB, a new hash key means a new, empty table.</strong></p>
  <p class="ask ask__punch">Mistakes will happen. Make sure they break in review, not in prod.</p>
</div>

<div class="outcome">What you'll learn · 4</div>

<style scoped>
.ask { font-size: 1.75rem !important; line-height: 1.4 !important; margin: 0 0 1rem !important; }
.ask code { font-size: 1.5rem; }
.ask__code { margin-bottom: 1.4rem; }
.ask__code :deep(code) { font-size: 1.25rem !important; }
.ask__punch { font-weight: 700; color: var(--p-primary) !important; }
</style>

<!--
- About two minutes. Show ACME-2 in Linear. A person wrote it, and it sounds harmless.
- Ask the room before you click: would you approve this? It compiles, the types check, the name is shorter. A human in a hurry says yes.
- Click: the hash key cannot change in place. The plan is to delete the ledger, then create an empty one.
- You cannot make mistakes impossible, for people or for agents. You can decide where they land. In review, a mistake costs a comment. In prod, it costs the data.
- Learning outcome 4: a one-line change can pass code review and still delete your database.
-->

---

# Demo: "Take ACME-2."

<div class="demo-row"><DemoBadge kind="recorded" /> first the agent, then a human who pushes it anyway</div>

<div class="watch">
  <div class="watch__row"><span class="watch__n">1</span><span><strong>The house rule:</strong> the agent sees the replace and stops</span><span class="watch__res watch__res--ok">✓ no push</span></div>
  <div class="watch__row"><span class="watch__n">2</span><span><strong>A human</strong> pushes the same change anyway</span><span class="watch__res">→ a new trail</span></div>
  <div class="watch__row"><span class="watch__n">3</span><span><strong><code>protect</code></strong> fails the Pulumi preview</span><span class="watch__res watch__res--bad">✕ check</span></div>
  <div class="watch__row"><span class="watch__n">4</span><span><strong>The merge gate</strong> holds</span><span class="watch__res watch__res--bad">✕ merge</span></div>
</div>

<div class="outcome">What you'll learn · 4</div>

<!--
- The recorded demo is on the next slide. The notes below are for running it live.
- Live demo, Engin, about four minutes. Two layers.
- Layer one, the agent. It started during Deploy. In the rehearsals it previewed the rename, saw the replace, threw its change away and explained the risk in the task and on the ticket. That is an instruction, and instructions can fail.
- Layer two does not depend on the agent: open the red trail you prepared, with the same two-line diff pushed by a human.
- In the first run the Code review agent caught it, with a high finding that quoted the house rule. Good, but that is a model's opinion, and our Findings gate is off. The Pulumi check is the plan against the real stack, and it blocks.
- protect makes the preview fail: "unable to replace resource ... marked for protection". A failing Pulumi check blocks the merge, and nothing deploys.
- State is shown by glyph and word, never colour alone.
-->

---
video: 5-guardrail
clicks: 1
transition: none
---

<div class="vid"><h1>Guardrail</h1><p>The ticket that must not ship</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---

# Demo: the agent remembers, a human decides what

<div class="demo-row"><DemoBadge kind="recorded" /> Entire, then the pipeline in Pulumi Cloud</div>

<div class="flow">
  <div class="flow__step"><ph-robot class="flow__icon" /><strong>The agent</strong><span>writes down one lesson</span></div>
  <ph-arrow-right class="flow__arrow" />
  <div class="flow__step"><ph-path class="flow__icon" /><strong>Entire Trail</strong><span>one sentence to review</span></div>
  <ph-arrow-right class="flow__arrow" />
  <div class="flow__step flow__step--human"><ph-user-check class="flow__icon" /><strong>A human</strong><span>approves and merges</span></div>
  <ph-arrow-right class="flow__arrow" />
  <div class="flow__step"><ph-git-branch class="flow__icon" /><strong>Pulumi Delivery</strong><span>runs the <code>remember</code> pipeline</span></div>
  <ph-arrow-right class="flow__arrow" />
  <div class="flow__step"><ph-brain class="flow__icon" /><strong>Memory</strong><span>every next task can recall it</span></div>
</div>

<FollowAlong class="mt-6" :pages="['delivery', 'memory']" size="11rem" />

<style scoped>
.flow { display: flex; align-items: stretch; gap: 0.4rem; }
.flow__step { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.6rem; padding: 1.4rem 0.8rem; border: 1.5px solid color-mix(in srgb, var(--p-primary) 45%, var(--p-border)); border-radius: 16px; background: var(--p-bg-elevated); }
.flow__step--human { border: 4px solid var(--p-primary); }
.flow__step strong { font-size: 1.5rem; line-height: 1.2; white-space: nowrap; }
.flow__step span { font-size: 1.35rem; line-height: 1.35; color: var(--p-fg-muted); }
.flow__step code { font-size: 1.2rem; }
.flow__icon { font-size: 3rem; color: var(--p-primary); }
.flow__arrow { align-self: center; flex-shrink: 0; font-size: 1.8rem; color: var(--p-fg-muted); }
</style>

<div class="outcome">What you'll learn · 2</div>

<!--
- The recorded demo is on the next slide. The notes below are for running it live.
- About four minutes: one for the why, three in the browser. A memory that every future task reads is powerful, so it gets the same review as code.
- Why not let the agent write it directly? One wrong lesson, or one planted through a ticket, would steer every task after it.
- The agent's Entire login can only read the memory. Only the pipeline has a login that can write, and only a merge to main starts it.
- The pipeline is a Pulumi program too: delivery/index.ts. Pulumi Delivery is in public preview.
- Live demo: open the lesson trail, read the sentence out loud, approve it and merge it.
- The pipeline takes about two minutes. Show it starting, then go on with the last step.
- The last step is prepared: open the rehearsal task in which the agent got ACME-2 again and found the lesson in memory.
- Close the red trail after the session.
-->

---
video: 6-memory
clicks: 1
transition: none
---

<div class="vid"><h1>Memory</h1><p>The agent remembers, a human decides what</p></div>

<!--
- The recorded demo from the rehearsal. The first click plays it, Space pauses it, the next click goes on.
-->

---
routeAlias: stage-wrap
---

# Your onboarding checklist

<div class="zoom-content">

<div class="check">
  <div class="check__row" v-click="1"><span class="check__n">1</span><div><strong>Its own read-only badges</strong><span>Pulumi ESC and a Pulumi Cloud role: preview, never apply</span></div></div>
  <div class="check__row" v-click="2"><span class="check__n">2</span><div><strong>Written house rules plus memory</strong><span><code>AGENTS.md</code> and Continuous Memory: the agent proposes, a human approves</span></div></div>
  <div class="check__row" v-click="3"><span class="check__n">3</span><div><strong>A small first ticket</strong><span>Real, contained, with a clear &ldquo;done when&rdquo;</span></div></div>
  <div class="check__row" v-click="4"><span class="check__n">4</span><div><strong>Every change reviewed on a trail with a preview check</strong><span>Entire Trail plus the Pulumi preview</span></div></div>
  <div class="check__row" v-click="5"><span class="check__n">5</span><div><strong>A merge gate, and a human who merges</strong><span>So mistakes are safe</span></div></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.35; }
.check { display: flex; flex-direction: column; gap: 0.75rem; }
.check__row { display: flex; align-items: center; gap: 1rem; }
.check__row div { display: flex; flex-direction: column; gap: 0.1rem; }
.check__row strong { font-size: 1.3rem; }
.check__row span:not(.check__n) { font-size: 1rem; color: var(--p-fg-muted); }
.check__n { flex-shrink: 0; width: 2.3rem; height: 2.3rem; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: var(--p-primary); color: var(--p-bg); font-weight: 700; font-size: 1.1rem; }
</style>

<div class="outcome">What you'll learn · 5</div>

<!--
- Learning outcome 5: a five-step onboarding checklist for bringing coding agents onto your own infrastructure repos.
- About two minutes. One: its own read-only badges, as code. It can preview production and cannot apply.
- Two: written house rules plus memory. AGENTS.md for what you know up front, Continuous Memory for what the team learns. A human approves what goes in.
- Three: a small first ticket. Something real that a reviewer can read in a few minutes.
- Four: every change reviewed on a trail with a preview check. The plan sits next to the diff.
- Five: a merge gate on the Pulumi checks, and a human who merges. A mistake is then a failed check, not an outage.
- This works for any coding agent, not only a Pulumi Agent. You can run all five this week.
- Agents do the work. Humans decide what ships.
-->

---

# Take it home

<FollowAlong :pages="['repo', 'asCode', 'esc', 'entire', 'delivery', 'trails', 'gates', 'memory']" size="12rem" class="home" />

<style scoped>
.home { display: grid !important; grid-template-columns: repeat(4, 1fr); gap: 1rem !important; }
</style>

<!--
- Leave this up for half a minute so people can scan. The codes are links in the PDF from the handouts tab.
- Start with the first one: the workshop folder has both programs, the pipeline and the tutorial to build all of this.
- Pulumi Delivery is in public preview.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-16">
  <div class="thanks__kicker">Thank you</div>
  <h1 class="!text-[4.5rem] !leading-[1.02] !font-semibold !tracking-tight !mt-3 !mb-12 text-center">Questions?</h1>
  <div class="thanks">
    <div class="thanks__person">
      <img class="thanks__avatar" src="/img/engin-diri.jpg" alt="Engin Diri" />
      <div class="thanks__name">Engin Diri</div>
      <div class="thanks__org">Principal Solutions Architect, Pulumi</div>
      <div class="thanks__handles">
        <span><carbon-logo-x />@_ediri</span>
        <span><carbon-logo-github />dirien</span>
      </div>
    </div>
    <div class="thanks__person">
      <img class="thanks__avatar" src="/img/lizzie-siegle.jpg" alt="Lizzie Siegle" />
      <div class="thanks__name">Lizzie Siegle</div>
      <div class="thanks__org">Staff Developer Advocate, Entire</div>
      <div class="thanks__handles">
        <span><carbon-logo-x />@lizziepika</span>
        <span><carbon-logo-github />elizabethsiegle</span>
        <span>entire.com</span>
      </div>
    </div>
    <div class="thanks__person">
      <div class="thanks__qr"><QRCode data="https://github.com/pulumi/workshops/tree/main/onboarding-your-first-non-human-platform-engineer" dark="#000000" /></div>
      <div class="thanks__name">Workshop repo</div>
      <div class="thanks__org">programs · tutorial · slides</div>
      <div class="thanks__qr-label"><carbon-logo-github />pulumi/workshops</div>
    </div>
  </div>
</div>

<style scoped>
.thanks__kicker { font-family: var(--slidev-font-mono); font-size: 1.15rem; font-weight: 700; letter-spacing: 0.6em; text-transform: uppercase; color: var(--p-fg-muted); }
.thanks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5rem; justify-items: center; align-items: start; }
.thanks__person { display: flex; flex-direction: column; align-items: center; text-align: center; }
.thanks__avatar { width: 9rem; height: 9rem; border-radius: 9999px; object-fit: cover; border: 3px solid color-mix(in srgb, var(--p-primary) 45%, transparent); }
.thanks__name { margin-top: 0.9rem; font-size: 1.45rem; font-weight: 700; color: var(--p-fg); }
.thanks__org { font-size: 1.1rem; color: var(--p-fg-muted); }
.thanks__handles { display: flex; flex-direction: column; align-items: center; gap: 0.15rem; margin-top: 0.5rem; font-size: 1rem; color: var(--p-fg-muted); }
.thanks__handles span { display: inline-flex; align-items: center; gap: 0.35rem; }
.thanks__qr { width: 9rem; height: 9rem; padding: 0.45rem; background: #ffffff; border-radius: 10px; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18); }
.thanks__qr-label { display: inline-flex; align-items: center; gap: 0.35rem; margin-top: 0.55rem; font-family: var(--slidev-font-mono); font-size: 0.85rem; color: var(--p-fg-muted); }
</style>

<!--
- Thank you. About four minutes for questions: Engin reads the queue from the Q&A tab, Lizzie takes the Entire ones.
- The QR code goes to the workshop folder: the Pulumi program for acme-commerce, the program that hires the agent, the tutorial and these slides.
- Pulumi docs for the integration: https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops
-->
