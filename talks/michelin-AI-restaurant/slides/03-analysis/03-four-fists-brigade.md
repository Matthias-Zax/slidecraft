---
title: "How Do We Equip a 3-Star Kitchen?"
subtitle: "Four Fists of the Outer Harness Brigade in .github/"
layout: single
chapter: "3. Analysis: Handovers & Brigade"
footer: "The Outer Harness Brigade • .agent.md, SKILL.md, mcp.json & hooks.json • © by Matthias Zax"
tags: ["analysis", "4-cols", "four-fists", "outer-harness"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header" style="color: #ff0000; text-align: center; font-size: 40px;">
    How do we turn Ramsay’s frowns into 3 Michelin Stars?
  </div>

  <div class="mz-cols-4">
    <div class="mz-col-card">
      <div class="mz-col-title" style="font-size: 26px;">🤛 .agent.md</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 10px;">
        <span class="ph-badge">🖼️ STATION 1</span>
        <div class="ph-title" style="font-size: 15px;">WHO cooks (Role &amp; scoped tools)</div>
        <div class="ph-search">Prompt: "specialist sous-chef hat and station badge"</div>
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="font-size: 26px;">🤛 SKILL.md</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 10px;">
        <span class="ph-badge">🖼️ STATION 2</span>
        <div class="ph-title" style="font-size: 15px;">HOW to code (Playbook + examples/)</div>
        <div class="ph-search">Prompt: "chef knife slicing tomato to exact 3mm with ruler"</div>
      </div>
    </div>

    <div class="mz-col-card amber">
      <div class="mz-col-title" style="font-size: 26px;">🤛 mcp.json</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 10px;">
        <span class="ph-badge">🖼️ STATION 3</span>
        <div class="ph-title" style="font-size: 15px;">LIVE Market (Context7, GitHub, DB)</div>
        <div class="ph-search">Prompt: "glowing USB-C cable plugged into fresh vegetable crate"</div>
      </div>
    </div>

    <div class="mz-col-card teal">
      <div class="mz-col-title" style="font-size: 26px;">🤛 hooks.json</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 10px;">
        <span class="ph-badge">🖼️ STATION 4</span>
        <div class="ph-title" style="font-size: 15px;">SAFETY Alarm (PreToolUse exit 2)</div>
        <div class="ph-search">Prompt: "industrial red kitchen fire shutoff button with steel cover"</div>
      </div>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Raise four fingers high, then punch each column in the air: 1, 2, 3, 4!]
Now our repo instructions are lean, our prompt tickets are templated, and our handover pass is clean.
How do we equip the rest of our software engineering brigade so Gordon Ramsay gives us 3 Michelin stars?
With **Four Fists** in your repository:
1. **`.agent.md`** — *WHO* works each station (role & tool boundaries)!
2. **`SKILL.md`** — *HOW* they implement domain patterns (with real code examples)!
3. **`mcp.json`** — *LIVE* documentation & database schemas!
4. **`hooks.json`** — *DETERMINISTIC* safety guardrails!
Let's look at each Ramsay nightmare and the exact code that fixes it!
<!-- endnote -->
