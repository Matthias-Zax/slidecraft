---
title: "Problem #1: Context Rot (The 22-Turn Ticket Rail)"
subtitle: "Why quality decays after ~40% context window capacity in long chat sessions"
layout: split-2col
chapter: "1. Hook & Status Quo"
footer: "Root Cause #1: Context Rot • Quality Drops at ~40% Window Capacity (15–20 Turns) • © by Matthias Zax"
tags: ["hook", "context-rot", "ticket-rail"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Problem #1: <span style="color: #cc0000;">Context Rot</span> (Kitchen ↔ LLM Window)
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #cc0000;">🍽️ The 22-Slip Ticket Rail</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ LEFT: KITCHEN METAPHOR (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Gordon Ramsay yelling at an overflowing ticket rail with 22 old slips: Turn 2 (`STRICT: NO garlic!`) is buried under Turn 12 (`Table 1: Extra garlic oil!`)</div>
        <div class="ph-search">Search / Prompt: "Gordon Ramsay yelling at an overcrowded restaurant ticket rail with 22 greasy order slips where 'EXTRA GARLIC OIL' covers 'NO GARLIC'"</div>
      </div>
    </div>

    <div class="mz-col-card amber">
      <div class="mz-col-title" style="color: #d97706;">💻 LLM Decay Curve (~40% Full)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ RIGHT: SE REALITY (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">2026 Context Rot Decay Chart: Quality drops sharply after ~40% token capacity (15–20 turns) as stack traces, failed diffs &amp; old tool outputs pollute attention</div>
        <div class="ph-search">Search / Prompt: "clean technical chart 'Context Rot Problem 2026': reasoning accuracy curve dropping sharply after 40% context window usage due to old chat turns and stack traces"</div>
      </div>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk from the left column (the restaurant ticket rail) to the right column (the software engineering decay curve)]
**Root Cause #1 is Context Rot!**
Look at the left card: imagine a restaurant where the waiter pins Table 4's order on the rail—`Pizza Margherita, STRICT: NO garlic!`. If there are only 3 slips on the board, the chef never misses the allergy.
But what if **nobody ever removes the old tickets**? By Turn 22, the rail is stuffed with canceled soup orders, oven logs, and Turn 12: *"Table 1: EXTRA garlic oil!"* Turn 2 fades into noise, the chef grabs the garlic oil, and Table 4 goes to the hospital!
[STAGE: Point to the right card—the LLM Decay Curve]
Now look at the right card—that is **your LLM context window in VS Code**! Even if a model advertises a 200K token window, practitioner benchmarks show reasoning quality **starts decaying at ~40% capacity (after 15–20 messages)**. Old stack traces, failed debugging attempts, and giant file reads crowd out your architecture rules until the agent hallucinates!
<!-- endnote -->
