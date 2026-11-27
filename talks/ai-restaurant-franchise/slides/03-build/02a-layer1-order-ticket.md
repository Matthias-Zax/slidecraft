---
title: "The Trigger: Order Ticket = Reusable Prompt"
subtitle: "Structured incident intake via OpenCode custom commands"
layout: split-2col
chapter: "3. Context Engineering"
footer: "Context Pyramid • Trigger: Order Ticket (Reusable Prompt)"
tags: ["build", "pyramid", "opencode", "commands", "prompt"]
---

<div style="display: grid; grid-template-columns: 0.72fr 1.28fr; gap: 36px; align-items: center; height: 100%; width: 100%;">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%;">
    <div style="width: 38%; height: 42px; background: #fef9c3; border: 3px solid #eab308; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #854d0e; box-shadow: 0 4px 12px rgba(234, 179, 8, 0.25);">Ticket</div>
    <div style="width: 50%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">5. Hooks</div>
    <div style="width: 62%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">4. MCP</div>
    <div style="width: 74%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">3. Skill</div>
    <div style="width: 86%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">2. Agent</div>
    <div style="width: 100%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">1. Domain</div>
    <div style="width: 100%; height: 38px; background: #e2e8f0; border: 2px solid #64748b; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-tech); font-weight: 700; font-size: 14px; color: #334155; margin-top: 4px;">InnerHarness (OpenCode)</div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 14px;">
    <div style="font-family: var(--font-tech); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #b45309;">
      The Trigger • Reusable Prompt
    </div>
    <div class="mz-statement" style="font-size: 38px; line-height: 1.15;">
      Order Ticket → <span class="accent-green">Root Cause Analysis</span>
    </div>
    <div style="background: #fefce8; border-left: 6px solid #eab308; padding: 10px 16px; border-radius: 8px; font-family: var(--font-tech); font-size: 18px; font-weight: 700; color: #713f12;">
      Kitchen: Standardized order ticket — never shouted across the room
    </div>
    <pre style="background: #0f172a; color: #e2e8f0; border-left: 6px solid #4ade80; border-radius: 10px; padding: 18px 22px; font-family: var(--font-mono); font-size: 17px; line-height: 1.5; margin: 0; overflow: hidden;"><span style="color: #4ade80; font-weight: 700;"># .opencode/commands/rca.md</span>
---
description: Run structured Root Cause Analysis
agent: sre
model: <span style="color: #38bdf8;">google/gemini-4-hydrogen</span>
---
Investigate incident: <span style="color: #fbbf24;">$ARGUMENTS</span>
1. Check recent deploys &amp; error spike
2. Correlate logs before suggesting a fix</pre>
  </div>
</div>

<!-- note -->
[STAGE: Point to the tip of the pyramid — Ticket lit in yellow]
Let's walk through the pyramid with one real engineering example: **Root Cause Analysis**.
At the very tip, we have the **Order Ticket**—the specific prompt for this run.
In a real kitchen, you don't shout vague wishes; you put a structured ticket on the rail.
In **OpenCode**, that is a **reusable prompt**—a custom command in `.opencode/commands/rca.md`. You type `/rca "Checkout throwing 500s"`, and it already routes to the right agent with your team's investigation steps.
[STAGE: Click to Layer 1 at the wide base of the Outer Harness]
But a ticket alone isn't enough—let's build the **Outer Harness** underneath it, from broad domain truth up to deterministic guardrails.
<!-- endnote -->
