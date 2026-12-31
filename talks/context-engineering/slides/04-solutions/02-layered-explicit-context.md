---
title: "The Most Important Competence Is STRUCTURE"
subtitle: ""
layout: split-2col
chapter: "Solutions"
footer: "Task (.prompt.md) > Scoped (applyTo) > Repo (copilot-instructions.md)"
tags: ["instructions", "prompts", "levels"]
---

<img class="mz-right-bleed-img" src="media/culture-tree-right.png" alt="Structured Context Tree" />
<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 42px;">
    Don?t Tell the Chef<br>Pizza Has <span class="accent-green">DOUGH!</span>
  </div>
  <ul class="mz-keyword-list" style="margin-top: 24px;">
    <li><strong>Repo:</strong> <code>copilot-instructions.md</code></li>
    <li><strong>Scoped:</strong> <code>applyTo: "**/*.ts"</code></li>
    <li><strong>Task:</strong> <code>*.prompt.md</code></li>
    <li class="mz-arrow">=&gt; Only Non-Obvious Rules!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Point to the tree on the right, then tap your temple]
How do we keep our instruction files tiny and high-signal?
Remember the Pizza Chef rule: Never waste tokens in `copilot-instructions.md` telling the AI "Write clean TypeScript and use REST." The model read the entire internet?it knows pizza has dough!
Tell it what it CANNOT guess: "Oven #3 is broken, and we use Signals instead of RxJS!"
CLICK: Put global house rules in `copilot-instructions.md`.
CLICK: Put language-specific rules in scoped `.instructions.md` with `applyTo` globs so Java rules never pollute your frontend turns.
CLICK: And save repeatable orders as `.prompt.md` files!
<!-- endnote -->
