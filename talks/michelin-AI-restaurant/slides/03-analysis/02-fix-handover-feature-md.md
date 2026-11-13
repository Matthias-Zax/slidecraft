---
title: "The Fix: docs/feature-<name>.md"
subtitle: "Window 2 has ZERO memory of Window 1 — the Markdown file IS the contract"
layout: split-2col
chapter: "3. Analysis: Handovers & Brigade"
footer: "SE Fix #3 • Two-Window Handover Pattern • The File is the Source of Truth • © by Matthias Zax"
tags: ["analysis", "md-fix", "handover"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #3: <span style="color: #0070c0;">docs/feature-dashboard.md</span> (2-Window Handover)
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">🔄 Window 1 (Plan) → Ctrl+L → Window 2 (Code)</div>
      <ul class="mz-keyword-list" style="margin-top: 14px; gap: 14px;">
        <li style="font-size: 25px;"><strong>Window 1:</strong> Plan only → writes <code>.md</code></li>
        <li style="font-size: 25px;"><strong>Ctrl+L:</strong> Wipe chat history (0 memory!)</li>
        <li style="font-size: 25px;"><strong>Window 2:</strong> Reads <code>#file:feature.md</code></li>
        <li style="font-size: 25px;"><strong>Subagents:</strong> Stateless 45s child loop</li>
        <li class="mz-arrow" style="font-size: 25px;">=&gt; Review [x] diffs, not chats!</li>
      </ul>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">💻 docs/feature-dashboard.md</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.45; margin-top: 8px;"><code># Feature: Transactions Dashboard
## Goal: Filterable FX table (Signals)
## Constraints: Mock data, NO backend API edit

## Phase I — Foundation (DONE)
- [x] Transaction model &amp; seed data
- [x] Signal store + Jest unit tests green

## Phase II — UI Table (&lt;- ACTIVE)
- [x] Standalone table + pagination
- [ ] Account filter dropdown
- [ ] Empty state component</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Point to the left card (Window 1 -> Ctrl+L -> Window 2), then step to the right card showing the real `docs/feature-dashboard.md` file]
Here is **Software Engineering Fix #3**: the **Two-Window Handover** via `docs/feature-<name>.md`!
Look at the left card: **Window 2 has ZERO memory of Window 1** (and when a parent agent invokes `#runSubagent`, that child runs in a stateless context window for 45 seconds and its message array is discarded on return!).
So in **Window 1**, your Planner Agent inspects the repo, asks clarifying questions, and writes **`docs/feature-dashboard.md`** (right card).
Then you press **`Ctrl+L`**—sweeping the ticket rail completely clean!—and in **Window 2** you prompt:
*"Read `#file:docs/feature-dashboard.md`, implement Phase II, and tick `[x]` as each milestone passes unit tests."*
The `.md` file on the pass IS the context!
<!-- endnote -->
