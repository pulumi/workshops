---
theme: "@pulumi/slidev-theme"
title: "Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi"
info: |
  Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi: Break a pull request on purpose and watch three tests and a review stack catch it before merge.
  Speaker Name.

  Repo: https://github.com/pulumi/workshops/tree/main/testing-and-deploying-iac-with-pulumi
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
  <h1 class="!text-[5.4rem] !leading-[1.02] !font-semibold !tracking-tight !mb-6 !max-w-[95%]">
    Testing and deploying infrastructure as code: previews, ephemeral environments and CI/CD pipelines with Pulumi
  </h1>
  <p class="!mt-1 !text-[2.2rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed !max-w-[90%]">
    Break a pull request on purpose and watch three tests and a review stack catch it before merge
  </p>
  <p class="!mt-8 !text-[1.6rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed">
    Speaker Name · Role, Pulumi
  </p>
</div>

<!--
0.5 min. Welcome. Introduce the workshop: testing and deploying infrastructure as code with Pulumi. We start with a real outage, then test at three levels, then run it all on a pull request, then watch a review stack come and go. Promise: a pull request that breaks your infrastructure fails in seconds on a unit test, fails again on a policy check during preview, and gets its own live environment that is destroyed when the pull request closes.
-->

---

<div class="absolute inset-0 flex items-center px-24 gap-20">
  <div class="flex-shrink-0">
    <img src="/img/speaker-placeholder.svg" class="w-[28rem] rounded-2xl shadow-xl border-4" style="border-color: rgba(126,107,255,0.45)" alt="Speaker Name" />
  </div>
  <div class="flex-1">
    <h1 class="!text-[7rem] !leading-[1.02] !font-semibold !tracking-tight !mb-4 !text-[var(--p-primary)]">Speaker Name</h1>
    <p class="!text-[2.2rem] !leading-relaxed !m-0 opacity-90">
      Role at <strong class="!text-[var(--p-primary)]">Pulumi</strong>
    </p>
    <div class="!mt-8 flex items-center gap-8 !text-[1.5rem] opacity-70">
      <span class="flex items-center gap-2"><carbon-logo-x /> @handle</span>
      <span class="flex items-center gap-2"><carbon-logo-linkedin /> handle</span>
      <span class="flex items-center gap-2"><carbon-logo-github /> handle</span>
    </div>
    <p class="!mt-10 !text-[1.75rem] !leading-relaxed opacity-70 !m-0">
      One line on what they build.<br/>
      One line on why this topic matters to them.
    </p>
  </div>
</div>

<!--
0.5 min. Introduce yourself in two sentences: what you build and why testing infrastructure matters to you. Speaker details are placeholders until the speakers are set.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-20 text-center">
  <h1 class="!text-[6.5rem] !leading-tight !font-semibold !tracking-tight !m-0 !max-w-[95%]">Housekeeping and Agenda</h1>
</div>

<!--
0.25 min. Transition slide. Housekeeping first, then the agenda.
-->

---

# Housekeeping

<div class="zoom-content">

<ul class="!mt-8 !text-[1.6rem] !leading-relaxed space-y-5">
  <li>Be chatty in the chat tab</li>
  <li>Ask questions in the Q&amp;A tab</li>
  <li>The handouts tab has slides and scripts</li>
  <li>The recording link comes by email</li>
</ul>

</div>

<style scoped>
.zoom-content { zoom: 1.8; }
</style>

<!--
0.5 min. Housekeeping: chat tab for chatter, Q&A tab for questions, handouts tab for slides and scripts, recording link by email. Tell people to ask questions during the demo, not only at the end.
-->

---

# Today's Agenda

<div class="zoom-content">

<ul class="!mt-8 !text-[1.6rem] !leading-relaxed space-y-5">
  <li>The incident and the question</li>
  <li>Three levels of tests</li>
  <li>Pull requests without stored keys</li>
  <li>Review stacks</li>
  <li>The demo</li>
  <li>Questions</li>
</ul>

</div>

<style scoped>
.zoom-content { zoom: 1.8; }
</style>

<!--
0.75 min. Agenda: the incident and the question, three levels of tests, pull requests without stored keys, review stacks, the demo, questions. About 20 minutes of slides, 60 minutes hands-on, 10 minutes for questions. Check that everyone has a Pulumi organization and the GitHub App ready for the demo.
-->

---

# A code path nobody had run caused 503 errors on Google Cloud APIs on 2025-06-12

<div class="grid grid-cols-2 gap-10 mt-6 quote-slide">
  <div class="gpu-card gpu-card--primary quote-card" v-click>
    <div class="gpu-caption gpu-caption--accent">Google's incident report</div>
    <p>"The code path that failed was never exercised during this rollout due to needing a policy change that would trigger the code."</p>
  </div>
  <div>
    <v-clicks>
    <ul class="!mt-2 !text-[1.2rem] !leading-relaxed space-y-3">
      <li>A policy change with blank fields reached the regional Spanner tables that Service Control reads</li>
      <li>It replicated globally within seconds and sent the binary into a crash loop</li>
      <li>The result: increased 503 errors in external API requests</li>
    </ul>
    </v-clicks>
  </div>
</div>

<div class="psst" v-click>
  <ph-detective class="psst__icon" />
  <span><strong>The report's own verdict:</strong> "If this had been flag protected, the issue would have been caught in staging."</span>
</div>

<style scoped>
.quote-card p { font-size: 1.35rem; line-height: 1.5; font-style: italic; margin-top: 1rem; }
.psst { display: flex; align-items: center; gap: 1.1rem; margin-top: 2.4rem; font-size: 1.5rem; color: var(--p-fg); }
.psst__icon { flex-shrink: 0; font-size: 2.5rem; color: var(--p-primary); }
.psst strong { color: var(--p-primary); }
</style>

<!--
1 min. Open on the incident. This is Google's own incident report for 2025-06-12. A policy change with unintended blank fields was inserted into the regional Spanner tables that Service Control uses. Replication to every region took seconds. The binary went into a crash loop, and external API requests saw increased 503 errors. Point at the quote: the new code path was added on 2025-05-29 and went through a region by region rollout, but the failing path was never exercised, because it needed a policy change to trigger it. The report also says the code had no error handling and no feature flag, and that with a flag the issue would have been caught in staging. Say plainly: we use only what the report says. Our point is the pattern, not blame. Source: https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW, read 2026-12-22.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-20 text-center">
  <h1 class="!text-[4.8rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Infrastructure changes look fine until the one path nobody exercised runs</h1>
</div>

<!--
0.5 min. Let this sit. A diff looked fine and a staged rollout looked fine. The path that broke was the one no test and no rollout step ran. Your Pulumi programs have such paths too: a timeout nobody checked, a log group nobody gave a retention.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-20 text-center">
  <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Most teams find that path after the merge</h1>
</div>

<!--
0.5 min. Second beat. Ask the room how many find out from a failed pulumi up on main, or from a user. Keep it short. The rest of the session is about moving that discovery before the merge.
-->

---

# Without tests, the first real run of a change is production

<div class="zoom-content">

<div class="plan">
  <div class="gpu-card plan__step" v-click="1">
    <span class="plan__num">1</span>
    <ph-git-pull-request class="plan__icon" />
    <p>A change is reviewed as a diff</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="2" />
  <div class="gpu-card plan__step" v-click="2">
    <span class="plan__num">2</span>
    <ph-eye class="plan__icon" />
    <p>A preview shows the planned changes</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="3" />
  <div class="gpu-card plan__step" v-click="3">
    <span class="plan__num">3</span>
    <ph-check-circle class="plan__icon" />
    <p>Reviewers approve and merge</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="4" />
  <div class="gpu-card gpu-card--primary plan__step" v-click="4">
    <span class="plan__num">4</span>
    <ph-rocket-launch class="plan__icon" />
    <p>Production is the first real run</p>
  </div>
</div>

<aside class="info-card plan__foot" v-click="5">
  <ph-lightning class="plan__foot-icon" />
  <p>Nothing in this path calls the running infrastructure before production.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.plan { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.7rem; }
.plan__step { position: relative; display: flex; flex-direction: column; gap: 0.9rem; padding-top: 1.9rem; }
.plan__step p { margin: 0 !important; font-size: 1.2rem; line-height: 1.35; }
.plan__num { position: absolute; top: 0.8rem; right: 1rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-fg-subtle); }
.plan__icon { font-size: 2.3rem; height: 2.8rem; color: var(--p-primary); }
.plan__arrow { align-self: center; font-size: 1.5rem; color: var(--p-accent); }
.plan__foot { display: flex; align-items: center; gap: 0.8rem; margin-top: 1.6rem; }
.plan__foot-icon { font-size: 1.5rem; color: var(--p-primary); flex-shrink: 0; }
</style>

<!--
0.75 min. Walk the path most teams have today: diff, preview, approval, merge, deploy. Every step reads the change. None of them runs the deployed thing. Google's rollout shows the same shape at a larger scale: region by region, and still the path that failed never ran. Keep this slide on the shape of the path. We have no source for a cost number, so we give none.
-->

