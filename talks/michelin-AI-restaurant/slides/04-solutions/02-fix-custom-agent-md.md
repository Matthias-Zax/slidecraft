---
title: "The Fix: .github/agents/*.agent.md"
subtitle: "Separate stations with explicit YAML tool boundaries and role constraints"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "SE Fix #4 • copilot-instructions.md + name.agent.md = Predictable Output • © by Matthias Zax"
tags: ["solutions", "md-fix", "custom-agents"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #4: <span style="color: #0070c0;">.github/agents/*.agent.md</span> (Role Stations)
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">📋 plan.agent.md (Stove Locked!)</div>
      <pre class="code-block" style="flex: 1; font-size: 16.5px; line-height: 1.55; margin-top: 8px;"><code><span class="code-dim">---
name: Plan Coach</span>
<span class="code-hl">tools: ['read', 'search'] # 🔒 NO edit!</span>
<span class="code-dim">---</span>
You are an architecture planner.

CONSTRAINTS:
- Physically CANNOT modify source code.
- Ask questions first, then write
  docs/feature-&lt;name&gt;.md.</code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🍳 refactor.agent.md (Scoped Cook)</div>
      <pre class="code-block" style="flex: 1; font-size: 16.5px; line-height: 1.55; margin-top: 8px;"><code><span class="code-dim">---
name: Refactor Coach
tools: ['read', 'edit', 'execute']
---</span>
CONSTRAINTS:
- Keep public API 100% identical.
<span class="code-hl-green">- Max 3 files, diff &lt;= 25 lines!</span>
<span class="code-hl-green">- Run `npm test` after EVERY edit.</span></code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk from the left code block (`plan.agent.md`) to the right code block (`refactor.agent.md`), pointing at the `tools:` line]
Here is **Software Engineering Fix #4**: `.github/agents/*.agent.md`!
Look at the left file: **`plan.agent.md`**. In its YAML frontmatter, we declare `tools: ['read', 'search']`. Notice what is missing? **No `edit` tool!** The Planner Chef physically cannot touch a frying pan—the harness removes file-editing capability at the protocol level!
[STAGE: Step to the right column]
And on the right: **`refactor.agent.md`**. Its `<constraints>` lock the scope: *"Keep public API identical. Maximum 3 files changed, diff ≤ 25 lines. Run `npm test` after every edit."*
In our greenBELT exercise, engineers run the exact same vague prompt—*"Refactor this file to make it better"*—with `refactor.agent.md` selected. Same prompt, same model—100% predictable, reviewable diffs!
<!-- endnote -->
