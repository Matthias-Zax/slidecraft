---
title: "DevOps in the age of GenAI"
layout: title
chapter: "1. Hook"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["cover", "on-call", "agents"]
---

<div style="position: absolute; inset: 84px 0 52px; display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 48px; padding: 48px 80px; background: var(--rbi-green-dark); color: var(--rbi-white);">
  <h1 style="margin: 0; font: 700 64px/1.1 var(--font-display); color: var(--rbi-white);">DevOps in the<br>age of <span style="color: var(--rbi-yellow);">GenAI</span></h1>
  <svg viewBox="0 0 540 400" role="img" aria-label="Separate browser windows connect into one incident investigation workflow" style="width:100%; max-height:390px;">
    <circle cx="270" cy="200" r="174" fill="var(--rbi-green-mid)"/>
    <path d="M158 112h46q25 0 25 25v63m-71 0h163m-163 88h46q25 0 25-25v-63m148 0h41v-70m0 70v70" fill="none" stroke="var(--rbi-white)" stroke-width="5"/>
    <g fill="var(--rbi-warm-gray)" stroke="var(--rbi-charcoal)" stroke-width="4">
      <rect x="42" y="77" width="116" height="70" rx="9"/><rect x="42" y="165" width="116" height="70" rx="9"/><rect x="42" y="253" width="116" height="70" rx="9"/>
      <rect x="384" y="61" width="104" height="69" rx="9"/><rect x="384" y="270" width="104" height="69" rx="9"/>
    </g>
    <path d="M64 114h69m-69 86h69m-69 87h69m272-189h59m-59 206h59" stroke="var(--rbi-green-dark)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="294" cy="200" r="52" fill="var(--rbi-yellow)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
    <path d="M270 201h48m-15-15 15 15-15 15" fill="none" stroke="var(--rbi-charcoal)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <div aria-hidden="true" style="position: absolute; right: 0; bottom: 0; width: 95px; height: 95px; border-radius: 100% 0 0 0; background: var(--rbi-yellow);"></div>
</div>

<!-- note -->
[STAGE: Walk to center and pause. Allow about 2 minutes, including the opening question.]

I'm on call. A product alert fires, and somewhere in OpenShift a pod is dying. Before anyone asks me for the root cause, I have a more immediate question: what actually happened? Who's had to answer that while the alert was still firing?

[STAGE: Leave a beat for hands. Gesture to the windows on the left.]
I want to run the same incident twice. First, the way I've done it by hand: open the systems, search for clues, test a few theories. Then I'll replay it with an investigation I taught agents to run.

The difference isn't just that I get an answer faster. It's that part of my job has changed. I can build the investigation instead of doing every step from scratch.

CLICK: Advance to "One alert. Eight systems." Pause a beat before speaking.
<!-- endnote -->
