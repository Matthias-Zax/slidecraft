---
title: "Nightmare #2: WHERE'S THE LAMB SAUCE?! → Fix: .prompt.md"
subtitle: "Replace vague 4-word wishes with version-controlled Order Tickets in Git"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "SE Fix #2 • .github/prompts/*.prompt.md • Typed Twice? Commit an Order Ticket! • © by Matthias Zax"
tags: ["deep-dive", "ramsay-nightmare", "reusable-prompts"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    “WHERE’S THE <span style="color: #cc0000;">LAMB SAUCE?!”</span> → <span style="color: #0070c0;">*.prompt.md</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card red">
      <div class="mz-col-title" style="color: #cc0000;">❌ “Hey AI, fix the 500 bug!”</div>
      <div style="flex: 1; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; background: #000000; max-height: 285px;">
        <img src="assets/market/09-ramsay-kitchen.jpg" alt="Gordon Ramsay cooking by Dave Pullig" style="width: 100%; flex: 1; min-height: 0; object-fit: cover; object-position: center 20%;" />
        <div style="padding: 3px 8px; background: #111318; font-family: var(--font-tech); font-size: 10.5px; color: #cbd5e1; text-align: right;">
          Photo: “Gordon Ramsay cooking” by Dave Pullig (davepullig.co.uk), <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer" style="color: #67d0ab;">CC BY 2.0</a> (cropped)
        </div>
      </div>
      <div style="font-family: var(--font-display); font-size: 20px; font-weight: 700; color: #cc0000; text-align: center;">
        =&gt; WHAT • WHY • HOW (<code>#file</code>) • CONSTRAINTS
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">✅ .github/prompts/incident.prompt.md</div>
      <pre class="code-block" style="flex: 1; font-size: 16px; line-height: 1.52; margin-top: 8px;"><code><span class="code-dim">---
mode: agent
---</span>
<span class="code-hl">Service: ${input:service:Order-API}</span>
Symptom: ${input:symptom:HTTP 500}

WHAT/WHY: Triage ${input:service}.
<span class="code-hl-green">HOW: Mirror #file:order.service.ts</span>

CONSTRAINTS:
- Never break REST API contracts.
- Reproducing JUnit test first!</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Cup both hands around your mouth and yell like Gordon Ramsay across the pass, then step to the green code card]
*Kitchen Nightmare #2!* A waiter sprints in with a blank slip and yells: *"Hey AI, fix the 500 bug!"*
And Chef Ramsay explodes: **"WHERE'S THE LAMB SAUCE?! WHERE IS THE SERVICE?! WHERE ARE THE LOGS?!"**
When you omit `#file` references and constraints, an LLM never says *"I don't know"*—it hallucinates!
Look on the right—**Software Engineering Fix #2**: `.github/prompts/incident.prompt.md`!
Every engineering Order Ticket needs **WHAT, WHY, HOW (`#file`), and CONSTRAINTS**. And our rule of thumb: **if your team types a prompt twice, commit it as a `.prompt.md` slash command in Git!**
<!-- endnote -->
