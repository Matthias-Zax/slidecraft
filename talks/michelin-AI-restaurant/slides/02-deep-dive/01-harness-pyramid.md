---
title: "The Restaurant Harness Pyramid"
subtitle: "If you're not the model, you're the harness"
layout: single
chapter: "2. Deep Dive: Context & Prompts"
footer: "Source: LangChain & Martin Fowler • Harness Engineering • © by Matthias Zax"
tags: ["deep-dive", "harness-pyramid", "context-engineering"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%; align-items: center; justify-content: center;">
  <div class="mz-layout-header" style="font-size: 42px; text-align: center; margin-bottom: 4px;">
    The Restaurant <span style="color: #0070c0;">Harness Pyramid</span>
  </div>
  <div style="font-family: var(--font-tech); font-size: 19px; color: var(--text-muted); margin-bottom: 18px; font-style: italic;">
    “If you’re not the model, you’re the harness.”
  </div>

  <div style="display: flex; flex-direction: column; align-items: center; gap: 14px; width: 100%;">
    <!-- TIER 1: TOP (58% width) -->
    <div style="width: 58%; background: #fffbeb; border: 2px solid #f59e0b; border-top: 7px solid #f59e0b; border-radius: 10px; padding: 14px 26px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);">
      <div>
        <div style="font-family: var(--font-tech); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #b45309;">🧾 Tier 1 • Waiter’s Order Ticket</div>
        <div style="font-family: var(--font-display); font-size: 26px; font-weight: 700; color: #0f172a; margin-top: 2px;">Your Prompt</div>
      </div>
      <span style="background: #fef3c7; border: 1.5px solid #d97706; border-radius: 6px; padding: 6px 14px; font-family: var(--font-mono); font-size: 17px; font-weight: 700; color: #92400e;">*.prompt.md</span>
    </div>

    <!-- TIER 2: MIDDLE HERO (82% width) -->
    <div style="width: 82%; background: #f2fbf5; border: 3px solid #2e8540; border-top: 9px solid #2e8540; border-radius: 12px; padding: 18px 28px; box-shadow: 0 12px 28px rgba(46, 133, 64, 0.16);">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <div>
          <div style="font-family: var(--font-tech); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2e8540;">👨‍🍳 Tier 2 • Your 3-Star Kitchen Brigade</div>
          <div style="font-family: var(--font-display); font-size: 30px; font-weight: 700; color: #14532d; margin-top: 2px;">Outer Harness (<code>.github/</code>)</div>
        </div>
        <span style="background: #dcfce7; color: #14532d; border: 2px solid #2e8540; border-radius: 999px; padding: 6px 16px; font-family: var(--font-display); font-size: 15px; font-weight: 700;">⭐ 100% Owned in Git</span>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
        <span style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 12px; font-family: var(--font-mono); font-size: 16px; font-weight: 700; color: #0f172a;">copilot-instructions.md</span>
        <span style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 12px; font-family: var(--font-mono); font-size: 16px; font-weight: 700; color: #0f172a;">*.agent.md</span>
        <span style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 12px; font-family: var(--font-mono); font-size: 16px; font-weight: 700; color: #0f172a;">SKILL.md</span>
        <span style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 12px; font-family: var(--font-mono); font-size: 16px; font-weight: 700; color: #0f172a;">mcp.json</span>
        <span style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 6px; padding: 6px 12px; font-family: var(--font-mono); font-size: 16px; font-weight: 700; color: #0f172a;">hooks.json</span>
      </div>
    </div>

    <!-- TIER 3: BASE (100% width) -->
    <div style="width: 100%; background: #f1f5f9; border: 2px solid #94a3b8; border-top: 7px solid #475569; border-radius: 10px; padding: 15px 28px; display: flex; align-items: center; justify-content: space-between;">
      <div>
        <div style="font-family: var(--font-tech); font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #475569;">🔥 Tier 3 • Rented Stoves, Steel &amp; Knives</div>
        <div style="font-family: var(--font-display); font-size: 25px; font-weight: 700; color: #1e293b; margin-top: 2px;">Inner Harness + Frontier Model</div>
      </div>
      <span style="font-family: var(--font-tech); font-size: 17px; font-weight: 600; color: #475569;">VS Code / OpenCode Loop • Built-In Tools • Claude / GPT</span>
    </div>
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
