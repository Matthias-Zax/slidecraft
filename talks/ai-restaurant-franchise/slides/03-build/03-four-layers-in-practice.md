---
title: "Inside the Pyramid: Kitchen → Product Dev"
subtitle: "Domain know-how, custom agents, on-demand skills, and deterministic guardrails"
layout: single
chapter: "3. Context Engineering"
footer: "Context Pyramid Layers • Markdown & Knowledge Bases • © by Matthias Zax"
tags: ["build", "4-cols", "context-pyramid"]
---

<div style="position: absolute; inset: 0; padding: 36px 88px 44px 88px; background-color: #0a192f; background-image: linear-gradient(rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.12) 1px, transparent 1px); background-size: 32px 32px; color: #f8fafc; display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; align-items: center;">
  <div style="background: #020617; border: 2px solid #38bdf8; border-radius: 12px; padding: 28px; font-family: var(--font-mono); font-size: 22px; line-height: 1.85; color: #e2e8f0; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);">
    <div style="color: #38bdf8; font-weight: 700;">.github/</div>
    <div>├── <span style="color: #38bdf8;">copilot-instructions.md</span></div>
    <div>├── <span style="color: #4ade80;">agents/</span> (*.agent.md)</div>
    <div>├── <span style="color: #fbbf24;">skills/</span> (SKILL.md)</div>
    <div>└── <span style="color: #f87171;">hooks.json</span></div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 18px;">
    <div style="font-family: var(--font-display); font-size: 38px; font-weight: 700; color: #ffffff;">
      Your Kitchen in <span style="color: #4ade80;">Git</span>
    </div>
    <div style="font-family: var(--font-tech); font-size: 23px; font-weight: 700; color: #38bdf8;">① Domain Know-How &amp; House Rules</div>
    <div style="font-family: var(--font-tech); font-size: 23px; font-weight: 700; color: #4ade80;">② Custom Agents (Brigade)</div>
    <div style="font-family: var(--font-tech); font-size: 23px; font-weight: 700; color: #fbbf24;">③ On-Demand Recipes (Skills)</div>
    <div style="font-family: var(--font-tech); font-size: 23px; font-weight: 700; color: #f87171;">④ Deterministic Guardrails (Hooks)</div>
  </div>
</div>

<!-- note -->
[STAGE: Walk briefly across the four columns — keep it crisp and practical]
Very briefly, what is inside that pyramid when we apply it to real product development?
CLICK: **House Rules** (`instructions.md`) — your domain know-how and standards, always loaded without repeating yourself.
CLICK: **The Brigade** (`.agent.md`) — specialized custom agents for planning, coding, or reviewing. One station, one job.
CLICK: **Recipes** (`SKILL.md`) — structured Markdown & knowledge bases loaded only when needed, so we beat Context Rot.
CLICK: **Fire Safety** (`hooks.json`) — deterministic guardrails the model cannot skip.
[STAGE: Pause, look at the audience]
Great. So now we know **what** to train. The real question is: **how do we roll this out across an entire company?**
<!-- endnote -->
