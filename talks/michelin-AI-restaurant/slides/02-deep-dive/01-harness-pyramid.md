---
title: "The Restaurant Harness Pyramid"
subtitle: "If you're not the model, you're the harness"
layout: single
chapter: "2. Deep Dive"
footer: "Source: LangChain & Martin Fowler • Harness Engineering • © by Matthias Zax"
tags: ["deep-dive", "harness-pyramid", "context-engineering"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%; align-items: center;">
  <div class="mz-layout-header" style="font-size: 44px; text-align: center; margin-bottom: 14px;">
    The Restaurant <span style="color: #0070c0;">Harness Pyramid</span>
  </div>

  <div class="mz-img-placeholder" style="width: 100%; flex: 1;">
    <span class="ph-badge">🖼️ LAYOUT 12: CENTERED DIAGRAM / SCREENSHOT (1104×480)</span>
    <div class="ph-title">3-Tier Harness Pyramid: [TOP] YOUR PROMPT (The Order Ticket) → [MIDDLE] OUTER HARNESS: Instructions, Agents, Skills, MCP, Hooks (Your Brigade & Playbooks) → [BASE] INNER HARNESS: Model, System Prompt, Loop, Built-in Tools (Pre-Installed Stoves & Knives)</div>
    <div class="ph-search">Search / Prompt: "clean high-contrast 3-layer pyramid infographic for AI Agent Harness: Top tier in neon yellow 'YOUR PROMPT (Order Ticket)', Middle tier in green/teal 'OUTER HARNESS (Instructions, Agents, Skills, MCP, Hooks)', Bottom tier in steel gray 'INNER HARNESS (Model, Stoves & Knives)'"</div>
    <div class="ph-emotion">Target Emotion: "Aha!" moment — complete mental model of what we control vs. what GitHub provides</div>
  </div>
</div>

<!-- note -->
[STAGE: Walk over to the screen and trace the pyramid from bottom to top with your hand]
So how does a Michelin restaurant actually work? There's a brilliant quote from LangChain: *"If you're not the model, you're the harness."*
Look at the base of the pyramid: **The Inner Harness**. When you open VS Code with GitHub Copilot, the kitchen hardware comes pre-installed: the stoves, the knives, the core agent loop, and the pluggable AI models. GitHub builds that—you don't touch it.
[STAGE: Point to the middle layer of the pyramid]
Above that sits the **Outer Harness**—and this is *your* job as an engineer! Your house rules (`Instructions`), your specialist chefs (`Custom Agents`), your knife techniques (`Skills`), your fresh market suppliers (`MCP`), and your deep-fryer safety alarms (`Hooks`).
[STAGE: Point to the glowing apex at the top]
And right at the very top—highest priority—sits **Your Prompt**: the specific Order Ticket for Table 7! Higher layers override lower layers, because the harness wraps each layer with an authority prefix before the model ever sees a token.
<!-- endnote -->
