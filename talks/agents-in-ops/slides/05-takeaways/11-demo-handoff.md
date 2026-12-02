---
title: "What broke? How do we know?"
layout: single
chapter: "5. Takeaway & Demo"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["demo", "pod-loss"]
---

<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:22px; height:100%;">
  <h1 class="mz-layout-header" style="font-size:52px; margin:0;">What broke? How do we know?</h1>
  <svg viewBox="0 0 980 310" role="img" aria-label="Illustrative panel linking a pod event to an open question about service health" style="width:100%; max-height:330px;">
    <rect x="8" y="12" width="964" height="286" rx="24" fill="var(--rbi-warm-gray)"/>
    <rect x="73" y="82" width="171" height="150" rx="16" stroke="var(--rbi-charcoal)" stroke-width="5" stroke-dasharray="12 10" fill="none"/>
    <path d="M133 133l50 50m0-50-50 50" stroke="var(--rbi-charcoal)" stroke-width="7" stroke-linecap="round"/>
    <path d="M280 157h114m-18-17 18 17-18 17" fill="none" stroke="var(--rbi-green-dark)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="433" y="53" width="476" height="208" rx="15" fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
    <path d="M474 91v134h389m-385-39 64-2 68 2 50-65 50 42" stroke="var(--rbi-green-dark)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="794" cy="149" r="49" fill="var(--rbi-yellow)"/>
    <text x="794" y="172" text-anchor="middle" font-family="var(--font-display)" font-size="68" font-weight="700" fill="var(--rbi-charcoal)">?</text>
  </svg>
</div>

<!-- note -->
[STAGE: Face the room, then move toward the demo keyboard. Aim for 1 to 1.5 minutes before switching.]

Let's do it live. In the isolated demo environment, we'll trigger pod loss. I won't tell the agent the answer. I'll give it the affected service, environment, and time window. Then I want a timeline, links for the key claims, what it couldn't check, and the safest next step to consider.

Before we see its answer: what's the difference between a replacement pod and a recovered service? Keep that question in mind while we compare the workload events with the service metrics.

[STAGE: Switch to the prepared demo workspace. Check the baseline, show the workload event, then verify the service signal after the event.]
If service metrics never move, say so. If they return to baseline, verify recovery and explain why no extra change is needed. If they stay unhealthy, show the approved next step and how you would verify its effect. If a connector is unavailable, show the source manually and state what the agent couldn't verify.
<!-- endnote -->