---

# A diff shows what will change; only a run shows what breaks

<div class="zoom-content">

<div class="grid grid-cols-2 gap-10 mt-6">
  <div class="gpu-card gpu-card--muted" v-click>
    <div class="gpu-caption gpu-caption--muted">A diff or a preview</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Shows which resources change</li>
      <li>Shows the values the program computes</li>
      <li>Does not call the deployed endpoint</li>
    </ul>
  </div>
  <div class="gpu-card gpu-card--primary" v-click>
    <div class="gpu-caption gpu-caption--accent">A run</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Deploys the change to an environment</li>
      <li>Calls the endpoint and checks the answer</li>
      <li>Fails before production, not in it</li>
    </ul>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.4; }
</style>

<!--
0.75 min. This is the why-it-is-hard slide. A preview is valuable and we will keep using it. But it describes a plan. The Pulumi testing guide separates tests that mock everything, tests that run inside the CLI against real provider values, and tests that deploy and call the result. We need all three kinds, because each sees something the others cannot. Source: https://www.pulumi.com/docs/iac/guides/testing/, read 2026-12-22.
-->

---

# Other teams are building the same safety net with other tools

<div class="zoom-content">

<div class="grid grid-cols-2 gap-10 mt-6">
  <div class="gpu-card gpu-card--muted" v-click>
    <div class="gpu-caption gpu-caption--muted">KubeCon NA 2026 end-user sessions</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>"When Infrastructure Breaks in Production: How EarnIn Brought Testing to the Full CNCF Stack"</li>
      <li>"Robust CI as a Safety Net: Moving Fast at Scale with AI-Generated GitOps" (Ford)</li>
    </ul>
  </div>
  <div class="gpu-card gpu-card--primary" v-click>
    <div class="gpu-caption gpu-caption--accent">Their tools</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Testkube, Flux, Tekton and Kustomize</li>
      <li>Not Pulumi</li>
      <li>Same goal: tests before production</li>
    </ul>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.25; }
</style>

<!--
0.75 min. This is context, no pitch. At KubeCon North America 2026 two end-user sessions were about exactly this: testing before infrastructure reaches production. Use the titles as written. EarnIn spoke on 2026-11-10, Ford on 2026-11-11. Their tools are Testkube, Flux, Tekton and Kustomize, not Pulumi, so do not claim them. Say that practitioners are asking for the same thing and we show one way with Pulumi. Sources: https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1246033 and https://kubecon-cloudnativecon-north-america-2026.sessionize.com/session/1247455.
-->

---

# Five questions decide whether you trust a change

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-4">
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-lightning class="step-icon" /><div class="gpu-caption gpu-caption--muted">Speed</div><p>Can I catch obvious mistakes in seconds, without cloud access?</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-gavel class="step-icon" /><div class="gpu-caption gpu-caption--muted">Rules</div><p>Can I enforce rules on the real values the provider returns?</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-cloud-check class="step-icon" /><div class="gpu-caption gpu-caption--muted">Proof</div><p>How do I prove the deployed thing works, and clean up after?</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-git-pull-request class="step-icon" /><div class="gpu-caption gpu-caption--muted">Every PR</div><p>How do I run all of this on every pull request, with no stored cloud keys?</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-eye class="step-icon" /><div class="gpu-caption gpu-caption--muted">Review</div><p>How do reviewers see the real result before merge, and what stops the cost from piling up?</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.step-card { display: flex; flex-direction: column; gap: 0.5rem; }
.step-card p { margin: 0 !important; font-size: 1.15rem; line-height: 1.4; }
.step-icon { font-size: 1.8rem; color: var(--p-primary); opacity: 0.85; }
</style>

<!--
1.5 min. These five questions are the spine. Read them slowly and say we will answer them in this order, then run all five in the demo. Question 1 is speed, 2 is rules on real values, 3 is proof the deployed thing works, 4 is CI without stored keys, 5 is review before merge and what keeps cost down. Ask for a show of hands on which hurts most. Take two answers and move on.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Can I catch obvious mistakes in seconds, without cloud access?</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.25 min. Question 1. Short pause, then go to the three kinds of test.
-->

---

# Three kinds of test trade speed for how much they can see

<div class="zoom-content">

<div class="modes">
  <div class="gpu-card gpu-card--primary mode" v-click>
    <div class="mode__head"><ph-lightning class="mode__icon" /><span class="mode__name">Unit tests</span></div>
    <p>Milliseconds, all calls mocked</p>
    <div class="mode__track"><i /><ph-clock /></div>
    <div class="mode__note">Validates resource inputs. No Pulumi CLI needed</div>
  </div>
  <div class="gpu-card gpu-card--accent mode" v-click>
    <div class="mode__head"><ph-gavel class="mode__icon" /><span class="mode__name">Property tests</span></div>
    <p>Seconds, real provisioning</p>
    <div class="mode__track"><i /><i /><ph-clock /></div>
    <div class="mode__note">Validates inputs and outputs. Node.js or Python</div>
  </div>
  <div class="gpu-card  mode" v-click>
    <div class="mode__head"><ph-cloud-check class="mode__icon" /><span class="mode__name">Integration tests</span></div>
    <p>Minutes, ephemeral infrastructure</p>
    <div class="mode__track"><i /><i /><i /><i /><ph-clock /></div>
    <div class="mode__note">Validates external endpoints. Any language</div>
  </div>
</div>

<div class="gates" v-click>
  <div class="gpu-caption gpu-caption--accent">Order of speed</div>
  <span class="gate"><ph-lightning />unit</span>
  <ph-caret-right class="gates__sep" />
  <span class="gate"><ph-gavel />property</span>
  <ph-caret-right class="gates__sep" />
  <span class="gate"><ph-cloud-check />integration</span>
  <span class="gates__text">Fast checks first, slow ones last</span>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.modes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; align-items: stretch; }
.mode { display: flex; flex-direction: column; gap: 0.9rem; padding-inline: 1.4rem; }
.mode p { margin: 0 !important; font-size: 1.2rem; line-height: 1.35; }
.mode__head { display: flex; align-items: center; gap: 0.7rem; }
.mode__icon { font-size: 2rem; color: var(--p-primary); }
.mode__name { font-size: 1.3rem; font-weight: 600; }
.mode__track { display: flex; align-items: center; gap: 0.45rem; height: 1.8rem; color: var(--p-primary); font-size: 1.35rem; }
.mode__track i { width: 0.6rem; height: 0.6rem; border-radius: 999px; background: var(--p-accent); opacity: 0.55; }
.mode__note { margin-top: auto; font-size: 0.95rem; color: var(--p-fg-muted); border-top: 1px dashed var(--p-border); padding-top: 0.7rem; }
.gates { display: flex; align-items: center; gap: 0.9rem; margin-top: 1.6rem; }
.gates .gpu-caption { margin-right: 0.4rem; }
.gate { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.95rem; border-radius: 999px; background: var(--p-bg-elevated); border: 1px solid var(--p-border); font-size: 1.1rem; color: var(--p-fg); }
.gate svg { color: var(--p-primary); font-size: 1.2rem; }
.gates__sep { color: var(--p-fg-subtle); font-size: 1.1rem; }
.gates__text { font-size: 1.05rem; color: var(--p-fg-muted); margin-left: 0.6rem; }
</style>

<!--
0.75 min. This is the table from the Pulumi testing guide, as cards. Unit tests mock every external call and run in memory: milliseconds, same language as the program, they check resource inputs. Property tests run inside the CLI before and after provisioning: seconds, they see inputs and outputs. Integration tests deploy ephemeral infrastructure and call external endpoints: minutes, any language. Do not rank them as good and bad. Many teams combine all three, which is what the docs suggest. Source: https://www.pulumi.com/docs/iac/guides/testing/, read 2026-12-22.
-->

---

# Unit tests mock every external call, so they run in memory

<div class="zoom-content">

<div class="plan">
  <div class="gpu-card gpu-card--primary plan__step" v-click="1">
    <span class="plan__num">1</span>
    <ph-puzzle-piece class="plan__icon" />
    <p><code>setMocks</code> answers for the Pulumi CLI</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="2" />
  <div class="gpu-card plan__step" v-click="2">
    <span class="plan__num">2</span>
    <ph-code class="plan__icon" />
    <p>Your program runs in the test process</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="3" />
  <div class="gpu-card plan__step" v-click="3">
    <span class="plan__num">3</span>
    <ph-magnifying-glass class="plan__icon" />
    <p>The test reads each resource's inputs</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="4" />
  <div class="gpu-card plan__step" v-click="4">
    <span class="plan__num">4</span>
    <ph-check-circle class="plan__icon" />
    <p>Assertions on runtime, timeout, memory</p>
  </div>
</div>

<aside class="info-card plan__foot" v-click="5">
  <ph-lightning class="plan__foot-icon" />
  <p>No cloud calls, no credentials. The tests run in the program's own language.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.plan { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.7rem; }
