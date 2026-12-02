---
title: "What happened? Show the evidence."
layout: single
chapter: "4. Automated Outputs"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["dashboard", "evidence"]
---

<div style="display:grid; align-content:center; height:100%; gap:20px;">
  <h1 class="mz-layout-header" style="text-align:center; font-size:50px; margin:0;">What happened? Show the evidence.</h1>
  <svg viewBox="0 0 1000 340" role="img" aria-label="Illustrative dashboard: impact graph, incident timeline, source links, and an open question" style="width:100%; max-height:350px;">
    <rect x="17" y="12" width="966" height="316" rx="22" fill="var(--rbi-warm-gray)"/>
    <g fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="3"><rect x="49" y="44" width="559" height="147" rx="12"/><rect x="49" y="208" width="559" height="85" rx="12"/><rect x="626" y="44" width="323" height="249" rx="12"/></g>
    <path d="M92 76v83h467" fill="none" stroke="var(--rbi-charcoal)" stroke-width="3"/>
    <path d="M104 139l91-2 42 1 32-48 59 7 28-14 40 56 152-1" fill="none" stroke="var(--rbi-green-dark)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M102 250h453m114-155h220m-220 35h164m-164 34h195m-195 62h152" stroke="var(--rbi-green-mid)" stroke-width="5" stroke-linecap="round"/>
    <g fill="var(--rbi-yellow)" stroke="var(--rbi-charcoal)" stroke-width="3"><circle cx="174" cy="250" r="10"/><circle cx="284" cy="250" r="10"/><circle cx="399" cy="250" r="10"/><circle cx="507" cy="250" r="10"/><circle cx="879" cy="227" r="17"/></g>
    <path d="M879 220v8m0 7h.01" stroke="var(--rbi-charcoal)" stroke-width="3" stroke-linecap="round"/>
  </svg>
</div>

<!-- note -->
[STAGE: Trace the graph, timeline, then evidence panel. Aim for 2.5 minutes.]

This is the first thing the agents give me: a dashboard I can investigate from, not a chat transcript. The mock-up shows the shape. In the demo we'll open the actual report.

At a glance I should see which service and environment were affected, whether requests or latency changed, when the pod event occurred, and which evidence supports the likely cause. I can open the links and see what the agents couldn't verify. If there isn't enough evidence for a root cause, that's what the report should say.

I'll show the actual time from trigger to first useful report in the demo. That's a measurement for this run, not a promise for every incident.

CLICK: Show the second output, the draft pull request.
<!-- endnote -->
