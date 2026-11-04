---
title: "Don't Tell a Pizza Chef Pizza Has Dough"
subtitle: "Context efficiency in copilot-instructions.md"
layout: math-focus
chapter: "2. Deep Dive"
footer: "Context Engineering Rule #1 • .github/copilot-instructions.md • © by Matthias Zax"
tags: ["deep-dive", "instructions", "context-engineering"]
---

<div class="mz-img-placeholder full-bleed">
  <span class="ph-badge">🖼️ LAYOUT 13: DARK MOODY BACKDROP IMAGE (1280×720)</span>
  <div class="ph-title">Dark atmospheric wood-fired brick pizza oven with glowing embers in the background</div>
  <div class="ph-search">Search / Prompt: "dark moody close-up of a traditional wood-fired brick pizza oven with glowing orange embers, high contrast dark background for text overlay, 1280x720"</div>
</div>

<div class="mz-center-stage" style="margin-top: 120px;">
  <div class="mz-prompt-card" style="background: rgba(0, 0, 0, 0.88); border: 2px solid #67d0ab;">
    “Don’t tell a pizza chef<br>that pizza has dough.”
  </div>
  <div style="font-family: var(--font-display); font-size: 44px; font-weight: 700; color: #ffff00; margin-top: 26px;">
    =&gt; Tell him Oven #3 is broken!
  </div>
</div>

<!-- note -->
[STAGE: Pause 2 seconds to let the audience read the quote and laugh, then step forward]
Let's start with our first Outer Harness layer: `.github/copilot-instructions.md`—the House Rules on the kitchen wall.
When I audit team repositories, I see 500-line instruction files that say: *"Use TypeScript. Write clean code. Follow REST conventions. Use camelCase."*
Folks—**don't tell a pizza chef that pizza has dough!** Claude Sonnet and GPT already know TypeScript and REST from training data! Every token you spend stating the obvious steals attention from what actually matters.
[STAGE: Point to the yellow punchline]
Tell the chef what is unique to *your* kitchen in Rome: *"We use Angular Signals, never RxJS. Auth goes through the Legacy Gateway. And do NOT touch Oven #3 (`payments-v1`)!"* Document the unique, never the universal!
<!-- endnote -->