.plan__step { position: relative; display: flex; flex-direction: column; gap: 0.9rem; padding-top: 1.9rem; }
.plan__step p { margin: 0 !important; font-size: 1.2rem; line-height: 1.35; }
.plan__num { position: absolute; top: 0.8rem; right: 1rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-fg-subtle); }
.plan__icon { font-size: 2.3rem; height: 2.8rem; color: var(--p-primary); }
.plan__arrow { align-self: center; font-size: 1.5rem; color: var(--p-accent); }
.plan__foot { display: flex; align-items: center; gap: 0.8rem; margin-top: 1.6rem; }
.plan__foot-icon { font-size: 1.5rem; color: var(--p-primary); flex-shrink: 0; }
</style>

<!--
0.75 min. Explain setMocks: mocks stand in for the Pulumi CLI with handlers for newResource and call, so the program runs against fakes inside the same process. Then the test reads the resource inputs and asserts on them. In the demo the five tests check runtime nodejs22.x, timeout at most 10 seconds, memory at most 256 MB, log retention and the function URL. Sources: https://www.pulumi.com/docs/iac/guides/testing/unit/, read 2026-12-22. Note: the unit test guide says mocks answer newResource and call.
-->

---

# A unit test checks resource inputs and cannot call your endpoint

<div class="zoom-content">

<div class="grid grid-cols-2 gap-10 mt-6">
  <div class="gpu-card gpu-card--muted" v-click>
    <div class="gpu-caption gpu-caption--muted">What it can check</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Runtime, timeout and memory of the function</li>
      <li>That log retention is set</li>
      <li>That a function URL resource exists</li>
    </ul>
  </div>
  <div class="gpu-card gpu-card--primary" v-click>
    <div class="gpu-caption gpu-caption--accent">What it cannot check</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>An HTTP request to the function</li>
      <li>Real values returned by the provider</li>
      <li>That the deployed function answers</li>
    </ul>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.4; }
</style>

<!--
0.75 min. Be honest about the limit. The guide says it directly: because no cloud resources are created, you cannot make HTTP requests to endpoints, since no web server serves them. So the unit test catches the planted memory change in seconds, and leaves the rest to the next two levels. Source: https://www.pulumi.com/docs/iac/guides/testing/, read 2026-12-22.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Can I enforce rules on the real values the provider returns?</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.25 min. Question 2. Unit tests only see inputs. Now we want real values.
-->

---

# Policies run around provisioning and see real values

<div class="zoom-content">

<div class="setup">
  <div class="gpu-card gpu-card--primary zone" v-click>
    <div class="zone__head"><ph-terminal-window class="zone__icon" /><div class="gpu-caption gpu-caption--accent">Pulumi CLI</div></div>
    <ul class="zone__list">
      <li><ph-folder-open /><span>Loads a policy pack with <code>--policy-pack</code></span></li>
      <li><ph-eye /><span>Evaluates rules during preview and update</span></li>
      <li><ph-magnifying-glass /><span>Reads inputs and outputs of every resource</span></li>
      <li><ph-prohibit /><span>A mandatory rule blocks the update</span></li>
    </ul>
  </div>
  <div class="setup__link" v-click><ph-arrows-left-right /></div>
  <div class="gpu-card gpu-card--muted zone zone--cloud" v-click>
    <div class="zone__head"><ph-gavel class="zone__icon" /><div class="gpu-caption">Pulumi Policies</div></div>
    <ul class="zone__list">
      <li><ph-scroll /><span>The pack has two rules in the demo</span></li>
      <li><ph-check-circle /><span>Log groups must set retention</span></li>
      <li><ph-check-circle /><span>Lambda runtime must be on an allowlist</span></li>
    </ul>
  </div>
</div>

<aside class="info-card" v-click>
  <div class="info-card__label">The idea</div>
  <p>Each policy becomes a property, an invariant, that a test asserts.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.setup { display: grid; grid-template-columns: 1.3fr auto 1.3fr; align-items: stretch; gap: 1.25rem; }
.zone__head { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.1rem; }
.zone__icon { font-size: 1.6rem; color: var(--p-primary); }
.zone--cloud .zone__icon { color: var(--p-fg-muted); }
.zone__list { list-style: none; padding: 0; margin: 0; }
.zone__list li { display: flex; align-items: center; gap: 0.8rem; margin: 0 0 0.85rem; }
.zone__list li:last-child { margin-bottom: 0; }
.zone__list li svg { flex-shrink: 0; font-size: 1.5rem; color: var(--p-primary); }
.setup__link { display: flex; align-items: center; font-size: 2.2rem; color: var(--p-accent); }
.zone--cloud { display: flex; flex-direction: column; }
</style>

<!--
0.75 min. Property tests use Pulumi Policies. Each policy becomes an invariant. They run inside the Pulumi CLI before and after provisioning, and unlike a unit test they can see real values from the provider instead of mocks. Languages: Node.js or Python. Enforcement levels include advisory, mandatory, remediate and disabled; a mandatory policy blocks the update. In the demo the two rules are log-groups-set-retention and lambda-runtime-allowlist. Sources: https://www.pulumi.com/docs/iac/guides/testing/ and https://www.pulumi.com/docs/discovery-governance/guides/write-a-policy-pack/, read 2026-12-22.
-->

---

# Two questions answered, three to go

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-4">
  <div class="gpu-card gpu-card--primary step-card"><ph-lightning class="step-icon" /><div class="gpu-caption gpu-caption--accent">Speed</div><p>Unit tests with mocks</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-gavel class="step-icon" /><div class="gpu-caption gpu-caption--accent">Rules</div><p>Policy packs as property tests</p></div>
  <div class="gpu-card gpu-card--muted step-card"><ph-cloud-check class="step-icon step-icon--muted" /><div class="gpu-caption gpu-caption--muted">Proof</div><p>How do I prove the deployed thing works, and clean up after?</p></div>
  <div class="gpu-card gpu-card--muted step-card"><ph-git-pull-request class="step-icon step-icon--muted" /><div class="gpu-caption gpu-caption--muted">Every PR</div><p>How do I run all of this on every pull request, with no stored cloud keys?</p></div>
  <div class="gpu-card gpu-card--muted step-card"><ph-eye class="step-icon step-icon--muted" /><div class="gpu-caption gpu-caption--muted">Review</div><p>How do reviewers see the real result before merge?</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.step-card { display: flex; flex-direction: column; gap: 0.5rem; }
.step-card p { margin: 0 !important; font-size: 1.15rem; line-height: 1.4; }
.step-icon { font-size: 1.8rem; color: var(--p-primary); opacity: 0.85; }
.step-icon--muted { color: var(--p-fg-muted); opacity: 0.6; }
</style>

<!--
0.5 min. Quick recap. Two answered: unit tests for speed, policy packs for rules on real values. Three open: proof the deployed thing works, CI without keys, and review before merge.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[4.6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">How do I prove the deployed thing works, and clean up after?</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.25 min. Question 3. Now we deploy for real, for a test, and clean up.
-->

---

# An integration test deploys, checks the URL, then destroys the stack

<div class="zoom-content">

<div class="plan">
  <div class="gpu-card plan__step" v-click="1">
    <span class="plan__num">1</span>
    <ph-stack class="plan__icon" />
    <p>Create a stack named <code>it-</code> plus a random suffix</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="2" />
  <div class="gpu-card gpu-card--primary plan__step" v-click="2">
    <span class="plan__num">2</span>
    <ph-rocket-launch class="plan__icon" />
    <p>Run <code>up</code> with the Automation API</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="3" />
  <div class="gpu-card plan__step" v-click="3">
    <span class="plan__num">3</span>
    <ph-globe class="plan__icon" />
    <p>Call the function URL, assert 200 and the JSON</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="4" />
  <div class="gpu-card gpu-card--primary plan__step" v-click="4">
    <span class="plan__num">4</span>
    <ph-trash class="plan__icon" />
    <p>Destroy and remove the stack, even on failure</p>
  </div>
</div>

<aside class="info-card plan__foot" v-click="5">
  <ph-lightning class="plan__foot-icon" />
  <p>It takes minutes. The destroy step runs in an after hook, so a failed assertion still cleans up.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.plan { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.7rem; }
.plan__step { position: relative; display: flex; flex-direction: column; gap: 0.9rem; padding-top: 1.9rem; }
.plan__step p { margin: 0 !important; font-size: 1.2rem; line-height: 1.35; }
.plan__num { position: absolute; top: 0.8rem; right: 1rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-fg-subtle); }
.plan__icon { font-size: 2.3rem; height: 2.8rem; color: var(--p-primary); }
.plan__arrow { align-self: center; font-size: 1.5rem; color: var(--p-accent); }
.plan__foot { display: flex; align-items: center; gap: 0.8rem; margin-top: 1.6rem; }
.plan__foot-icon { font-size: 1.5rem; color: var(--p-primary); flex-shrink: 0; }
</style>

