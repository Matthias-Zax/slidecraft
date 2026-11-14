---
title: "Context Rot!"
subtitle: "Why uncurated chat sessions & Vibe Coding collapse after ~32K tokens"
layout: single
chapter: "1. Hook & Status Quo"
footer: "Official Study: https://research.trychroma.com/context-rot • greenBELT • © by Matthias Zax"
tags: ["hook", "context-rot", "chroma"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%; align-items: center; justify-content: center;">
  <div class="mz-layout-header" style="font-size: 44px; text-align: center; margin-bottom: 10px;">
    The Hidden Culprit: <span style="color: #cc0000;">Context Rot!</span>
  </div>

  <img src="assets/context-rot-problem-2026.png" alt="Context Rot Problem 2026 (greenBELT)" style="max-width: 1020px; max-height: 455px; width: auto; height: auto; object-fit: contain; border-radius: 8px;" />

  <a href="https://research.trychroma.com/context-rot" target="_blank" rel="noopener noreferrer" style="margin-top: 10px; font-family: var(--font-tech); font-size: 16px; font-weight: 700; color: #0070c0; text-decoration: underline;">
    https://research.trychroma.com/context-rot
  </a>
</div>

<!-- note -->
[STAGE: Walk over to the screen, point at the steep downward slope on the Chroma Context Rot plot, and let the room look for 2 seconds]
The hidden culprit is **Context Rot**!
Most developers still use 2026 coding agents like a 2023 chatbot—what people call *"Vibe Coding"*: throwing every wish, stack trace, and fix into one giant chat with one unconfigured "God Agent."
Look at Chroma's Context Rot benchmark on screen: even when a model advertises a 200K or 1M context window, **reasoning accuracy drops off a cliff around 32,000 tokens—roughly 30 to 40% of your window!**
[STAGE: Step center stage and act out pinning tickets to a kitchen pass rail above your head]
Picture it like a restaurant pass rail! At Turn 2, the waiter pins Table 4: *"Pizza Margherita — STRICT ALLERGY: NO GARLIC!"* With 3 slips on the rail, the chef never misses it.
Now never clear that rail for 22 orders! Hanging next to it are 400-line stack traces, canceled soup orders, and at Turn 12 someone shouts: *"EXTRA GARLIC OIL ON TABLE 1!"* By Turn 22, Turn 2 is drowned out—and the chef poisons Table 4!
In 2026, your job is not typing boilerplate—**your job is architecting the kitchen so Context Rot never happens!**
<!-- endnote -->
