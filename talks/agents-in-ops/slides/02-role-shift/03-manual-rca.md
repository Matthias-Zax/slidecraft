---
title: "Clues are not a root cause."
layout: single
chapter: "2. The Role Shift"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["evidence", "timeline"]
---

<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:20px;">
  <h1 class="mz-layout-header" style="font-size:50px; margin:0;">Clues are not a root cause.</h1>
  <svg viewBox="0 0 1000 340" role="img" aria-label="Eight evidence sources converge into one timeline; a yellow marker identifies the alert" style="width:100%; max-height:340px;">
    <rect x="10" y="14" width="980" height="312" rx="24" fill="var(--rbi-warm-gray)"/>
    <path d="M115 92Q115 200 171 243M225 92Q225 207 263 243M335 92Q335 200 364 243M445 92Q445 201 457 243M555 92Q555 201 554 243M665 92Q665 201 650 243M775 92Q775 201 744 243M885 92Q885 201 844 243" fill="none" stroke="var(--rbi-green-mid)" stroke-width="3"/>
    <path d="M103 243h790" stroke="var(--rbi-charcoal)" stroke-width="6" stroke-linecap="round"/>
    <g fill="var(--rbi-green-dark)">
      <circle cx="115" cy="92" r="16"/><circle cx="225" cy="92" r="16"/><circle cx="335" cy="92" r="16"/><circle cx="445" cy="92" r="16"/><circle cx="555" cy="92" r="16"/><circle cx="665" cy="92" r="16"/><circle cx="775" cy="92" r="16"/><circle cx="885" cy="92" r="16"/>
    </g>
    <path d="M457 221l22 22-22 22-22-22z" fill="var(--rbi-yellow)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
  </svg>
</div>

<!-- note -->
[STAGE: Point to the yellow diamond. Aim for 2 minutes.]

Here's what I'm doing with those tabs: building a timeline by hand for the affected service and environment. I note what I observed, when it happened, and where I saw it. On a second list, I write the explanations I still have to test.

A search result suggests the deployment is to blame. But a merge, a promotion, and a sync are different events. If Argo shows the sync happened after the first pod failure, that sync can't explain the initial failure. Now I can rule something out and focus on the workload evidence.

[STAGE: Pause at the alert marker.]
The dying pod is an observation. Why it died, and what users experienced, are separate questions. That distinction is what I want to teach the workflow.

CLICK: Show the role shift.
<!-- endnote -->
