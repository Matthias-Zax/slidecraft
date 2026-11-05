---
title: "The Fix: Exit Code 2 (.github/hooks/hooks.json)"
subtitle: "Deterministic PreToolUse & Stop lifecycle hooks that block danger before it runs"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "Fix #7 • .github/hooks/hooks.json • Exit 0 = Allow • Exit 2 = Block • © by Matthias Zax"
tags: ["solutions", "md-fix", "hooks", "safety"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 07: CASE STUDY / INCIDENT PHOTO (600×720)</span>
  <div class="ph-title">Automatic steel safety cage slamming shut over the `DROP TABLE` fryer button (`PreToolUse: check-sql.sh -> exit 2`) while Gordon Ramsay nods in approval</div>
  <div class="ph-search">Search / Prompt: "robot chef hand blocked from pressing red 'DROP TABLE' button by a glowing steel safety shield labeled '.github/hooks/hooks.json EXIT CODE 2', Gordon Ramsay nodding with thumbs up, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Relief & engineering confidence — deterministic guardrails around probabilistic agents</div>
</div>

<div class="mz-left-stage">
  <div class="mz-mega-number" style="color: #67d0ab;">
    Exit Code 2
  </div>
  <div class="mz-statement" style="font-size: 38px; margin-top: 10px;">
    .github/hooks/hooks.json
  </div>
  <ul class="mz-keyword-list" style="margin-top: 22px;">
    <li>PreToolUse &amp; Stop</li>
    <li>Blocks DROP TABLE</li>
    <li class="mz-arrow">=&gt; Fryer alarm never sleeps!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Slam one palm against the other like an automatic steel shutter locking the fryer]
Here is **Fix #7**: `.github/hooks/hooks.json`!
Hooks are the **deterministic** outer shell of your harness—they fire on lifecycle events regardless of which chef is cooking:
CLICK: **`SessionStart`, `PreToolUse`, `PostToolUse`, and `Stop`** — configured right inside `.github/hooks/hooks.json`.
CLICK: Before the agent executes any terminal or SQL tool, `PreToolUse` pipes the JSON payload into `./check-sql.sh`. If `grep -iq "DROP"`—or `git push --force`, or `rm -rf`—matches, the script exits with **`Exit Code 2`**!
CLICK: `Exit 0` = allow, `Exit 2` = **SHUT IT DOWN!** The harness blocks the tool call before it ever touches your database, and on `Stop`, a secrets scanner checks every modified file before the shift ends. The fryer alarm never sleeps!
<!-- endnote -->
