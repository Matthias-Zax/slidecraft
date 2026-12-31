---
title: "Nightmare #7: SHUT IT DOWN!"
subtitle: "Prompts are probabilistic — an eager agent can still DROP TABLE or git push --force"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "Kitchen Nightmare #7 • Prompts ≠ Guardrails! • Photo: U.S. Air Force / DVIDS (Public Domain) • © by Matthias Zax"
tags: ["solutions", "ramsay-nightmare", "hooks", "safety"]
---

<img class="mz-right-bleed-img" src="assets/market/16-grease-fire.jpg" alt="Erupting Stove Grease Fire" />

<div class="mz-left-stage">
  <div class="mz-statement" style="font-size: 42px;">
    “You’re burning<br>the DB! <span class="accent-red">SHUT IT DOWN!”</span>
  </div>
  <ul class="mz-keyword-list" style="margin-top: 20px;">
    <li><code>DROP TABLE transactions;</code></li>
    <li><code>git push --force</code></li>
    <li>Leaked API Keys</li>
    <li class="mz-arrow">=&gt; Prompts ≠ Guardrails!</li>
  </ul>
</div>

<!-- note -->
[STAGE: Slice both hands across your neck like Gordon Ramsay shutting down service!]
*Final Kitchen Nightmare—#7!* Your agent gets stuck on a failing migration test and cheerfully decides: *"Let me fix the test by running `DROP TABLE transactions;` and `git push --force`!"*
Chef Ramsay sprints across the pass: **"YOU'RE BURNING THE DATABASE! SHUT IT DOWN!"**
Listen closely if you work in banking, healthcare, or enterprise CD: **Markdown instructions are probabilistic polite requests—they are NEVER security guardrails!** How do we put a physical steel lock on the deep fryer?
<!-- endnote -->