<!--
1 min. Integration tests are black-box: they deploy to an ephemeral environment and test from the outside. The Automation API workflow from the docs: create a stack, set config, deploy with up(), validate, run runtime checks against the stack outputs, then destroy(). Our test names the stack it-<random>, sets aws:region, deploys, calls the function URL, asserts a 200 response and the body, and destroys in an after hook that runs even when assertions fail. RISK to say out loud: it takes minutes, so in the demo it runs in the background during the policy segment, and a recording is the fallback. Sources: https://www.pulumi.com/docs/iac/guides/testing/integration/ and https://www.pulumi.com/docs/iac/guides/testing/integration/automation-api/, read 2026-12-22.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[4.2rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">How do I run all of this on every pull request, with no stored cloud keys?</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.25 min. Question 4. The tests are only useful if they run every time.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-20 text-center">
  <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">CI should hold no cloud keys at all</h1>
</div>

<!--
0.5 min. A long-lived key in a CI secret store is a standing target. The Pulumi GitHub Actions guide describes a path with no PULUMI_ACCESS_TOKEN secret and no stored cloud provider keys. That is the next slide. Source: https://www.pulumi.com/docs/iac/guides/continuous-delivery/github-actions/, read 2026-12-22.
-->

---

# A short-lived credential is minted for each run through OIDC

<div class="zoom-content">

<div class="chain">
  <div class="gpu-card chain__node" v-click="1">
    <ph-git-pull-request class="chain__icon" />
    <div class="gpu-caption">GitHub job</div>
    <span>Runs with <code>id-token: write</code></span>
  </div>
  <ph-arrow-right class="chain__arrow" v-click="2" />
  <div class="gpu-card gpu-card--primary chain__node" v-click="2">
    <ph-key class="chain__icon" />
    <div class="gpu-caption gpu-caption--accent">pulumi/auth-actions</div>
    <span>Swaps the GitHub OIDC token for a short-lived Pulumi Cloud token</span>
  </div>
  <ph-arrow-right class="chain__arrow" v-click="3" />
  <div class="gpu-card gpu-card--primary chain__node" v-click="3">
    <ph-vault class="chain__icon" />
    <div class="gpu-caption gpu-caption--accent">pulumi/esc-action</div>
    <span>Opens the Pulumi ESC environment and injects credentials</span>
  </div>
  <ph-arrow-right class="chain__arrow" v-click="4" />
  <div class="gpu-card chain__node" v-click="4">
    <ph-cloud-check class="chain__icon" />
    <div class="gpu-caption">AWS</div>
    <span>STS returns temporary role credentials</span>
  </div>
</div>

<aside class="info-card chain__rule" v-click="5">
  <p>No stored token, no stored cloud keys.</p>
</aside>

<div class="facts" v-click="6">
  <div class="fact"><ph-clock /><p>Credentials expire on their own</p></div>
  <div class="fact"><ph-shield-check /><p>The role's trust policy decides who may assume it</p></div>
  <div class="fact"><ph-sliders-horizontal /><p>Credential setup lives in ESC, not in each workflow</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.chain { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.8rem; }
.chain__node { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.5rem; padding-block: 1.2rem; }
.chain__node span { font-size: 1.05rem; color: var(--p-fg); line-height: 1.3; }
.chain__icon { font-size: 2.6rem; color: var(--p-primary); }
.chain__arrow { align-self: center; font-size: 1.6rem; color: var(--p-accent); }
.chain__rule { margin-top: 1.2rem; }
.chain__rule p { font-size: 1.3rem; font-weight: 600; }
.facts { display: flex; justify-content: space-between; gap: 1rem; margin-top: 1.4rem; }
.fact { display: flex; align-items: flex-start; gap: 0.7rem; }
.fact svg { flex-shrink: 0; font-size: 1.6rem; color: var(--p-primary); margin-top: 0.1rem; }
.fact p { margin: 0 !important; font-size: 1.05rem; line-height: 1.35; }
</style>

<!--
0.75 min. Trace the chain. The job needs the id-token: write permission, plus pull-requests: write if it comments on pull requests. pulumi/auth-actions exchanges the GitHub OIDC token for a short-lived Pulumi Cloud access token. pulumi/esc-action opens the Pulumi ESC environment and injects its environment variables. In the ESC environment, fn::open::aws-login has Pulumi ESC issue an OIDC token and call AWS STS AssumeRoleWithWebIdentity, so the environment returns temporary role credentials. No access key is created or stored. The role's trust policy, especially the sub condition, decides which environments can assume it. Sources: https://www.pulumi.com/docs/iac/guides/continuous-delivery/github-actions/ and https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/, read 2026-12-22.
-->

---

# Four questions answered, one to go

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-4">
  <div class="gpu-card gpu-card--primary step-card"><ph-lightning class="step-icon" /><div class="gpu-caption gpu-caption--accent">Speed</div><p>Unit tests with mocks</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-gavel class="step-icon" /><div class="gpu-caption gpu-caption--accent">Rules</div><p>Policy packs as property tests</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-cloud-check class="step-icon" /><div class="gpu-caption gpu-caption--accent">Proof</div><p>Automation API integration test</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-git-pull-request class="step-icon" /><div class="gpu-caption gpu-caption--accent">Every PR</div><p>GitHub Actions, OIDC and Pulumi ESC</p></div>
  <div class="gpu-card gpu-card--muted step-card"><ph-eye class="step-icon step-icon--muted" /><div class="gpu-caption gpu-caption--muted">Review</div><p>How do reviewers see the real result before merge, and what stops the cost from piling up?</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.step-card { display: flex; flex-direction: column; gap: 0.5rem; }
.step-card p { margin: 0 !important; font-size: 1.15rem; line-height: 1.4; }
.step-icon { font-size: 1.8rem; color: var(--p-primary); opacity: 0.85; }
.step-icon--muted { color: var(--p-fg-muted); opacity: 0.6; }
</style>

<!--
0.5 min. Four answered. The last one is what reviewers actually see.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[4.2rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">How do reviewers see the real result before merge, without the cost piling up?</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.25 min. Question 5. A preview comment is text. A reviewer would rather open the real thing.
-->

---

# A review stack lives exactly as long as its pull request

<div class="zoom-content">

<div class="plan">
  <div class="gpu-card plan__step" v-click="1">
    <span class="plan__num">1</span>
    <ph-git-pull-request class="plan__icon" />
    <p>A pull request opens</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="2" />
  <div class="gpu-card gpu-card--primary plan__step" v-click="2">
    <span class="plan__num">2</span>
    <ph-stack class="plan__icon" />
    <p>Pulumi Deployments creates a stack from the <code>pr</code> template</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="3" />
  <div class="gpu-card plan__step" v-click="3">
    <span class="plan__num">3</span>
    <ph-arrows-clockwise class="plan__icon" />
    <p>Each new commit updates it, outputs land as a comment</p>
  </div>
  <ph-arrow-right class="plan__arrow" v-click="4" />
  <div class="gpu-card gpu-card--primary plan__step" v-click="4">
    <span class="plan__num">4</span>
    <ph-trash class="plan__icon" />
    <p>Merge or close destroys it</p>
  </div>
</div>

<aside class="info-card plan__foot" v-click="5">
  <ph-lightning class="plan__foot-icon" />
  <p>It needs Deployment Settings with <code>pullRequestTemplate</code> set on the template stack.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.plan { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.7rem; }
.plan__step { position: relative; display: flex; flex-direction: column; gap: 0.9rem; padding-top: 1.9rem; }
.plan__step p { margin: 0 !important; font-size: 1.2rem; line-height: 1.35; }
.plan__num { position: absolute; top: 0.8rem; right: 1rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-fg-subtle); }
.plan__icon { font-size: 2.3rem; height: 2.8rem; color: var(--p-primary); }
.plan__arrow { align-self: center; font-size: 1.5rem; color: var(--p-accent); }
.plan__foot { display: flex; align-items: center; gap: 0.8rem; margin-top: 1.6rem; }
.plan__foot-icon { font-size: 1.5rem; color: var(--p-primary); flex-shrink: 0; }
</style>

<!--
0.75 min. Review stacks are ephemeral cloud environments powered by Pulumi Deployments. They are created when a pull request opens, updated on each commit, and destroyed when the pull request merges or closes. The comment carries the stack outputs, so the reviewer gets a URL. RISK: this is the least rehearsed part. It needs Deployment Settings on the stack, a stack with pullRequestTemplate set for the target branch, and a native version control integration; it is not available with Custom VCS. In the demo we configure Deployment Settings with pulumiservice.DeploymentSettings. If it fails live, show the pulumi/actions preview comment and a recorded run. Source: https://www.pulumi.com/docs/deployments/concepts/review-stacks/, read 2026-12-22.
-->

---

# A smaller pr config keeps review stacks cheap

<div class="zoom-content">

