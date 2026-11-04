---
title: "Context Rot on the Ticket Rail"
subtitle: "Why 22 turns of chat history violate the garlic allergy"
layout: split-2col
chapter: "3. Analysis"
footer: "Module 02 & 07: Context Rot • Ctrl+L Sweeps the Ticket Rail • © by Matthias Zax"
tags: ["analysis", "context-rot", "ticket-rail"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Context Rot on the <span style="color: #0070c0;">Ticket Rail</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">✅ 3 Clean Slips (95% Focus)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ LEFT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Clean kitchen rail with 3 crisp sticky notes: [1] Table 4: Pizza Margherita, [2] STRICT: Gluten-free, NO garlic!, [3] Slice on wood board</div>
        <div class="ph-search">Search / Prompt: "clean stainless steel kitchen ticket rail holding exactly 3 neat yellow sticky notes, 'NO GARLIC!' highlighted in bold red, sharp focus"</div>
      </div>
    </div>

    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #cc0000;">❌ 22 Old Slips (Garlic Disaster!)</div>
      <div class="mz-img-placeholder" style="flex: 1; padding: 16px;">
        <span class="ph-badge">🖼️ RIGHT COLUMN IMAGE (500×380)</span>
        <div class="ph-title" style="font-size: 18px;">Overcrowded 4×3 wall of 22 old tickets where Turn 2 ('NO garlic!') is faded and buried under Turn 12 ('Table 1: Extra garlic oil!')</div>
        <div class="ph-search">Search / Prompt: "chaotic restaurant ticket board overflowing with 22 overlapping crumpled order slips, espresso receipts, and 'EXTRA GARLIC OIL!' note covering 'NO GARLIC'"</div>
      </div>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk from the left column to the right column, pointing first to the 3 clean slips, then to the crowded 22-slip board]
Even when you write a great Order Ticket, what happens after 15 or 20 turns in the same Copilot chat? **Context Rot!**
Look at the left side: when the shift starts, the chef has **3 clean slips** on the rail—`Table 4: Pizza Margherita`, `STRICT: NO garlic!`, `Slice on wood board`. The allergy rule gets 95% of the chef's attention. Safe dish!
[STAGE: Step over to the right column and shake your head]
Now look at the right side: **nobody ever sweeps the old tickets off the board!** By Turn 22, the rail is stuffed with a canceled mushroom soup, an oven log dump, waiter chatter, and Turn 12: *"Table 1 wants EXTRA garlic oil!"*
Because softmax attention is a zero-sum budget, Turn 2's *"NO garlic!"* fades into the background noise, the chef's eye catches Turn 12's *"Extra garlic oil!"*, and Table 4 goes to the hospital!
And don't rely on auto `/compact`—that's like throwing all 22 tickets into a blender! Instead, sweep the old slips into the bin (`Ctrl+L` / New Chat)!
<!-- endnote -->
