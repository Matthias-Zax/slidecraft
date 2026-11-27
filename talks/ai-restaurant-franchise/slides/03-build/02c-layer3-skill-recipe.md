---
title: "Layer 3: Skill = Chopping Tomatoes"
subtitle: "Repeatable log-file analysis loaded on demand via SKILL.md"
layout: split-2col
chapter: "3. Context Engineering"
footer: "Context Pyramid • Layer 3: Skill (SKILL.md)"
tags: ["build", "pyramid", "opencode", "skills", "logs"]
---

<div style="display: grid; grid-template-columns: 0.72fr 1.28fr; gap: 36px; align-items: center; height: 100%; width: 100%;">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%;">
    <div style="width: 38%; height: 42px; background: #fef9c3; border: 3px solid #eab308; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #854d0e;">Ticket</div>
    <div style="width: 50%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">5. Hooks</div>
    <div style="width: 62%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">4. MCP</div>
    <div style="width: 74%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d; box-shadow: 0 4px 12px rgba(46, 133, 64, 0.25);">3. Skill</div>
    <div style="width: 86%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">2. Agent</div>
    <div style="width: 100%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">1. Domain</div>
    <div style="width: 100%; height: 38px; background: #e2e8f0; border: 2px solid #64748b; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-tech); font-weight: 700; font-size: 14px; color: #334155; margin-top: 4px;">InnerHarness (OpenCode)</div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 14px;">
    <div style="font-family: var(--font-tech); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2e8540;">
      Layer 3 of 5 (Outer Harness) • Skill (On-Demand Recipe)
    </div>
    <div class="mz-statement" style="font-size: 38px; line-height: 1.15;">
      Chopping Tomatoes → <span class="accent-green">Analyze Log Files</span>
    </div>
    <div style="background: #fefce8; border-left: 6px solid #eab308; padding: 10px 16px; border-radius: 8px; font-family: var(--font-tech); font-size: 18px; font-weight: 700; color: #713f12;">
      Kitchen: Same prep technique every time — no improvising
    </div>
    <pre style="background: #0f172a; color: #e2e8f0; border-left: 6px solid #4ade80; border-radius: 10px; padding: 18px 22px; font-family: var(--font-mono); font-size: 16px; line-height: 1.45; margin: 0; overflow: hidden;"><span style="color: #4ade80; font-weight: 700;"># .opencode/skills/analyze-logs/SKILL.md</span>
---
name: <span style="color: #fbbf24;">analyze-logs</span>
description: Structured log-file RCA for 5xx spikes
---
1. Follow log pattern in <span style="color: #38bdf8;">[patterns](references/log-pattern.md)</span>
2. Parse JSON logs &amp; group by <span style="color: #38bdf8;">trace_id</span>
3. Filter ±5 min around first 500 &amp; return root cause</pre>
  </div>
</div>

<!-- note -->
[STAGE: Point to Layer 3 — Ticket, Agent, and Skill are now lit]
Layer 3: **Skills**.
In the kitchen, every cook chops tomatoes the exact same way—it's a repeatable prep recipe.
In engineering, our skill in `.opencode/skills/analyze-logs/SKILL.md` teaches the agent **how we analyze log files**: group by `trace_id`, check the 5-minute window, and extract the failing stack. Loaded on demand, zero guesswork.
[STAGE: Click to Layer 4]
But where do the live logs and metrics come from?
<!-- endnote -->
