---
title: "The Fix: .github/prompts/*.prompt.md"
subtitle: "Version-controlled Order Tickets with WHAT, WHY, HOW (#file) & CONSTRAINTS"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "SE Fix #2 • .github/prompts/incident-triage.prompt.md • Typed Twice? Make It a Prompt File! • © by Matthias Zax"
tags: ["deep-dive", "md-fix", "reusable-prompts"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #2: <span style="color: #0070c0;">.github/prompts/incident-triage.prompt.md</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">🍽️ The Waiter’s Order Ticket</div>
      <ul class="mz-keyword-list" style="margin-top: 14px; gap: 14px;">
        <li style="font-size: 26px;"><strong>WHAT:</strong> Target component</li>
        <li style="font-size: 26px;"><strong>WHY:</strong> Business goal / symptom</li>
        <li style="font-size: 26px;"><strong>HOW:</strong> Pattern in <code>#file</code></li>
        <li style="font-size: 26px;"><strong>CONSTRAINTS:</strong> No API break!</li>
        <li class="mz-arrow" style="font-size: 26px;">=&gt; Typed twice? .prompt.md!</li>
      </ul>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">💻 Reusable Prompt File in Git</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.45; margin-top: 8px;"><code>---
mode: agent
description: "Triage production 500 incident"
---
&lt;input&gt;
Service: ${input:service:Phoenix-Order-Service}
Symptom: ${input:symptom:HTTP 500 on Guest Checkout}
&lt;/input&gt;
&lt;task&gt;
WHAT/WHY: Triage ${input:service} errors.
HOW: Compare last merge with #file:order.service.ts
&lt;/task&gt;
&lt;constraints&gt;
- Never change public REST API contracts.
- No fix without a reproducing JUnit test.
&lt;/constraints&gt;</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Point to the left card (the 4-part Order Ticket), then step to the right card showing the real `.prompt.md` file]
Here is **Software Engineering Fix #2**: `.github/prompts/*.prompt.md`!
Just like a waiter's Order Ticket for Table 7 specifies the table, dish, and allergy notes so the kitchen cannot guess wrong, every engineering prompt needs four anchors: **WHAT**, **WHY**, **HOW** (referencing an existing pattern with `#file`), and **CONSTRAINTS** (what NOT to touch).
[STAGE: Point to the code block on the right]
And look at the right side: instead of every developer typing ad-hoc incident prompts in chat, you save it once in **`.github/prompts/incident-triage.prompt.md`** with `${input:service}` and `${input:symptom}` variables!
Now any engineer types `/incident-triage` in VS Code, fills in the two inputs, and the agent gets a structured, repeatable Order Ticket every single time!
<!-- endnote -->
