---
title: "Nightmare #1: IT'S RAW!"
subtitle: "Default AI doesn't know your architecture, conventions, or broken Oven #3"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "Kitchen Nightmare #1 • Zero Repo Context or 500 Lines of Fluff • © by Matthias Zax"
tags: ["deep-dive", "ramsay-nightmare", "instructions"]
---

<div style="position: absolute; top: 0; right: 0; width: 600px; height: 720px; background: #0d1117; border-left: 5px solid #cc0000; display: flex; align-items: center; justify-content: center; padding: 24px; z-index: 1;">
  <img src="assets/gordon_it_is_raw.jpg" alt="Gordon Ramsay IT'S RAW" style="width: 100%; max-height: 640px; height: auto; object-fit: contain; border-radius: 8px; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.6);" />
</div>

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 44px;">
    “IT’S <span class="accent-red">RAW!</span><br>Wrong Tech Stack!”
  </div>
  <ul class="mz-keyword-list" style="margin-top: 20px;">
    <li>RxJS in a Signals Repo</li>
    <li>Calls Legacy API Directly</li>
    <li>500 Lines of Obvious Fluff</li>
    <li class="mz-arrow">=&gt; Zero Repo Context!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Slam your hand on an imaginary counter and do your best Gordon Ramsay impression]
*Kitchen Nightmare #1!* You open a fresh repo, ask the agent to build a component, and what comes out of the oven?
**"IT'S RAW!"**
The agent writes RxJS `BehaviorSubject`s when your team migrated to Angular Signals six months ago! It calls the deprecated `payments-v1` endpoint directly! Or worse—someone wrote a 500-line instruction file saying *"Use TypeScript, write clean code, use camelCase"*—telling the chef that pizza has dough while forgetting to mention how the oven works!
How do we fix Nightmare #1 with one Markdown file?
<!-- endnote -->
