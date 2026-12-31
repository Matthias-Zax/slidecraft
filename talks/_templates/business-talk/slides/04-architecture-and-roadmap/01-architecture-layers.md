---
title: "[Biz Layout 07] Architecture & Capability Layers"
subtitle: "End-to-end platform stack and ownership boundaries"
layout: single
chapter: "4. Architecture & Roadmap"
footer: "Reference Architecture Stack"
tags: ["business", "architecture", "layers"]
---

<div class="biz-stage">
  <div class="biz-header">
    <span class="biz-eyebrow">Target Architecture</span>
    <h1 class="biz-title">Three-Layer Architecture Separates Policy Rules from Team Workflows</h1>
    <div class="biz-subtitle">Clear contracts between IT Risk policy, Guild reusable tooling, and product repositories</div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 12px; flex: 1; justify-content: center;">
    <div class="biz-card navy" style="padding: 14px 20px;">
      <div class="biz-card-title">Layer 1: Product Delivery Teams (14 Squads) <span class="biz-badge">Consumers</span></div>
      <div style="font-size: 15.5px; color: var(--text-dim);">
        Import versioned pipeline workflows &amp; AI skills in 10 lines of YAML; retain full control over service code and release cadence.
      </div>
    </div>

    <div class="biz-card teal" style="padding: 14px 20px;">
      <div class="biz-card-title">Layer 2: Engineering Guild Shared Harness <span class="biz-badge green">Enablers</span></div>
      <div style="font-size: 15.5px; color: var(--text-dim);">
        <strong>Golden Docker Base</strong> • <strong>PDLC SBOM &amp; Security Skills</strong> • <strong>ASA Operator</strong> • <strong>Automated Evidence Emitter</strong>
      </div>
    </div>

    <div class="biz-card amber" style="padding: 14px 20px;">
      <div class="biz-card-title">Layer 3: Governance, Security &amp; Common IT Ground <span class="biz-badge amber">Policy</span></div>
      <div style="font-size: 15.5px; color: var(--text-dim);">
        Define machine-readable ADRs, control thresholds, and audit retention schemas — zero manual PR micromanagement.
      </div>
    </div>
  </div>

  <div class="biz-takeaway">
    <strong>Architectural Decoupling:</strong> Policy updates propagate via versioned templates rather than 14 separate team rewrites.
  </div>
</div>

<!-- note -->
[STAGE: Trace from bottom Layer 3 up to Layer 1 with your hand.]
Notice how cleanly responsibilities separate across three layers. Risk and Architecture define the "what" at the bottom; the Engineering Guild packages the "how" as reusable base images and skills in the middle; and product squads consume them in minutes at the top.
<!-- endnote -->
