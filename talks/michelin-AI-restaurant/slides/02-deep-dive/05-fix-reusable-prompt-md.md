---
title: "The Fix: .github/prompts/*.prompt.md"
subtitle: "Standardized Waiter Order Tickets at the top of the Harness Pyramid"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "Markdown Fix #2 • .github/prompts/incident-triage.prompt.md • © by Matthias Zax"
tags: ["deep-dive", "md-fix", "reusable-prompts"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 06: RIGHT-BLEED TOPIC PICTURE (600×720)</span>
  <div class="ph-title">Waiter's structured Order Ticket (Table #7, Pizza Margherita, NO GARLIC) transforming into `.github/prompts/incident-triage.prompt.md` with `${input:service}`</div>
  <div class="ph-search">Search / Prompt: "clean Michelin restaurant order ticket pinned next to a glowing VS Code file .github/prompts/incident-triage.prompt.md showing WHAT, WHY, HOW, CONSTRAINTS, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Practical relief — turning recurring tasks into version-controlled Order Tickets</div>
</div>

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 38px;">
    Fix: <span style="color: #0070c0;">*.prompt.md</span><br>Order Ticket
  </div>
  <ul class="mz-keyword-list" style="margin-top: 22px;">
    <li>WHAT &amp; WHY</li>
    <li>HOW &amp; #file</li>
    <li>CONSTRAINTS</li>
    <li class="mz-arrow">=&gt; Typed twice? .prompt.md!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Hold up a neat imaginary order slip and count off the 4 lines]
Here is **Markdown Fix #2**: `.github/prompts/*.prompt.md`—the standardized **Waiter's Order Ticket**!
Just like Table #7's ticket specifies *4 guests, 19:15, Pizza Margherita, gluten-free base, NO garlic*, every great prompt follows four lines:
CLICK: **WHAT & WHY** — e.g., Phoenix Order Service returning HTTP 500 on guest checkout since 14:02 UTC.
CLICK: **HOW & `#file`** — inspect `#file:dashboard.component.ts` and mirror `#file:customer-list.component.ts`.
CLICK: **CONSTRAINTS** — never change the public API; no fix without a reproducing unit test!
CLICK: And if you type the same prompt twice? Save it in **`.github/prompts/incident-triage.prompt.md`** with `${input:service}` and `${input:symptom}` variables! Now every engineer on the team triggers `/incident-triage` and hands the kitchen a 3-star ticket!
<!-- endnote -->
