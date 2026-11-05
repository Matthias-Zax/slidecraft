---
title: "The Restaurant Harness Pyramid"
subtitle: "If you're not the model, you're the harness"
layout: single
chapter: "2. Deep Dive: Context & Prompts"
footer: "Source: LangChain & Martin Fowler • Harness Engineering • © by Matthias Zax"
tags: ["deep-dive", "harness-pyramid", "context-engineering"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%; align-items: center;">
  <div class="mz-layout-header" style="font-size: 44px; text-align: center; margin-bottom: 14px;">
    The Restaurant <span style="color: #0070c0;">Harness Pyramid</span>
  </div>

  <div class="mz-img-placeholder" style="width: 100%; flex: 1;">
    <span class="ph-badge">🖼️ LAYOUT 12: CENTERED DIAGRAM / SCREENSHOT (1104×480)</span>
    <div class="ph-title">3-Tier Harness Pyramid: [TOP] YOUR PROMPT (.prompt.md Order Ticket) → [MIDDLE] OUTER HARNESS: copilot-instructions.md, .agent.md, SKILL.md, mcp.json, hooks.json (Your Markdown Brigade) → [BASE] INNER HARNESS: Model, System Prompt, Loop, Built-in Tools (Stoves & Knives)</div>
    <div class="ph-search">Search / Prompt: "clean high-contrast 3-layer pyramid infographic for AI Agent Harness: Top tier in neon yellow 'YOUR PROMPT (.prompt.md Order Ticket)', Middle tier in green/teal 'OUTER HARNESS (instructions.md, .agent.md, SKILL.md, mcp.json, hooks.json)', Bottom tier in steel gray 'INNER HARNESS (Model, Stoves & Knives)'"</div>
    <div class="ph-emotion">Target Emotion: "Aha!" moment — every layer of the Outer Harness is just a Markdown/JSON file we control!</div>
  </div>
</div>

<!-- note -->
[STAGE: Walk over to the screen and trace the pyramid from bottom to top with your hand]
Before Gordon Ramsay walks into our kitchen, let's look at the blueprint of the restaurant: **The Harness Pyramid**.
As LangChain famously put it: *"If you're not the model, you're the harness."*
At the bottom is the **Inner Harness**—the stoves, ovens, knives, and core agent loop built into VS Code and GitHub Copilot. You rent that; you don't touch it.
[STAGE: Point to the middle and top tiers]
Above that sits the **Outer Harness** and **Your Prompt** at the apex! And here is the magic of modern Context Engineering: **every single layer you control is just a Markdown file in your repository!**
When any layer is missing, you get a *Kitchen Nightmare*. Let's bring in Chef Ramsay for Nightmare #1!
<!-- endnote -->
