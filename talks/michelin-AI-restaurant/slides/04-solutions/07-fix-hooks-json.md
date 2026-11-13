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
      <div class="mz-col-title" style="color: #0070c0;">⚙️ .github/hooks/sql-guard/hooks.json</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.5; margin-top: 8px;"><code>{
  "hooks": {
    "PreToolUse": [
      {
        "type": "command",
        "command": "./check-sql.sh"
      }
    ],
    "Stop": [
      {
        "type": "command",
        "command": "./scan-secrets.sh"
      }
    ]
  }
}</code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">🛡️ check-sql.sh (Deterministic Fryer Lock)</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.5; margin-top: 8px;"><code>#!/bin/bash
# Receives tool call JSON via stdin BEFORE execution
INPUT=$(cat)

if echo "$INPUT" | grep -Eiq "DROP|TRUNCATE|push --force"; then
  echo "🚨 BLOCK: Destructive command rejected!" &gt;&amp;2
  exit 2   # 🔒 Exit 2 = Harness BLOCKS tool call!
fi

exit 0     # ✅ Exit 0 = Allow execution</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Slam one palm against the other like an automatic steel gate locking the fryer, then point to the two code blocks]
Here is **Software Engineering Fix #7**: `.github/hooks/hooks.json`!
Look at the left JSON file: Copilot Hooks let you wire deterministic shell scripts into lifecycle events like `SessionStart`, **`PreToolUse`**, `PostToolUse`, and **`Stop`**.
[STAGE: Point to `check-sql.sh` on the right]
Before the agent executes any tool call, `PreToolUse` pipes the JSON tool input into `./check-sql.sh`.
If `grep` spots `DROP`, `TRUNCATE`, `rm -rf`, or `push --force`, the script returns **`exit 2`**.
In the Copilot harness: **`Exit 0` = allow, `Exit 2` = SHUT IT DOWN!** The tool call is blocked before it ever reaches the shell or database—and when the session ends, `Stop` automatically runs `./scan-secrets.sh`. Deterministic safety around probabilistic AI!
<!-- endnote -->
