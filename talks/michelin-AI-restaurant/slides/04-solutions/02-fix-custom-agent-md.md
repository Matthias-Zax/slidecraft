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
      <div class="mz-col-title" style="color: #0070c0;">📋 plan.agent.md (No Pans / Read-Only!)</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.45; margin-top: 8px;"><code>---
name: Plan Coach
description: "Produces step-by-step spec"
tools: ['read', 'search'] # 🔒 NO 'edit' tool!
model: Claude Haiku 4.5
---
&lt;role&gt;
You are an architecture planner.
&lt;/role&gt;
&lt;constraints&gt;
- NEVER write code or modify source files.
- Ask clarifying questions before writing
  docs/feature-&lt;name&gt;.md.
&lt;/constraints&gt;</code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🍳 refactor.agent.md (Diff ≤ 25 Lines)</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.45; margin-top: 8px;"><code>---
name: Refactor Coach
description: "Safe surgical refactoring"
tools: ['read', 'edit', 'execute']
---
&lt;role&gt;
You are a refactoring specialist.
&lt;/role&gt;
&lt;constraints&gt;
- Keep public API surface 100% identical.
- Maximum 3 files changed, diff &lt;= 25 lines.
- Run `npm test` after EVERY edit.
&lt;/constraints&gt;</code></pre>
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
