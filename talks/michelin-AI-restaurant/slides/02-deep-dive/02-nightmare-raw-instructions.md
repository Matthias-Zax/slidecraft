---
title: "Nightmare #1: IT'S RAW!"
subtitle: "Default AI doesn't know your architecture, conventions, or broken Oven #3"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "Kitchen Nightmare #1 • Zero Repo Context or 500 Lines of Fluff • © by Matthias Zax"
tags: ["deep-dive", "ramsay-nightmare", "instructions"]
---

<div class="mz-img-placeholder right-bleed">
  <span class="ph-badge">🖼️ LAYOUT 05: GORDON RAMSAY NIGHTMARE #1 (600×720)</span>
  <div class="ph-title">Gordon Ramsay furious, holding up a plate of raw, unbaked TypeScript/RxJS spaghetti and yelling "IT'S RAW!" at a sheepish robot cook</div>
  <div class="ph-search">Search / Prompt: "Gordon Ramsay yelling 'IT'S RAW!' holding a plate of raw dough in a restaurant kitchen at a robot sous-chef, high contrast meme style, 600x720"</div>
  <div class="ph-emotion">Target Emotion: Big laugh — every dev who watched Copilot generate RxJS in a Signals repo feels this!</div>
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
