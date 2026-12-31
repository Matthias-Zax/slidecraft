---
title: "The 3-Star .github/ Menu & Spec-Driven Dev"
subtitle: "Every Kitchen Nightmare solved by a file — and Spec.md as the source of truth"
layout: split-2col
chapter: "5. Takeaways & Rollout"
footer: "Your Monday Morning Menu • Fix Spec.md, Not the Code • © by Matthias Zax"
tags: ["takeaways", "spec-driven-dev", "menu"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    📸 Your Monday Morning <span style="color: #2e8540;">3-Star .github/ Menu</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">⭐ Ramsay Nightmare → SE Fix</div>
      <ul class="mz-keyword-list" style="margin-top: 8px; gap: 11px;">
        <li style="font-size: 22px;"><strong>“IT’S RAW!”</strong> → <code>copilot-instructions.md</code></li>
        <li style="font-size: 22px;"><strong>“LAMB SAUCE?!”</strong> → <code>*.prompt.md</code></li>
        <li style="font-size: 22px;"><strong>“FILTHY RAIL!”</strong> → <code>Ctrl+L + feature.md</code></li>
        <li style="font-size: 22px;"><strong>“IDIOT SANDWICH!”</strong> → <code>*.agent.md</code></li>
        <li style="font-size: 22px;"><strong>“TOMATOES / 2024!”</strong> → <code>SKILL.md</code> + <code>mcp.json</code></li>
        <li style="font-size: 22px;"><strong>“SHUT IT DOWN!”</strong> → <code>hooks.json (Exit 2)</code></li>
        <li class="mz-arrow" style="font-size: 23px;">=&gt; Fix Spec.md, Not the Code!</li>
      </ul>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">💻 The 3-Star Repo Blueprint</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.5; margin-top: 8px;"><code>my-enterprise-repo/
├── .github/
│   ├── <span class="code-hl-green">copilot-instructions.md</span>   <span class="code-dim"># 🏠 Oven #3 Rules</span>
│   ├── prompts/
│   │   └── <span class="code-hl-green">incident.prompt.md</span>    <span class="code-dim"># 🧾 Order Ticket</span>
│   ├── agents/
│   │   ├── <span class="code-hl">plan.agent.md</span>         <span class="code-dim"># 📋 Read-Only!</span>
│   │   └── <span class="code-hl-green">refactor.agent.md</span>     <span class="code-dim"># 🍳 Diff &lt;= 25</span>
│   ├── skills/
│   │   └── <span class="code-hl-green">validation/SKILL.md</span>   <span class="code-dim"># 🔪 3mm + examples/</span>
│   └── hooks/
│       └── <span class="code-hl">hooks.json</span>            <span class="code-dim"># 🚨 Exit Code 2</span>
├── <span class="code-hl-green">.vscode/mcp.json</span>              <span class="code-dim"># 🔌 Live Context7</span>
└── <span class="code-hl">docs/feature-dashboard.md</span>     <span class="code-dim"># ✅ [x] Handover</span></code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Mime holding up a smartphone to invite photos, then point from the left list to the repo tree]
Pull out your phones and snap this one—this is your **Monday Morning 3-Star `.github/` Menu**!
Every Gordon Ramsay disaster we met today maps 1-to-1 to a version-controlled file in your repo:
- *Raw stack?* **`copilot-instructions.md`**
- *Missing lamb sauce?* **`*.prompt.md`**
- *Filthy 25-turn rail?* **`Ctrl+L` + `docs/feature.md`**
- *Idiot Sandwich God-Agent?* **`plan.agent.md` & `refactor.agent.md`**
- *Improvised tomatoes, frozen 2024 APIs, burning fryer?* **`SKILL.md` + `mcp.json` + `hooks.json` (`Exit 2`)**!
When generated code comes out wrong, don't fight the frying pan—**fix the spec on the pass and re-fire the station!**
<!-- endnote -->