<div class="grid grid-cols-2 gap-10 mt-6">
  <div class="gpu-card gpu-card--muted" v-click>
    <div class="gpu-caption gpu-caption--muted">Production stack</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Config in <code>Pulumi.production.yaml</code></li>
      <li>Memory at the default of 256 MB</li>
      <li>Deployed on push to the main branch</li>
    </ul>
  </div>
  <div class="gpu-card gpu-card--primary" v-click>
    <div class="gpu-caption gpu-caption--accent">The pr stack</div>
    <ul class="!mt-4 !text-[1.2rem] !leading-relaxed space-y-2">
      <li>Config in <code>Pulumi.pr.yaml</code>, copied into every review stack</li>
      <li>Memory set to 128 MB in the demo</li>
      <li>Never updated itself, only a template</li>
    </ul>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.4; }
</style>

<!--
1 min. The pr stack's config file is copied into every review stack, and a pull request can change it. The docs use the same idea with bigger numbers: 32 service containers in production, 2 in the review stack, and a smaller instance type. You can also point review stacks at shared development resources instead of one database each. In our demo the only change is memorySize 128 against the default 256, so the review stack visibly differs. Cost note: the README estimates under 1 USD per participant, an estimate, not a measurement; say so if asked. Source: https://www.pulumi.com/docs/deployments/concepts/review-stacks/, read 2026-12-22.
-->

---

# Each level has a limit you should plan around

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-4">
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-lightning class="step-icon" /><div class="gpu-caption gpu-caption--muted">Unit</div><p>Cannot call your endpoint</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-gavel class="step-icon" /><div class="gpu-caption gpu-caption--muted">Property</div><p>Needs the CLI and real provisioning</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-cloud-check class="step-icon" /><div class="gpu-caption gpu-caption--muted">Integration</div><p>Takes minutes per run</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-git-pull-request class="step-icon" /><div class="gpu-caption gpu-caption--muted">Review stacks</div><p>Native VCS only, not Custom VCS</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-buildings class="step-icon" /><div class="gpu-caption gpu-caption--muted">Free org</div><p>Pulumi Deployments minutes are capped, so check your org</p></div>
  <div class="gpu-card gpu-card--muted step-card" v-click><ph-globe class="step-icon" /><div class="gpu-caption gpu-caption--muted">Demo URL</div><p>The function URL is public, auth type NONE</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.step-card { display: flex; flex-direction: column; gap: 0.5rem; }
.step-card p { margin: 0 !important; font-size: 1.15rem; line-height: 1.4; }
.step-icon { font-size: 1.8rem; color: var(--p-primary); opacity: 0.85; }
</style>

<!--
1 min. Where this breaks today. Unit tests cannot call an endpoint. Property tests need the CLI and provision real infrastructure. Integration tests take minutes. Review stacks need native version control integrations and a pr template stack. RISK: the Free edition includes up to 500 workflow minutes, shared by Pulumi Deployments and other features, so the presenter's organization hosts the live run. The function URL uses authorization type NONE, so it is public; it returns nothing sensitive and the teardown happens the same day. If a call returns 403, check both permissions exist: lambda:InvokeFunctionUrl and lambda:InvokeFunction with invokedViaFunctionUrl. Say these limits plainly. Sources: the review stacks and testing pages, read 2026-12-22.
-->

---

# Three test levels and one review stack live in one repository

<div class="zoom-content">

<div class="setup">
  <div class="gpu-card gpu-card--primary zone" v-click>
    <div class="zone__head"><ph-folder-open class="zone__icon" /><div class="gpu-caption gpu-caption--accent">One repository</div></div>
    <ul class="zone__list">
      <li><ph-cube /><span><code>app</code>: the Lambda status function and its tests</span></li>
      <li><ph-gavel /><span><code>policy</code>: the policy pack</span></li>
      <li><ph-git-pull-request /><span><code>workflow</code>: tests, preview, comment</span></li>
      <li><ph-sliders-horizontal /><span><code>platform</code>: Deployment Settings</span></li>
    </ul>
  </div>
  <div class="setup__link" v-click><ph-arrows-left-right /></div>
  <div class="gpu-card gpu-card--muted zone zone--cloud" v-click>
    <div class="zone__head"><ph-cloud class="zone__icon" /><div class="gpu-caption">Pulumi Cloud and AWS</div></div>
    <ul class="zone__list">
      <li><ph-vault /><span>Pulumi ESC environment with OIDC login</span></li>
      <li><ph-stack /><span>Pulumi Deployments creates review stacks</span></li>
      <li><ph-cloud-check /><span>One Lambda function and URL per stack</span></li>
    </ul>
  </div>
</div>

<aside class="info-card" v-click>
  <div class="info-card__label">The loop</div>
  <p>Pull request in, three checks and a preview comment, a live review stack, gone on close.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.setup { display: grid; grid-template-columns: 1.3fr auto 1.3fr; align-items: stretch; gap: 1.25rem; }
.zone__head { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.1rem; }
.zone__icon { font-size: 1.6rem; color: var(--p-primary); }
.zone--cloud .zone__icon { color: var(--p-fg-muted); }
.zone__list { list-style: none; padding: 0; margin: 0; }
.zone__list li { display: flex; align-items: center; gap: 0.8rem; margin: 0 0 0.85rem; }
.zone__list li:last-child { margin-bottom: 0; }
.zone__list li svg { flex-shrink: 0; font-size: 1.5rem; color: var(--p-primary); }
.setup__link { display: flex; align-items: center; font-size: 2.2rem; color: var(--p-accent); }
.zone--cloud { display: flex; flex-direction: column; }
</style>

<!--
1.5 min. This is the picture of what we build. One repository holds the app with its unit and integration tests, the policy pack, the workflow, and a small platform program that sets Deployment Settings. Pulumi ESC provides short-lived AWS credentials. Pulumi Deployments creates and destroys the review stack. Each stack has one Lambda function behind a function URL. Walk the loop once: a pull request opens, the workflow runs the unit tests and a preview with the policy pack and comments the result, a review stack appears with its own URL, closing the pull request destroys it. No code on this slide on purpose; the code is on screen in the editor during the demo. Pinned versions are in the README: Pulumi CLI 3.282.0, @pulumi/pulumi 3.282.0, @pulumi/aws 7.58.0.
-->

---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Demo: Testing and deploying IaC.</h1>
  </div>
</div>

<style scoped>
.sec { position: absolute; inset: 0; overflow: hidden; }
.sec__lines { position: absolute; width: 30rem; height: auto; opacity: 0.55; pointer-events: none; }
.sec__lines--tr { top: 0; right: 0; }
.sec__lines--bl { bottom: 0; left: 0; }
.sec__inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 5rem; }
.sec__inner h1 { text-wrap: balance; }
</style>

<!--
0.5 min. Divider. From here on we run the thing. Everyone follows in their own repository. The code is on screen in the editor, and the slides are the map.
-->

---

# Nine steps build a safety net around one Lambda function

<div class="zoom-content">

<div class="steps">
  <div class="gpu-card step" v-click><ph-rocket-launch class="step__icon" /><p>A status function answers on a public URL</p></div>
  <div class="gpu-card step" v-click><ph-key class="step__icon" /><p>Short-lived AWS credentials replace access keys</p></div>
  <div class="gpu-card gpu-card--primary step" v-click><ph-lightning class="step__icon" /><p>A planted memory change fails in seconds</p></div>
  <div class="gpu-card step" v-click><ph-gavel class="step__icon" /><p>A policy stops a log group with no retention</p></div>
  <div class="gpu-card step" v-click><ph-cloud-check class="step__icon" /><p>An integration test deploys and always cleans up</p></div>
  <div class="gpu-card gpu-card--primary step" v-click><ph-git-pull-request class="step__icon" /><p>The pull request runs checks and posts a preview</p></div>
  <div class="gpu-card step" v-click><ph-sliders-horizontal class="step__icon" /><p>Deployment Settings turn <code>pr</code> into a template</p></div>
  <div class="gpu-card gpu-card--accent step" v-click><ph-eye class="step__icon" /><p>The pull request gets its own live URL</p></div>
  <div class="gpu-card step" v-click><ph-trash class="step__icon" /><p>Closing the pull request destroys the review stack</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.2; }
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; }
.step { display: flex; flex-direction: column; gap: 0.7rem; padding: 1.2rem 1.3rem; }
.step p { margin: 0 !important; font-size: 1.15rem; line-height: 1.35; }
.step__icon { font-size: 2rem; color: var(--p-primary); }
</style>

<!--
3 min. Set up the demo: one small Lambda function, a role, a log group with 7 days retention, and a function URL. Nine steps, each ends with something you can see. Everyone works in their own repository created by new-repo.sh, with the Pulumi GitHub App installed and PULUMI_ORG set. Reminder for the presenter: run the once-only setup before the session (pulumi login, aws sts get-caller-identity, new-repo.sh). Step order matters: the dev stack config imports the ESC environment, so step 2 comes before the first pulumi up on dev. Start the integration test in the background before the policy segment.
-->

---

# 1-2 · Short-lived AWS credentials let one <code>pulumi up</code> put the status function on a public URL

<div class="zoom-content">

<div class="checks__cmd big-code code-sm">

```bash
pulumi up
```

