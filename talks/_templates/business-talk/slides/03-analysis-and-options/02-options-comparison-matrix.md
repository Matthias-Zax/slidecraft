---
title: "[Biz Layout 06] Options & Decision Matrix"
subtitle: "Structured evaluation across feasibility, risk, and business impact"
layout: table-focus
chapter: "3. Analysis & Options"
footer: "Strategic Option Evaluation"
tags: ["business", "matrix", "options"]
---

<div class="biz-stage">
  <div class="biz-header">
    <span class="biz-eyebrow">Options Analysis</span>
    <h1 class="biz-title">Option C (Federated Guild Guardrails) Delivers Best Speed-to-Risk Ratio</h1>
    <div class="biz-subtitle">Evaluating three architectural governance models against delivery speed and maintenance cost</div>
  </div>

  <table class="table-cyber" style="margin: 0; flex: 1;">
    <thead>
      <tr>
        <th style="width: 22%;">Evaluation Criteria</th>
        <th style="width: 24%;">Option A: Status Quo</th>
        <th style="width: 25%;">Option B: Central Gate Team</th>
        <th style="width: 29%;">Option C: Federated Guardrails ★</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Release Lead Time</strong></td>
        <td>8+ days manual review</td>
        <td>5–10 days queue bottleneck</td>
        <td><strong>&lt; 2 hours automated check</strong></td>
      </tr>
      <tr>
        <td><strong>Headcount Needed</strong></td>
        <td>0 FTE (high hidden toil)</td>
        <td>+3 dedicated central FTEs</td>
        <td><strong>0 new FTE (Guild Champions)</strong></td>
      </tr>
      <tr>
        <td><strong>Team Autonomy</strong></td>
        <td>High, but fragmented</td>
        <td>Low — external handoffs</td>
        <td><strong>High — self-service templates</strong></td>
      </tr>
      <tr>
        <td><strong>Audit Consistency</strong></td>
        <td><span class="biz-badge red">Low</span> Manual variance</td>
        <td><span class="biz-badge amber">Medium</span> Point-in-time</td>
        <td><span class="biz-badge green">High</span> Continuous &amp; signed</td>
      </tr>
    </tbody>
  </table>

  <div class="biz-takeaway">
    <strong>Recommendation:</strong> Select Option C — avoids central-team bottlenecks while eliminating manual release toil.
  </div>
</div>

<!-- note -->
[STAGE: Briefly rule out Options A and B, then focus discussion on Option C in the right column.]
Stakeholders rightly ask: why not just hire a central compliance team? Option B shows why—central gate teams quickly become a queue bottleneck and require three new FTEs. Option C gives us uniform automated evidence while keeping ownership inside the product teams.
<!-- endnote -->
