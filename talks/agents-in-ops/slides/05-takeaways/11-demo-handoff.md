---
title: "Same incident. Now watch the agents."
layout: single
chapter: "5. Takeaway & Demo"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["demo", "pod-loss"]
---

<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:22px; height:100%;">
  <h1 class="mz-layout-header" style="font-size:52px; margin:0;">Same incident. Now watch the agents.</h1>
  <svg viewBox="0 0 980 310" role="img" aria-label="A lost pod leads to an incident dashboard and a draft GitHub pull request" style="width:100%; max-height:330px;">
    <rect x="8" y="12" width="964" height="286" rx="24" fill="var(--rbi-warm-gray)"/>
    <rect x="73" y="82" width="171" height="150" rx="16" stroke="var(--rbi-charcoal)" stroke-width="5" stroke-dasharray="12 10" fill="none"/>
    <path d="M133 133l50 50m0-50-50 50" stroke="var(--rbi-charcoal)" stroke-width="7" stroke-linecap="round"/>
    <path d="M280 157h114m-18-17 18 17-18 17" fill="none" stroke="var(--rbi-green-dark)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="415" y="82" width="213" height="150" rx="15" fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
    <path d="M443 115v89h155m-150-29 33-4 33 2 30-42 37 26m70 0h62m-18-17 18 17-18 17" stroke="var(--rbi-green-dark)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="735" y="82" width="171" height="150" rx="15" fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="4"/>
    <rect x="757" y="103" width="79" height="24" rx="12" fill="var(--rbi-yellow)"/>
    <path d="M757 152h124m-124 24h90m-90 24h112" fill="none" stroke="var(--rbi-green-dark)" stroke-width="5" stroke-linecap="round"/>
  </svg>
</div>

<!-- note -->
[STAGE: Face the room, then move toward the demo keyboard. Aim for 1 minute before switching.]

Let's replay it. A pod dies in the isolated product environment. Instead of opening eight tabs, I'll let the configured alert start the investigation. If the trigger doesn't fire, I'll start the same workflow with a prompt and say that's what I'm doing.

We'll open the dashboard, check the elapsed time, and follow a claim back to its source. Then we'll open the draft pull request and check whether the proposed fix actually follows from that evidence.

[STAGE: Switch to the demo workspace. Show the alert, dashboard, and then the draft PR. Do not merge or deploy.]
If the run doesn't produce a justified draft, say why and show the prepared example from rehearsal, labeled as such. A missing draft is better than a fix we can't explain.
<!-- endnote -->