</div>

<div class="checks">
  <div class="gpu-card check" v-click><ph-key /><div><div class="gpu-caption gpu-caption--accent">1 · Credentials</div><p>The ESC environment uses <code>fn::open::aws-login</code>, no access key is stored</p></div></div>
  <div class="gpu-card check" v-click><ph-eye /><div><div class="gpu-caption gpu-caption--accent">2 · Preview</div><p><code>pulumi preview</code> works with no AWS keys in the shell</p></div></div>
  <div class="gpu-card check" v-click><ph-cube /><div><div class="gpu-caption gpu-caption--accent">3 · Resources</div><p>A Lambda function, its IAM role, a log group with <code>retentionInDays: 7</code> and a function URL</p></div></div>
  <div class="gpu-card check" v-click><ph-globe /><div><div class="gpu-caption gpu-caption--accent">4 · Answer</div><p><code>curl</code> returns <code>{"status":"ok","stage":"dev"}</code></p></div></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.25; }
.checks { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
.checks__cmd { margin-bottom: 1.1rem; }
.checks__cmd pre { margin: 0 !important; white-space: pre-wrap; }
.check { display: flex; align-items: center; gap: 0.9rem; padding: 1rem 1.2rem; }
.check > svg { flex-shrink: 0; font-size: 1.9rem; color: var(--p-primary); }
.check p { margin: 0.4rem 0 0 !important; font-size: 1.05rem; line-height: 1.35; }
</style>

<!--
12 min. Two steps on one slide. Folder: ~/status-demo/app, with npm install and pulumi stack init dev. Do step 2 first: run ./02-esc/create.sh <org>. It creates the IAM OIDC provider or adds your organization to the existing one, the role pulumi-workshop-esc, and the ESC environment <org>/workshop/aws-oidc with fn::open::aws-login. No access keys are created. Show the identity with: pulumi env run <org>/workshop/aws-oidc -- aws sts get-caller-identity. Use pulumi env run rather than env open, so credentials are not printed. Then in ~/status-demo/app run pulumi preview with no AWS keys in the shell. The dev config imports the ESC environment, which is why step 2 comes first. Then run pulumi up and curl the url output: curl "$(pulumi stack output url)". Point back at slide 24: CI uses the same mechanism. RISK: a 403 on the URL means a missing permission; check lambda:InvokeFunctionUrl and lambda:InvokeFunction with invokedViaFunctionUrl. The URL is public with auth type NONE, returns nothing sensitive, and teardown happens the same day. Source: https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/, read 2026-12-22. End state: pulumi up on dev outputs url, curl returns the JSON, and preview works with no AWS keys.
-->

---

# 3 · A planted memory change fails the unit test in seconds, with no credentials

<div class="zoom-content">

<div class="s1">
  <div class="s1__steps">
    <div class="s1__label"><ph-desktop />in ~/status-demo/app</div>
    <div class="big-code code-sm">

```bash
npm test
```

</div>
  </div>
  <v-clicks>
  <ul class="s1__facts">
    <li><ph-check-circle /><span>Five tests pass against mocks</span></li>
    <li><ph-lock-open /><span>No credentials are involved</span></li>
    <li><ph-clock /><span>The run takes under 5 seconds</span></li>
    <li><ph-warning /><span>The planted memory change makes one test fail</span></li>
  </ul>
  </v-clicks>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.s1 { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; align-items: center; }
.s1__steps { display: flex; flex-direction: column; gap: 0.5rem; }
.s1__steps pre { margin: 0 !important; white-space: pre-wrap; }
.s1__label { display: flex; align-items: center; gap: 0.45rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-primary); text-transform: uppercase; letter-spacing: 0.06em; }
.s1__facts { list-style: none; padding: 0; margin: 0; }
.s1__facts li { display: flex; align-items: center; gap: 0.8rem; font-size: 1.2rem; margin: 0 0 1rem; }
.s1__facts li svg { flex-shrink: 0; font-size: 1.5rem; color: var(--p-primary); }
</style>

<!--
7 min. Folder: ~/status-demo/app. Run npm test and show the five tests: runtime nodejs22.x, timeout at most 10 seconds, memory at most 256 MB, log retention, function URL. Then plant the regression with ./try-big-memory.sh. It sets the default memory to 3008, shows the failing test and restores app.ts. That command is in the notes, not on the slide, because the slide shows one command. Ask the room what the failure message says. End state: npm test passes in under 5 seconds with no credentials, the planted failure fails, and the code is back to the original.
-->

---

# 4 · One policy violation stops a log group that has no retention

<div class="zoom-content">

<div class="checks__cmd big-code code-sm">

```bash
pulumi preview --policy-pack ../policy
```

</div>

<div class="checks">
  <div class="gpu-card check" v-click><ph-check-circle /><div><div class="gpu-caption gpu-caption--accent">1 · Clean run</div><p>The preview passes while retention is set</p></div></div>
  <div class="gpu-card check" v-click><ph-wrench /><div><div class="gpu-caption gpu-caption--accent">2 · Planted change</div><p><code>try-no-retention.sh</code> removes <code>retentionInDays</code></p></div></div>
  <div class="gpu-card check" v-click><ph-prohibit /><div><div class="gpu-caption gpu-caption--accent">3 · Violation</div><p>One mandatory violation from <code>log-groups-set-retention</code></p></div></div>
  <div class="gpu-card check" v-click><ph-list-numbers /><div><div class="gpu-caption gpu-caption--accent">4 · Second rule</div><p><code>lambda-runtime-allowlist</code> accepts only <code>nodejs22.x</code></p></div></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.25; }
.checks { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
.checks__cmd { margin-bottom: 1.1rem; }
.checks__cmd pre { margin: 0 !important; white-space: pre-wrap; }
.check { display: flex; align-items: center; gap: 0.9rem; padding: 1rem 1.2rem; }
.check > svg { flex-shrink: 0; font-size: 1.9rem; color: var(--p-primary); }
.check p { margin: 0.4rem 0 0 !important; font-size: 1.05rem; line-height: 1.35; }
</style>

<!--
6 min. Folder: ~/status-demo/policy for npm install, then run the command from ~/status-demo/app. The first run passes. Then run: pulumi env run <org>/workshop/aws-oidc -- ../policy/try-no-retention.sh. It removes retentionInDays from the log group, runs the same preview and gets one mandatory violation. Say that this runs during the integration test wait: start the integration test in the background before this segment, since it takes minutes. Source: https://www.pulumi.com/docs/discovery-governance/guides/write-a-policy-pack/, read 2026-12-22. End state: preview passes with retention and fails with one violation without it.
-->

---

# 5 · The integration test deploys, calls the URL and always destroys its stack

<div class="zoom-content">

<div class="s1">
  <div class="s1__steps">
    <div class="s1__label"><ph-desktop />in ~/status-demo/app</div>
    <div class="big-code code-sm">

```bash
pulumi env run <org>/workshop/aws-oidc -- npm run test:integration
```

</div>
  </div>
  <v-clicks>
  <ul class="s1__facts">
    <li><ph-stack /><span>It creates a stack named <code>it-</code> plus a random suffix</span></li>
    <li><ph-globe /><span>It calls the URL and asserts a 200 and the JSON body</span></li>
    <li><ph-trash /><span>An after hook destroys and removes the stack, even on failure</span></li>
    <li><ph-clock /><span>It takes a few minutes</span></li>
  </ul>
  </v-clicks>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.s1 { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; align-items: center; }
.s1__steps { display: flex; flex-direction: column; gap: 0.5rem; }
.s1__steps pre { margin: 0 !important; white-space: pre-wrap; }
.s1__label { display: flex; align-items: center; gap: 0.45rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-primary); text-transform: uppercase; letter-spacing: 0.06em; }
.s1__facts { list-style: none; padding: 0; margin: 0; }
.s1__facts li { display: flex; align-items: center; gap: 0.8rem; font-size: 1.2rem; margin: 0 0 1rem; }
.s1__facts li svg { flex-shrink: 0; font-size: 1.5rem; color: var(--p-primary); }
</style>

<!--
7 min. Start this before the policy segment and let it run in the background; it takes a few minutes. RISK: integration test minutes. Keep a recording as the fallback and say so if it runs long. When it finishes, show that aws lambda list-functions --region us-east-1 has no status-it-* function. End state: the test passes and no status-it-* function remains. Source: https://www.pulumi.com/docs/iac/guides/testing/integration/automation-api/, read 2026-12-22.
-->

---

# 6 · The pull request shows green checks and a preview comment

<div class="zoom-content">

