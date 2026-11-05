---
title: "The Fix: docs/feature-<name>.md"
subtitle: "Window 2 has ZERO memory of Window 1 — the Markdown file IS the bridge"
layout: split-2col
chapter: "3. Analysis: Context Rot & Handovers"
footer: "Markdown Fix #3 • Two-Window Handover & Subagents • docs/feature-dashboard.md • © by Matthias Zax"
tags: ["analysis", "md-fix", "handover"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 05: RIGHT-BLEED PICTURE (600×720)</span>
  <div class="ph-title">Planner Chef in Window 1 sliding a single gleaming `docs/feature-dashboard.md` checklist (`[x]` milestones) across a spotless pass to Implementer Chef in Window 2</div>
  <div class="ph-search">Search / Prompt: "two chefs at a spotless Michelin kitchen pass handing over a glowing clipboard labeled docs/feature-dashboard.md with [x] checkboxes, old tickets swept into trash bin, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Clarity & discipline — review checkmarks, not 5,000-line transcripts!</div>
</div>

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 46px;">
    Window 2 has<br><span class="accent-green">ZERO memory</span>.<br>Fix: <span style="color: #0070c0;">feature.md</span>!
  </div>
</div>

<!-- note -->
[STAGE: Mime sweeping 22 tickets into the trash bin (`Ctrl+L`), then placing one crisp clipboard on the pass]
Here is **Markdown Fix #3**: Sweep the old tickets into the bin (`Ctrl+L`), and bridge your sessions with **`docs/feature-<name>.md`**!
Remember: **Window 2 has ZERO memory of Window 1**—and when a parent agent dispatches a `#runSubagent`, that child runs in a stateless window for 45 seconds and its message array is destroyed on return!
So how do two windows coordinate?
In Window 1, your Planner writes **`docs/feature-transactions-dashboard.md`** with the goal, constraints, and inline `- [ ]` milestone checkboxes.
Then you open a brand-new Window 2 (`Ctrl+L`) and say: *"Read `#file:docs/feature-transactions-dashboard.md`, implement Phase 1, and tick `[x]` as each milestone passes."*
**The `.md` file IS the context!** And when the feature ships, move it to `docs/done/`.
<!-- endnote -->
