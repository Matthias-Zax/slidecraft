---
title: "The 3-Star .github/ Menu & Spec-Driven Dev"
subtitle: "Every Kitchen Nightmare solved by a file — and Spec.md as the source of truth"
layout: split-2col
chapter: "5. Takeaways & Closing"
footer: "Module 10: Spec-Driven Dev (BMAD / Spec Kit) • Fix Spec.md, Not the Code • © by Matthias Zax"
tags: ["takeaways", "spec-driven-dev", "menu"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Your Monday Morning <span style="color: #2e8540;">3-Star .github/ Menu</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">⭐ Ramsay Nightmare → SE Fix</div>
      <ul class="mz-keyword-list" style="margin-top: 10px; gap: 12px;">
        <li style="font-size: 23px;"><strong>“IT’S RAW!”</strong> → <code>copilot-instructions.md</code></li>
        <li style="font-size: 23px;"><strong>“LAMB SAUCE?!”</strong> → <code>*.prompt.md</code></li>
        <li style="font-size: 23px;"><strong>“FILTHY RAIL!”</strong> → <code>docs/feature.md</code></li>
        <li style="font-size: 23px;"><strong>“IDIOT SANDWICH!”</strong> → <code>*.agent.md</code></li>
        <li style="font-size: 23px;"><strong>“TOMATOES / 2024 / SHUT IT DOWN!”</strong> → <code>SKILL.md</code> + <code>mcp.json</code> + <code>hooks.json</code></li>
        <li class="mz-arrow" style="font-size: 24px;">=&gt; Fix Spec.md, Not the Code!</li>
      </ul>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">💻 The 3-Star Repository Architecture</div>
      <pre class="code-block" style="flex: 1; font-size: 14.5px; line-height: 1.48; margin-top: 8px;"><code>my-enterprise-repo/
├── .github/
│   ├── copilot-instructions.md   # 🏠 House Rules (Oven #3)
│   ├── prompts/
│   │   └── incident.prompt.md    # 🧾 Order Ticket (WHAT/WHY)
│   ├── agents/
│   │   ├── plan.agent.md         # 📋 Planner (Read-Only)
│   │   └── refactor.agent.md     # 🍳 Cook (Diff &lt;= 25 lines)
│   ├── skills/
│   │   └── validation/SKILL.md   # 🔪 3mm Technique + examples/
│   └── hooks/
│       └── sql-guard/hooks.json  # 🚨 Exit Code 2 Fryer Lock
├── .vscode/mcp.json              # 🔌 Live Context7 &amp; DB
└── docs/feature-dashboard.md     # ✅ Spec &amp; [x] Handover</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Point to the left card mapping every Ramsay meme to its file, then trace the complete repository tree on the right]
Take a photo of this slide—because this is your **Monday Morning 3-Star Repository Architecture**!
Look at the left column: every single Gordon Ramsay *Kitchen Nightmare* we laughed at today is solved by one specific file in your repository on the right:
- *"IT'S RAW!"* → **`.github/copilot-instructions.md`** (Oven #3 is broken!)
- *"WHERE'S THE LAMB SAUCE?!"* → **`.github/prompts/incident.prompt.md`**
- *"FILTHY TICKET RAIL!"* → **`Ctrl+L` + `docs/feature-dashboard.md`**
- *"IDIOT SANDWICH!"* → **`.github/agents/plan.agent.md` & `refactor.agent.md`**
- *"IMPROVISED TOMATOES / FROZEN 2024 / SHUT IT DOWN!"* → **`SKILL.md` + `.vscode/mcp.json` + `hooks.json` (`Exit 2`)**!
And that brings you to **Spec-Driven Development** (BMAD & GitHub Spec Kit): when generated code is wrong, don't stand over the stove fighting the diff—**fix the `Spec.md` on the pass, and re-fire the station!**
<!-- endnote -->
