---
title: "[Biz Layout 05] Current Pain vs. Target Operating Model"
subtitle: "Side-by-side structured comparison of operating states"
layout: split-2col
chapter: "3. Analysis & Options"
footer: "Operating Model Shift"
tags: ["business", "comparison", "target-state"]
---

<div class="biz-stage">
  <div class="biz-header">
    <span class="biz-eyebrow">Operating Model</span>
    <h1 class="biz-title">Moving from Manual Gatekeeping to Self-Service Guardrails</h1>
    <div class="biz-subtitle">Replacing late ticket handoffs with automated Day-1 engineering defaults</div>
  </div>

  <div class="biz-grid-2">
    <div class="biz-card red">
      <div class="biz-card-title">Today: Manual Gatekeeping <span class="biz-badge red">Friction</span></div>
      <ul class="biz-list">
        <li><strong>Ticket-Driven Sign-Off:</strong> Engineers wait days for manual checklist review before release.</li>
        <li><strong>Bespoke Pipelines:</strong> Every team solves logging, SBOM, and security scans from scratch.</li>
        <li><strong>Tribal Knowledge:</strong> Architecture rules live in scattered Confluence pages.</li>
        <li><strong>Unpredictable Audits:</strong> Evidence reconstruction pulls senior devs off sprint work.</li>
      </ul>
    </div>

    <div class="biz-card green">
      <div class="biz-card-title">Target: Automated Guardrails <span class="biz-badge green">Target State</span></div>
      <ul class="biz-list">
        <li><strong>Zero-Touch Evidence:</strong> Every green pipeline run archives signed compliance artifacts.</li>
        <li><strong>Paved-Road Templates:</strong> Shared base images and CI skills maintained by the Guild.</li>
        <li><strong>Executable ADRs:</strong> Common IT Ground decisions validated automatically in PRs.</li>
        <li><strong>Continuous Auditability:</strong> Risk &amp; Security inspect live dashboards anytime.</li>
      </ul>
    </div>
  </div>

  <div class="biz-takeaway">
    <strong>Key Principle:</strong> Make the compliant path the easiest, fastest path for every developer.
  </div>
</div>

<!-- note -->
[STAGE: Contrast the left column with open-palm tension, then step right as you describe the paved road.]
Here is the shift in plain terms. On the left, compliance happens at the very end via tickets and spreadsheets—which frustrates both developers and reviewers. On the right, compliance is baked into the paved road so doing the right thing takes zero extra effort.
<!-- endnote -->