<div class="s5">
  <div class="s5__flow">
    <div class="s5__step" v-click="1"><ph-git-pull-request /><span>Push a small change and open a pull request</span></div>
    <ph-arrow-down class="s5__arrow" v-click="2" />
    <div class="s5__step" v-click="2"><ph-lightning /><span><code>test-and-preview</code> runs <code>npm test</code></span></div>
    <ph-arrow-down class="s5__arrow" v-click="3" />
    <div class="s5__step" v-click="3"><ph-eye /><span><code>pulumi/actions</code> previews with the policy pack and comments</span></div>
    <ph-arrow-down class="s5__arrow" v-click="4" />
    <div class="s5__step s5__step--stop" v-click="4"><ph-check-circle /><span>Label <code>integration</code> to run the second job</span></div>
  </div>
  <div class="s5__side">
    <aside class="info-card" v-click="5"><div class="info-card__label">Credentials</div><p><code>pulumi/auth-actions</code> and <code>pulumi/esc-action</code> supply them</p></aside>
    <aside class="info-card" v-click="6"><div class="info-card__label">Left out</div><p>No <code>PULUMI_ACCESS_TOKEN</code> secret, no cloud keys</p></aside>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.2; }
.s5 { display: grid; grid-template-columns: 1.1fr 1fr; gap: 2rem; align-items: center; margin-top: 1.2rem; }
.s5__cmd pre { margin: 0 !important; white-space: pre-wrap; }
.s5__flow { display: flex; flex-direction: column; align-items: stretch; }
.s5__step { display: flex; align-items: center; gap: 0.8rem; padding: 0.7rem 1rem; border: 1.5px solid var(--p-border); border-radius: 12px; background: var(--p-bg-elevated); font-size: 1.1rem; }
.s5__step svg { flex-shrink: 0; font-size: 1.45rem; color: var(--p-primary); }
.s5__step--stop { border-color: color-mix(in srgb, var(--p-primary) 60%, var(--p-border)); background: var(--p-bg); font-weight: 600; }
.s5__arrow { align-self: center; font-size: 1.1rem; color: var(--p-accent); margin: 0.2rem 0; }
.s5__side { display: flex; flex-direction: column; gap: 1rem; }
.s5__side .info-card { margin-top: 0; }
</style>

<!--
7 min. No new command here; the README gives none for this step. The workflow came into your repository with new-repo.sh. Push a small change on a branch and open a pull request. The test-and-preview job runs npm test, then pulumi/actions with command preview, the policy pack and comment-on-pr true. Label the pull request integration to run the second job, which runs the integration test. Credentials come from pulumi/auth-actions (OIDC to Pulumi Cloud, no PULUMI_ACCESS_TOKEN secret) and pulumi/esc-action. If something fails live, show the preview comment from an earlier run. End state: green checks and a preview comment on the pull request.
-->

---

# 7 · Deployment Settings turn the <code>pr</code> stack into the review stack template

<div class="zoom-content">

<div class="s1">
  <div class="s1__steps">
    <div class="s1__label"><ph-desktop />in ~/status-demo/platform</div>
    <div class="big-code code-sm">

```bash
pulumi up
```

</div>
  </div>
  <v-clicks>
  <ul class="s1__facts">
    <li><ph-stack /><span>Stacks <code>production</code> and <code>pr</code> exist first</span></li>
    <li><ph-rocket-launch /><span><code>production</code> gets <code>deployCommits</code> and <code>previewPullRequests</code></span></li>
    <li><ph-file-code /><span><code>pr</code> gets <code>pullRequestTemplate</code> only</span></li>
    <li><ph-sliders-horizontal /><span><code>Pulumi.pr.yaml</code> sets memory to 128 MB</span></li>
  </ul>
  </v-clicks>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.s1 { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; align-items: center; }
.s1__steps { display: flex; flex-direction: column; gap: 0.5rem; }
.s1__steps pre { margin: 0 !important; white-space: pre-wrap; }
.s1__label { display: flex; align-items: center; gap: 0.45rem; font-family: var(--slidev-font-mono); font-size: 0.95rem; font-weight: 700; color: var(--p-primary); text-transform: uppercase; letter-spacing: 0.06em; }
.s1__facts { list-style: none; padding: 0; margin: 0; }
.s1__facts li { display: flex; align-items: center; gap: 0.8rem; font-size: 1.2rem; margin: 0 0 1rem; }
.s1__facts li svg { flex-shrink: 0; font-size: 1.5rem; color: var(--p-primary); }
</style>

<!--
6 min. First, in ~/status-demo/app, run: pulumi stack init production, pulumi stack init pr, and pulumi up --stack production. Then in ~/status-demo/platform run npm install, pulumi stack init platform, pulumi config set repository <github-owner>/status-demo, and pulumi up. That sets Deployment Settings for production (deployCommits and previewPullRequests on) and for pr (pullRequestTemplate on, the others off). RISK: review stacks need DeploymentSettings plus a pullRequestTemplate stack on the target branch, a native version control integration, and an organization with enough workflow minutes. Use the presenter's organization. Source: https://www.pulumi.com/docs/deployments/concepts/review-stacks/ and the pulumiservice.DeploymentSettings registry page, read 2026-12-22.
-->

---

# 8 · The pull request gets its own live URL while production keeps the old response

<div class="zoom-content">

<div class="s5__cmd big-code code-sm">

```bash
./06-review-stack/open-pr.sh
```

</div>

<div class="s5">
  <div class="s5__flow">
    <div class="s5__step" v-click="1"><ph-git-pull-request /><span>A pull request opens against the repository</span></div>
    <ph-arrow-down class="s5__arrow" v-click="2" />
    <div class="s5__step" v-click="2"><ph-stack /><span>Pulumi Deployments creates the review stack</span></div>
    <ph-arrow-down class="s5__arrow" v-click="3" />
    <div class="s5__step" v-click="3"><ph-paper-plane-tilt /><span>The outputs arrive as a pull request comment</span></div>
    <ph-arrow-down class="s5__arrow" v-click="4" />
    <div class="s5__step s5__step--stop" v-click="4"><ph-globe /><span>The review URL returns the new response</span></div>
  </div>
  <div class="s5__side">
    <aside class="info-card" v-click="5"><div class="info-card__label">Production</div><p>Still returns the old response</p></aside>
    <aside class="info-card" v-click="6"><div class="info-card__label">Separate stack</div><p>Its own function and its own URL</p></aside>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.2; }
.s5 { display: grid; grid-template-columns: 1.1fr 1fr; gap: 2rem; align-items: center; margin-top: 1.2rem; }
.s5__cmd pre { margin: 0 !important; white-space: pre-wrap; }
.s5__flow { display: flex; flex-direction: column; align-items: stretch; }
.s5__step { display: flex; align-items: center; gap: 0.8rem; padding: 0.7rem 1rem; border: 1.5px solid var(--p-border); border-radius: 12px; background: var(--p-bg-elevated); font-size: 1.1rem; }
.s5__step svg { flex-shrink: 0; font-size: 1.45rem; color: var(--p-primary); }
.s5__step--stop { border-color: color-mix(in srgb, var(--p-primary) 60%, var(--p-border)); background: var(--p-bg); font-weight: 600; }
.s5__arrow { align-self: center; font-size: 1.1rem; color: var(--p-accent); margin: 0.2rem 0; }
.s5__side { display: flex; flex-direction: column; gap: 1rem; }
.s5__side .info-card { margin-top: 0; }
</style>

<!--
6 min. Set the variables first: export REPO_DIR=~/status-demo REPO=<github-owner>/status-demo PULUMI_ORG=<org>. Run ./06-review-stack/open-pr.sh and wait for the Pulumi Deployments update on the pull request, which comments the stack outputs. Then run ./06-review-stack/compare.sh to show that the review URL returns the new response and production still returns the old one. RISK: this is the part nobody has run end to end on AWS with an ESC environment. If it fails live, show the pulumi/actions preview comment from step 6 and a recorded run of steps 8 and 9. The Free edition includes up to 500 workflow minutes for Pulumi Deployments; use the presenter's organization. End state: a review stack exists and its outputs are in the comment.
-->

---

# 9 · Closing the pull request destroys the review stack

<div class="zoom-content">

<div class="checks__cmd big-code code-sm">

```bash
./06-review-stack/close-pr.sh
```

</div>

<div class="checks">
  <div class="gpu-card check" v-click><ph-git-pull-request /><div><div class="gpu-caption gpu-caption--accent">1 · Closed</div><p>The pull request closes without a merge</p></div></div>
  <div class="gpu-card check" v-click><ph-trash /><div><div class="gpu-caption gpu-caption--accent">2 · Destroyed</div><p>After a minute or two the review stack is gone</p></div></div>
  <div class="gpu-card check" v-click><ph-list-numbers /><div><div class="gpu-caption gpu-caption--accent">3 · Left over</div><p>Only <code>status-production</code> remains among the <code>status-*</code> functions</p></div></div>
  <div class="gpu-card check" v-click><ph-rocket-launch /><div><div class="gpu-caption gpu-caption--accent">4 · Merge</div><p>A second merged pull request updates production through push-to-deploy</p></div></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.25; }
