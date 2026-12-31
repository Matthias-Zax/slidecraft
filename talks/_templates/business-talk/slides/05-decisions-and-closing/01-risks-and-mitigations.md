---
title: "[Biz Layout 09] Key Risks, Dependencies & Mitigations"
subtitle: "Proactive risk management across capacity, tooling, and governance"
layout: table-focus
chapter: "5. Decisions & Next Steps"
footer: "Risk Register & Mitigation Controls"
tags: ["business", "risks", "governance"]
---

<div class="biz-stage">
  <div class="biz-header">
    <span class="biz-eyebrow">Risk Management</span>
    <h1 class="biz-title">Four Known Risks Have Concrete Engineering &amp; Sponsor Mitigations</h1>
    <div class="biz-subtitle">Transparently addressing capacity, platform constraints, and governance sign-off</div>
  </div>

  <table class="table-cyber" style="margin: 0; flex: 1;">
    <thead>
      <tr>
        <th style="width: 24%;">Risk / Dependency</th>
        <th style="width: 12%;">Severity</th>
        <th style="width: 44%;">Concrete Mitigation</th>
        <th style="width: 20%;">Owner</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Champion Sprint Capacity</strong></td>
        <td><span class="biz-badge red">High</span></td>
        <td>Ring-fence 1 day/sprint with explicit Product &amp; Line Management commitment.</td>
        <td>Eng Leadership</td>
      </tr>
      <tr>
        <td><strong>Over-Standardization</strong></td>
        <td><span class="biz-badge amber">Medium</span></td>
        <td>Standardize outputs (signed SBOM/logs), never force a single app framework.</td>
        <td>Guild Architects</td>
      </tr>
      <tr>
        <td><strong>Platform / Runner Restrictions</strong></td>
        <td><span class="biz-badge amber">Medium</span></td>
        <td>Validate workflow containers on restricted enterprise runners in Week 2.</td>
        <td>Workplace Lead</td>
      </tr>
      <tr>
        <td><strong>Audit Acceptance Lag</strong></td>
        <td><span class="biz-badge green">Managed</span></td>
        <td>Embed IT Risk reviewer directly in Phase 1 schema definition.</td>
        <td>Compliance Lead</td>
      </tr>
    </tbody>
  </table>

  <div class="biz-takeaway">
    <strong>Top Dependency:</strong> Ring-fenced Champion capacity is the #1 prerequisite for hitting Phase 1 dates.
  </div>
</div>

<!-- note -->
[STAGE: Pause on Row 1 and look directly at management sponsors in the room.]
Let's be candid about what could derail this. It isn't the technology—it's capacity. If Champions have to build shared guardrails at 9 PM after sprint work, momentum dies. Ring-fencing one day per sprint is our single highest-leverage mitigation.
<!-- endnote -->
