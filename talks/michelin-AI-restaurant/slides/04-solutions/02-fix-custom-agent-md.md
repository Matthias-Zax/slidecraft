---
title: "The Fix: .github/agents/*.agent.md"
subtitle: "Separate stations with explicit YAML tool boundaries and role constraints"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "Markdown Fix #4 • copilot-instructions.md + name.agent.md = Predictable Output • © by Matthias Zax"
tags: ["solutions", "md-fix", "custom-agents"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix: <span style="color: #0070c0;">*.agent.md</span> Specialist Stations
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">📋 plan.agent.md (No Pans!)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ LEFT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Executive Planner Chef holding blueprint; stove behind him has a giant padlock (`tools: ['read', 'search']` — zero edit access!)</div>
        <div class="ph-search">Search / Prompt: "architect chef holding blueprint clipboard in kitchen, padlock on stove burners, YAML frontmatter tools: ['read', 'search']"</div>
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🍳 frontend-dev.agent.md (≤ 25 Lines)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ RIGHT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Precision Line Cook plating a small 25-line Angular dish with tweezers (`<constraints>`: max 3 files, diff ≤ 25 lines, run tests)</div>
        <div class="ph-search">Search / Prompt: "Michelin line cook plating a dish with precision tweezers under heat lamp, clean station, Diff <= 25 lines"</div>
      </div>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk from the left station (`plan.agent.md`) to the right station (`frontend-dev.agent.md`)]
Here is **Markdown Fix #4**: `.github/agents/*.agent.md`!
Look at the left station: **`plan.agent.md`**. In its YAML frontmatter, we declare `tools: ['read', 'search']`. Notice what is missing? **No `edit` tool!** The Planner Chef physically cannot touch a frying pan! Even if it wants to code, the harness locks the stove.
[STAGE: Step to the right column]
And on the right station: **`frontend-dev.agent.md`** or **`refactor.agent.md`**. Its `<constraints>` block says: *"Never change external behavior. Max 3 files changed. Diff ≤ 25 lines. Run unit tests after every edit."*
In greenBELT, engineers run the exact same vague prompt—*"Refactor this file to make it better"*—with `refactor.agent.md` selected. Same prompt, same model—zero Idiot Sandwiches!
<!-- endnote -->