.checks { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
.checks__cmd { margin-bottom: 1.1rem; }
.checks__cmd pre { margin: 0 !important; white-space: pre-wrap; }
.check { display: flex; align-items: center; gap: 0.9rem; padding: 1rem 1.2rem; }
.check > svg { flex-shrink: 0; font-size: 1.9rem; color: var(--p-primary); }
.check p { margin: 0.4rem 0 0 !important; font-size: 1.05rem; line-height: 1.35; }
</style>

<!--
5.5 min. Run ./06-review-stack/close-pr.sh, which closes the pull request without merging it. After a minute or two run ./06-review-stack/check-gone.sh: no review stack, and only status-production among the status-* functions. Then merge a second pull request with ./06-review-stack/merge-next.sh <pull-request-number> and watch production update through push-to-deploy. Mention teardown at the end: ./07-teardown/teardown.sh <org> ~/status-demo, then check.sh. The README estimates under 1 USD per participant, an estimate and not a measurement. End state: the review stack is destroyed and the merge updates production.
-->

---

# All five questions have an answer you just ran

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-4">
  <div class="gpu-card gpu-card--primary step-card"><ph-lightning class="step-icon" /><div class="gpu-caption gpu-caption--accent">Speed</div><p><code>npm test</code> failed in seconds with no credentials</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-gavel class="step-icon" /><div class="gpu-caption gpu-caption--accent">Rules</div><p>A policy blocked a log group with no retention</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-cloud-check class="step-icon" /><div class="gpu-caption gpu-caption--accent">Proof</div><p>The integration test deployed, called the URL and destroyed</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-git-pull-request class="step-icon" /><div class="gpu-caption gpu-caption--accent">Every PR</div><p>A workflow ran it all with short-lived credentials</p></div>
  <div class="gpu-card gpu-card--primary step-card"><ph-eye class="step-icon" /><div class="gpu-caption gpu-caption--accent">Review</div><p>The pull request got a live URL and lost it on close</p></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.step-card { display: flex; flex-direction: column; gap: 0.5rem; }
.step-card p { margin: 0 !important; font-size: 1.15rem; line-height: 1.4; }
.step-icon { font-size: 1.8rem; color: var(--p-primary); opacity: 0.85; }
.step-icon--muted { color: var(--p-fg-muted); opacity: 0.6; }
</style>

<!--
1 min. Bring the five questions back, all answered, each with what the room just watched. Speed: the unit test. Rules: the policy pack. Proof: the integration test. Every pull request: GitHub Actions with OIDC and Pulumi ESC. Review: the review stack and its teardown. Then go to Resources and questions. Mention the repo QR code on the next slide.
-->

---

# Resources

<div class="zoom-content">

<div class="grid grid-cols-4 gap-5 mt-4">
  <div class="res-card">
    <QRCode data="https://github.com/pulumi/workshops/tree/main/testing-and-deploying-iac-with-pulumi" dark="#000000" />
    <div class="res-card__title">Workshop repo</div>
    <div class="res-card__body">pulumi/workshops → testing-and-deploying-iac-with-pulumi</div>
  </div>
  <div class="res-card">
    <QRCode data="https://www.pulumi.com/docs/iac/guides/testing/" dark="#000000" />
    <div class="res-card__title">Testing Pulumi programs</div>
    <div class="res-card__body">pulumi.com/docs/iac/guides/testing</div>
  </div>
  <div class="res-card">
    <QRCode data="https://www.pulumi.com/docs/deployments/concepts/review-stacks/" dark="#000000" />
    <div class="res-card__title">Review stacks</div>
    <div class="res-card__body">pulumi.com/docs/deployments/concepts/review-stacks</div>
  </div>
  <div class="res-card">
    <QRCode data="https://www.pulumi.com/docs/esc/guides/configuring-oidc/aws/" dark="#000000" />
    <div class="res-card__title">Pulumi ESC: OIDC for AWS</div>
    <div class="res-card__body">pulumi.com/docs/esc/guides/configuring-oidc/aws</div>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.25; }
.res-card { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.4rem; }
.res-card .qr-code { width: 9rem; height: 9rem; background: #ffffff; padding: 0.45rem; border-radius: 10px; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18); }
.res-card__title { font-size: 1.15rem; font-weight: 600; color: var(--p-fg); margin-top: 0.4rem; }
.res-card__body { font-family: var(--slidev-font-mono); font-size: 0.8rem; color: var(--p-fg-muted); line-height: 1.4; word-break: break-all; }
</style>

<!--
0.5 min. Resources: the workshop repo, the testing guide, the review stacks docs and the Pulumi ESC OIDC guide for AWS. The repo link resolves once the folder is merged to main. Scan the QR codes now or from the handouts tab.
-->

---

# Continue your Pulumi journey!

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6 mt-6">
  <div class="gpu-card gpu-card--primary journey-card" v-click>
    <div class="journey-card__title">Join the Pulumi Community Slack!</div>
    <p class="journey-card__body">
      <a class="text-[var(--p-primary)]" href="https://slack.pulumi.com/">slack.pulumi.com</a>
    </p>
  </div>
  <div class="gpu-card gpu-card--primary journey-card" v-click>
    <div class="journey-card__title">Sign up for a Pulumi Cloud account!</div>
    <p class="journey-card__body">
      Sign up to follow along
    </p>
  </div>
  <div class="gpu-card gpu-card--accent journey-card" v-click>
    <div class="journey-card__title">Join us for our next workshops!</div>
    <p class="journey-card__body">
      Link in the <strong>Handouts</strong> tab
    </p>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.45; }
.journey-card { display: flex; flex-direction: column; }
.journey-card__title { font-size: 1.5rem; font-weight: 600; line-height: 1.25; margin-bottom: 0.9rem; color: var(--p-fg); }
.journey-card__body { font-size: 1.15rem; line-height: 1.55; margin: 0 !important; color: var(--p-fg); }
</style>

<!--
0.25 min. Three next steps: the Pulumi Community Slack, a Pulumi Cloud account, and the next workshops from the handouts tab.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-16">
  <div class="thanks__kicker">Thank you</div>
  <h1 class="!text-[4.5rem] !leading-[1.02] !font-semibold !tracking-tight !mt-3 !mb-12 text-center">Questions?</h1>
  <div class="thanks">
    <div class="thanks__person">
      <img class="thanks__avatar" src="/img/speaker-placeholder.svg" alt="Speaker Name" />
      <div class="thanks__name">Speaker Name</div>
      <div class="thanks__org">Pulumi</div>
      <div class="thanks__handles">
        <span><carbon-logo-x />@handle</span>
        <span><carbon-logo-github />handle</span>
      </div>
      <div class="thanks__qr"><QRCode data="https://www.linkedin.com/company/pulumi/" dark="#000000" /></div>
      <div class="thanks__qr-label"><carbon-logo-linkedin />pulumi</div>
    </div>
    <div class="thanks__person">
      <div class="thanks__avatar thanks__avatar--icon"><carbon-logo-github /></div>
      <div class="thanks__name">Workshop repo</div>
      <div class="thanks__org">slides · demo</div>
      <div class="thanks__handles">
        <span>pulumi/workshops</span>
      </div>
      <div class="thanks__qr"><QRCode data="https://github.com/pulumi/workshops/tree/main/testing-and-deploying-iac-with-pulumi" dark="#000000" /></div>
      <div class="thanks__qr-label">testing-and-deploying-iac-with-pulumi</div>
    </div>
  </div>
</div>

<style scoped>
.thanks__kicker { font-family: var(--slidev-font-mono); font-size: 1.15rem; font-weight: 700; letter-spacing: 0.6em; text-transform: uppercase; color: var(--p-fg-muted); }
.thanks { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.5rem; justify-items: center; }
.thanks__person { display: flex; flex-direction: column; align-items: center; text-align: center; height: 100%; }
.thanks__avatar { width: 7rem; height: 7rem; border-radius: 9999px; object-fit: cover; border: 3px solid color-mix(in srgb, var(--p-primary) 45%, transparent); }
.thanks__avatar--icon { display: flex; align-items: center; justify-content: center; font-size: 3.6rem; color: var(--p-fg); background: var(--p-bg-elevated); }
.thanks__name { margin-top: 0.9rem; font-size: 1.45rem; font-weight: 700; color: var(--p-fg); }
.thanks__org { font-size: 1.1rem; color: var(--p-fg-muted); }
.thanks__handles { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 0.15rem; margin-top: 0.5rem; min-height: 3rem; font-size: 1rem; color: var(--p-fg-muted); }
.thanks__handles span { display: inline-flex; align-items: center; gap: 0.35rem; }
.thanks__qr { width: 8rem; height: 8rem; margin-top: 1.1rem; padding: 0.45rem; background: #ffffff; border-radius: 10px; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18); }
.thanks__qr-label { display: inline-flex; align-items: center; gap: 0.35rem; margin-top: 0.55rem; font-family: var(--slidev-font-mono); font-size: 0.85rem; color: var(--p-fg-muted); }
</style>

<!--
8.25 min. Questions. Use the time for the Q&A tab and the chat. Good prompts if it is quiet: which test level would you add first in your repository, and what would you change in the pr stack config. Leave this slide up. Remind everyone to run the teardown script and archive their repository so nothing keeps running.
-->
