---
title: "Fire the God Agent, Hire Specialists"
subtitle: "Role-specific .agent.md stations with explicit tool boundaries"
layout: split-2col
chapter: "4. Solutions"
footer: "Module 05: Custom Agents • .github/agents/*.agent.md • © by Matthias Zax"
tags: ["solutions", "custom-agents", "2-cols"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fire the God Agent, <span style="color: #2e8540;">Hire Specialists</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">📋 plan.agent.md (No Pans!)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ LEFT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Executive Chef in a crisp suit holding a blueprint at the pass; stove behind him has a padlock (`tools: ['read', 'search']` — zero edit access)</div>
        <div class="ph-search">Search / Prompt: "architect chef holding blueprint clipboard in kitchen, padlock on stove burners, read-only badge"</div>
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🍳 frontend-dev.agent.md (≤ 25 Lines)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ RIGHT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Precision Line Cook plating a small, immaculate 25-line Angular dish using tweezers and running unit tests after every step</div>
        <div class="ph-search">Search / Prompt: "Michelin line cook plating a dish with precision tweezers under heat lamp, clean station, Diff <= 25 lines"</div>
      </div>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk to the left column, cross your arms like an inspector, then step to the right column and mime plating with precision tweezers]
Fist #1: **Fire the God Agent and hire specialists!**
In a real restaurant, the person designing the menu is not simultaneously scrubbing the fryer and plating desserts.
Look at the left card: **`plan.agent.md`**. In its YAML frontmatter, we set `tools: ['read', 'search']`. Notice what is missing? **No `edit` tool!** The Planner Chef physically cannot touch a frying pan! Even if it wants to start coding, the harness locks the stove. Its only job is to inspect the codebase and write the numbered plan.
[STAGE: Step to the right column]
Now look at the right card: **`frontend-dev.agent.md`**. Its `<constraints>` say: *"Follow the approved plan. Angular standalone components only. Maximum 3 files changed, diff ≤ 25 lines, run unit tests after every edit."*
In our greenBELT exercise, engineers run the exact same vague prompt—*"Refactor this file to make it better"*—first with the default agent (chaos!), and then with `refactor.agent.md`. Same prompt, same model—100% predictable, reviewable output!
<!-- endnote -->
