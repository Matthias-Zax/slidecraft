---
title: "Why Context Engineering? Context Rot!"
subtitle: "Ad-hoc chat fills the window with noise — the model forgets what matters"
layout: single
chapter: "2. The Problem"
footer: "Context Rot Study: https://research.trychroma.com/context-rot • © by Matthias Zax"
tags: ["problems", "context-rot", "why-context-engineering"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%; align-items: center; justify-content: center;">
  <div class="mz-layout-header" style="font-size: 44px; text-align: center; margin-bottom: 10px;">
    Why Context Engineering? <span style="color: #cc0000;">Context Rot!</span>
  </div>

  <img src="assets/context-rot-problem-2026.png" alt="Context Rot Curve" style="max-width: 1020px; max-height: 445px; width: auto; height: auto; object-fit: contain; border-radius: 8px;" />

  <div style="margin-top: 12px; font-family: var(--font-display); font-size: 24px; font-weight: 700; color: #0f172a;">
    More chat = more noise = the AI forgets what matters.
  </div>
</div>

<!-- note -->
[STAGE: Walk over to the chart and point at the downward curve — keep this to 30 seconds]
I won't bore you with the deep academic math here—just look at this one curve from Chroma.
When you throw everything into one long ad-hoc chat—stack traces, wishes, old fixes—accuracy drops off a cliff. That's **Context Rot**.
[STAGE: Turn back to the audience]
More chat does not mean better results. More chat means more noise. And **that** is the exact reason why we don't just teach "prompting"—we teach **Context Engineering**, and why we build the **Context Pyramid**.
<!-- endnote -->
