---
title: "Window 2 Has ZERO Memory of Window 1"
subtitle: "The Markdown feature file on the pass IS the context"
layout: split-2col
chapter: "3. Analysis"
footer: "Module 07: Agent Handovers & Subagents • docs/feature-<name>.md • © by Matthias Zax"
tags: ["analysis", "handover", "subagents"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 05: RIGHT-BLEED PICTURE (600×720)</span>
  <div class="ph-title">Planner Chef on the left side of the stainless-steel pass sliding a clipboard labeled `docs/feature-dashboard.md` (with `[x]` checkboxes) to a fresh Line Cook on the right</div>
  <div class="ph-search">Search / Prompt: "two chefs at a gleaming stainless steel Michelin restaurant pass handing over a single glowing checklist clipboard labeled feature-dashboard.md with green checkmarks, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Relief, architectural clarity, disciplined workflow</div>
</div>

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 52px;">
    Window 2 has<br><span class="accent-green">ZERO memory</span><br>of Window 1.
  </div>
</div>

<!-- note -->
[STAGE: Stand on the left side of the stage, hold up an imaginary clipboard, then walk two steps right and hand it over to an imaginary second chef]
Which brings us to the most important law of Day 2 in greenBELT: **Window 2 has ZERO memory of Window 1!**
Whether you spawn an isolated Subagent (`#runSubagent`—where the parent blocks for 45 seconds while a fast Haiku explore worker runs in a stateless context window and disappears) OR you press `Ctrl+L` to open a fresh chat window: **the conversation history is gone.**
[STAGE: Point to the clipboard on the pass in the right-hand picture]
So how do two chefs coordinate without talking? **The feature file on the pass IS the context!**
In Window 1, your Planner Agent analyzes the codebase, asks clarifying questions, and writes `docs/feature-transactions-dashboard.md` with phased `[ ]` checkboxes.
Then you wipe the board (`Ctrl+L`), open Window 2, and tell the Dev Agent: *"Read `#file:docs/feature-transactions-dashboard.md`, implement Phase 1, and tick `[x]` as each milestone passes tests."*
You review checkmarks, not 5,000-line chat transcripts!
<!-- endnote -->
