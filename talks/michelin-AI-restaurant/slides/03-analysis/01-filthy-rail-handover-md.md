---
title: "Nightmare #3: Filthy Ticket Rail! → Fix: Ctrl+L + feature.md"
subtitle: "Stop 25-turn debugging spirals — separate Planning (Window 1) from Coding (Window 2)"
layout: split-2col
chapter: "3. Analysis: Handovers & Brigade"
footer: "SE Fix #3 • Two-Window Handover • Window 2 Has ZERO Memory of Window 1! • © by Matthias Zax"
tags: ["analysis", "ramsay-nightmare", "handover"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    “Clean Your <span style="color: #cc0000;">Filthy Rail!”</span> → <span style="color: #0070c0;">Ctrl+L + feature.md</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card red">
      <div class="mz-col-title" style="color: #cc0000;">❌ 25-Turn Spiral → Sweep Pass!</div>
      <div style="flex: 1; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; background: #000000; max-height: 285px;">
        <img src="assets/market/10-kitchen-chaos.jpg" alt="Flambéing pork in the kitchen of a restaurant in Canada" style="width: 100%; flex: 1; min-height: 0; object-fit: cover;" />
        <div style="padding: 3px 8px; background: #111318; font-family: var(--font-tech); font-size: 10.5px; color: #cbd5e1; text-align: right;">
          Photo: Marc-Lautenbacher / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" style="color: #67d0ab;">CC BY-SA 4.0</a> (cropped)
        </div>
      </div>
      <div style="font-family: var(--font-display); font-size: 19.5px; font-weight: 700; color: #0070c0; text-align: center;">
        Window 1 (Plan) → <span style="color: #cc0000;">Ctrl+L</span> → Window 2 (Code)
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">✅ docs/feature-dashboard.md</div>
      <pre class="code-block" style="flex: 1; font-size: 16px; line-height: 1.52; margin-top: 8px;"><code><span class="code-dim"># Feature: FX Dashboard (Signals)
# Rule: Mock data, NO backend edit!</span>

## Phase I — Foundation (DONE)
<span class="code-hl-green">- [x] Transaction model &amp; seed</span>
<span class="code-hl-green">- [x] Signal store + Jest green</span>

## Phase II — UI (&lt;- ACTIVE)
- [x] Table + pagination
<span class="code-hl">- [ ] Account filter dropdown</span></code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Mime ripping 22 greasy tickets off the pass rail and tossing them aside, then point to the right handover file]
*Kitchen Nightmare #3!* Developers brainstorm architecture, debug stack traces, and code 6 files all inside **one polluted 25-turn chat**—until the agent breaks tests that passed ten minutes ago!
Chef Ramsay rips the slips down: **"Clean your filthy ticket rail!"**
Here is **Fix #3**: the **Two-Window Handover**!
In **Window 1**, plan only and write `docs/feature-dashboard.md` on the right. Then press **`Ctrl+L`**—wiping chat memory to zero!—and in **Window 2** say: *"Implement Phase II from `#file:docs/feature-dashboard.md` and tick `[x]` as tests turn green."* The Markdown file on the pass IS the memory!
<!-- endnote -->
