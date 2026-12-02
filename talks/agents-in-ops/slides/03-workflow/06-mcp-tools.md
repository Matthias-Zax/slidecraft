---
title: "MCP connects the tools."
layout: single
chapter: "3. Build the Workflow"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["sources", "operations"]
---

<div style="display:grid; align-content:center; height:100%; gap:20px;">
<h1 class="mz-layout-header" style="font-size:48px; margin:0; text-align:center;">MCP connects the tools.</h1>
<svg viewBox="0 0 1000 85" role="img" aria-label="One investigation workflow connects to four pairs of tools" style="width:100%; max-height:85px;"><path d="M500 20v30H125v28m375-28H375v28m125-28h125v28m-125-28h375v28" fill="none" stroke="var(--rbi-green-mid)" stroke-width="4"/><circle cx="500" cy="21" r="15" fill="var(--rbi-yellow)" stroke="var(--rbi-charcoal)" stroke-width="3"/></svg>
<div class="mz-cols-4" style="align-items:stretch; min-height:160px;">
  <div class="mz-col-card" style="justify-content:center; gap:32px;"><div aria-hidden="true" style="font-size:60px; color:var(--rbi-green-dark);">&#8767;</div><div class="mz-col-title" style="font-size:30px;">Grafana<br>OpenShift</div></div>
  <div class="mz-col-card" style="justify-content:center; gap:32px;"><div aria-hidden="true" style="font-size:60px; color:var(--rbi-green-dark);">&#8644;</div><div class="mz-col-title" style="font-size:30px;">Kargo<br>Argo</div></div>
  <div class="mz-col-card" style="justify-content:center; gap:32px;"><div aria-hidden="true" style="font-size:60px; color:var(--rbi-green-dark);">&#9678;</div><div class="mz-col-title" style="font-size:30px;">Mercury<br>GitHub</div></div>
  <div class="mz-col-card" style="justify-content:center; gap:32px;"><div aria-hidden="true" style="font-size:60px; color:var(--rbi-green-dark);">&#9636;</div><div class="mz-col-title" style="font-size:30px;">Jira<br>Confluence</div></div>
</div>
</div>

<!-- note -->
[STAGE: Trace from the workflow to the tool pairs. Aim for 2 minutes.]

The skill tells the agent what to do. Model Context Protocol, or MCP, gives it a standard way to call the tools we expose. Grafana can show the symptom and OpenShift the workload events in the same interval.

If a release is relevant, Kargo can show the promotion and Argo what actually synchronized and where. Mercury gives the agent runtime platform context. GitHub gives it change history and review context.

Jira might show a related incident or change. Confluence might give us the runbook, including when not to use it.

This is the tool landscape, not a claim that every connector is deployed or called every time. Investigation tools get scoped read access. The draft-PR step has a separate, narrowly scoped write permission in the approved repository.

CLICK: Show the two ways to start the workflow.
<!-- endnote -->
