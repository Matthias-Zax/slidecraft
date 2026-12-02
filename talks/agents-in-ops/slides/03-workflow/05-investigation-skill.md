---
title: "Teach the agent how to investigate."
layout: split-2col
chapter: "3. Build the Workflow"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["skills", "agents", "root-cause-analysis"]
---

<div style="display:grid; grid-template-columns:1fr 1fr; align-items:center; gap:38px; height:100%;">
  <h1 style="font:700 56px/1.12 var(--font-display); color:var(--rbi-charcoal); margin:0;">Teach the agent<br>how to <span style="color:var(--rbi-green-dark);">investigate.</span></h1>
  <svg viewBox="0 0 500 350" role="img" aria-label="A reusable investigation checklist with checked steps and one open question" style="width:100%; max-height:370px;">
    <rect x="17" y="15" width="466" height="318" rx="25" fill="var(--rbi-warm-gray)"/>
    <rect x="92" y="48" width="318" height="253" rx="14" fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
    <g fill="none" stroke="var(--rbi-green-mid)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M129 111l11 11 19-25m-30 70 11 11 19-25m-30 70 11 11 19-25"/><path d="M186 112h175m-175 56h146m-146 56h158"/></g>
    <circle cx="381" cy="266" r="25" fill="var(--rbi-yellow)"/><path d="M381 255v14m0 7h.01" stroke="var(--rbi-charcoal)" stroke-width="5" stroke-linecap="round"/>
  </svg>
</div>

<!-- note -->
[STAGE: Walk the audience down the checklist. Aim for 1.5 minutes.]

I build a custom incident agent and give it a reusable skill. The skill is our investigation method: check the service and environment, use the same time window across sources, and look at both workload behavior and what users experienced.

Then I teach it how to write the result. Link every important observation. Separate what the sources show from what we think explains it. If a data source is unavailable, say so. If the evidence doesn't support a code change, don't invent one.

The test isn't whether the output sounds convincing. It's whether another engineer can follow the same evidence and agree with the conclusion.

CLICK: Show how the agent reaches the tools.
<!-- endnote -->
