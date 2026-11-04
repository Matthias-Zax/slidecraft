---
title: "The Order Ticket (.prompt.md)"
subtitle: "From vague shouting to reusable prompt files"
layout: split-2col
chapter: "2. Deep Dive"
footer: "Module 02c: Reusable Prompts • .github/prompts/*.prompt.md • © by Matthias Zax"
tags: ["deep-dive", "reusable-prompts", "order-ticket"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 06: RIGHT-BLEED TOPIC PICTURE (600×720)</span>
  <div class="ph-title">Waiter's crisp kitchen order ticket (Table #7: Pizza Margherita, STRICT: NO GARLIC) transforming into a VS Code `.prompt.md` file</div>
  <div class="ph-search">Search / Prompt: "restaurant waiter order ticket pinned on kitchen rail next to glowing code snippet .github/prompts/incident-triage.prompt.md, high contrast, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Clarity, practical relief ("I can template my best prompts!")</div>
</div>

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 40px;">
    The Order Ticket (<span style="color: #0070c0;">.prompt.md</span>)
  </div>
  <ul class="mz-keyword-list" style="margin-top: 24px;">
    <li>WHAT &amp; WHY</li>
    <li>HOW &amp; #file</li>
    <li>CONSTRAINTS</li>
    <li class="mz-arrow">=&gt; Typed twice? .prompt.md!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Act out a frantic waiter running into the kitchen waving his arms]
Now let's look at the top of the pyramid: **Your Prompt**. Imagine a waiter running into the kitchen yelling: *"Hey John, Table 7 is hungry, cook something fast!"* What does the chef do? He guesses! That's the Hallucination Trap.
A professional waiter writes a structured **Order Ticket**:
CLICK: **WHAT & WHY** — which service or component (`#file:dashboard.component.ts`) and what business outcome we need.
CLICK: **HOW & `#file`** — point to an existing dish (`#file:customer-list.component.ts`) so the chef mirrors your pattern instead of inventing one.
CLICK: **CONSTRAINTS** — *"Gluten-free base, NO garlic, read-only view, do not change the backend API!"*
CLICK: [STAGE: Hold up two fingers] And here is the golden rule of Continuous Delivery: **If you typed the same prompt twice, it should have been a `.prompt.md` file!** Save it in `.github/prompts/incident-triage.prompt.md` with `${input:service}` placeholders, commit it to Git, and now every engineer on your team places 3-star order tickets!
<!-- endnote -->
