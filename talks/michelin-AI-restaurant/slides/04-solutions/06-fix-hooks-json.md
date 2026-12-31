---
title: "The Fix: Exit Code 2 (.github/hooks/hooks.json)"
subtitle: "Deterministic PreToolUse & Stop lifecycle hooks that block destructive commands"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "SE Fix #7 • .github/hooks/hooks.json • Exit 0 = Allow • Exit 2 = Block • © by Matthias Zax"
tags: ["solutions", "md-fix", "hooks", "safety"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #7: <span style="color: #0070c0;">.github/hooks/hooks.json</span> (<span style="color: #cc0000;">Exit Code 2</span>)
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">⚙️ .github/hooks/hooks.json</div>
      <pre class="code-block" style="flex: 1; font-size: 16.5px; line-height: 1.55; margin-top: 8px;"><code>{
  "hooks": {
    <span class="code-hl">"PreToolUse": [</span>
      {
        "type": "command",
        "command": "./check-sql.sh"
      }
    ],
    <span class="code-hl-green">"Stop": [</span>
      { "command": "./scan-secrets.sh" }
    ]
  }
}</code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🛡️ check-sql.sh (Fryer Lock)</div>
      <pre class="code-block" style="flex: 1; font-size: 16.5px; line-height: 1.55; margin-top: 8px;"><code><span class="code-dim">#!/bin/bash — runs BEFORE tool executes!</span>
INPUT=$(cat)

if echo "$INPUT" | grep -Eiq \
   "DROP|TRUNCATE|rm -rf|push --force"; then
  echo "🚨 BLOCKED by Fryer Guard!" &gt;&amp;2
  <span class="code-hl">exit 2  # 🔒 BLOCKS tool call!</span>
fi
<span class="code-hl-green">exit 0    # ✅ Safe → allow</span></code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Slam one palm against the other like an automatic steel gate locking the fryer, then point to `exit 2`]
With **`.github/hooks/hooks.json`**!
Before the agent executes *any* terminal or database command, **`PreToolUse`** pipes the JSON tool payload into `./check-sql.sh`—100% deterministic bash, zero LLM guessing!
If `grep` spots `DROP`, `TRUNCATE`, `rm -rf`, or `push --force`, the script returns **`exit 2`**.
Memorize two numbers: **`Exit 0` = allow. `Exit 2` = SHUT IT DOWN!** The harness blocks the tool call before it ever touches the shell—and on `Stop`, `./scan-secrets.sh` checks that zero secrets leaked!
<!-- endnote -->
