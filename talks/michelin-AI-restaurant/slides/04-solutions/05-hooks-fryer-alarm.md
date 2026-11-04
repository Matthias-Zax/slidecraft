---
title: "Exit Code 2: The Fryer Alarm Never Sleeps"
subtitle: "Deterministic lifecycle hooks in .github/hooks/hooks.json"
layout: split-2col
chapter: "4. Solutions"
footer: "Module 08: Copilot Hooks • Exit 0 = Allow • Exit 2 = Block • © by Matthias Zax"
tags: ["solutions", "hooks", "safety"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 07: CASE STUDY / INCIDENT PHOTO (600×720)</span>
  <div class="ph-title">Overeager robot chef reaching for a glowing red deep-fryer button labeled `DROP TABLE transactions;`, stopped mid-air by an automatic steel safety cage (`PreToolUse: exit 2`)</div>
  <div class="ph-search">Search / Prompt: "funny dramatic kitchen scene: robot chef reaching for a giant red button labeled 'DROP TABLE', stopped mid-air by a glowing steel safety cage and red siren labeled 'EXIT 2 BLOCKED', 600x720"</div>
  <div class="ph-emotion">Target Emotion: Big laugh & relief ("Deterministic safety beats polite prompting!")</div>
</div>

<div class="mz-left-stage">
  <div class="mz-mega-number" style="color: #67d0ab;">
    Exit Code 2
  </div>
  <div class="mz-statement" style="font-size: 38px; margin-top: 10px;">
    PreToolUse Hook
  </div>
  <ul class="mz-keyword-list" style="margin-top: 22px;">
    <li>.github/hooks/hooks.json</li>
    <li>Blocks DROP TABLE</li>
    <li class="mz-arrow">=&gt; Fryer alarm never sleeps!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Point at the giant teal "Exit Code 2" on the left, then act out a chef reaching for a button and getting stopped by an invisible wall]
And Fist #4—my personal favorite for Continuous Delivery: **Copilot Hooks (`.github/hooks/hooks.json`)!**
Our kitchen now has specialist chefs, knife techniques, and fresh suppliers. **But who makes sure nobody burns the restaurant down?**
Remember: instructions and prompts are *probabilistic*. An eager agent writing a database migration might still think: *"Hey, the fastest way to fix this schema is `DROP TABLE transactions;`!"*
CLICK: With **`.github/hooks/hooks.json`**, you wire deterministic shell scripts around lifecycle events like `SessionStart`, `PreToolUse`, and `Stop`.
CLICK: Before the chef touches the deep fryer, `PreToolUse` pipes the JSON tool input into `./check-sql.sh`. If `grep -iq "DROP"` matches—or `git push --force`, or `rm -rf`—the script returns **`Exit Code 2`**.
CLICK: [STAGE: Slam one palm against the other like a steel gate shutting] Boom! The harness blocks the tool call before it ever runs! `Exit 0` = allow, `Exit 2` = block. The fryer alarm never sleeps!
<!-- endnote -->
