---
title: "From finding to proposed fix."
layout: single
chapter: "4. Automated Outputs"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["github", "draft-pull-request"]
---

<div style="display:grid; align-content:center; height:100%; gap:20px;">
  <h1 class="mz-layout-header" style="text-align:center; font-size:50px; margin:0;">From finding to proposed fix.</h1>
  <svg viewBox="0 0 1000 340" role="img" aria-label="Illustrative GitHub draft pull request with a linked finding and a diff for review" style="width:100%; max-height:350px;">
    <rect x="90" y="15" width="820" height="310" rx="23" fill="var(--rbi-warm-gray)"/>
    <rect x="121" y="44" width="758" height="252" rx="15" fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="3"/>
    <path d="M170 76v44m0-14q34 0 34-28" fill="none" stroke="var(--rbi-green-dark)" stroke-width="5"/>
    <g fill="var(--rbi-white)" stroke="var(--rbi-green-dark)" stroke-width="4"><circle cx="170" cy="76" r="7"/><circle cx="170" cy="120" r="7"/><circle cx="204" cy="78" r="7"/></g>
    <rect x="228" y="71" width="105" height="39" rx="19" fill="var(--rbi-yellow)"/>
    <text x="281" y="98" text-anchor="middle" font-family="var(--font-display)" font-size="24" font-weight="700" fill="var(--rbi-charcoal)">Draft</text>
    <path d="M357 91h333m-523 50h671" stroke="var(--rbi-charcoal)" stroke-width="4" stroke-linecap="round" opacity=".46"/>
    <rect x="167" y="166" width="669" height="43" rx="7" fill="var(--rbi-coral)" opacity=".34"/><rect x="167" y="218" width="669" height="43" rx="7" fill="var(--rbi-teal)" opacity=".48"/>
    <path d="M186 187h17m-17 52h17m-8-8v16m34-60h386m-386 52h450" stroke="var(--rbi-charcoal)" stroke-width="4" stroke-linecap="round"/>
  </svg>
</div>

<!-- note -->
[STAGE: Point to the Draft badge, then the diff. Aim for 2.5 minutes.]

When the evidence supports a change, the workflow carries the finding into GitHub and opens a draft pull request. It gives the reviewer the proposed diff, why it addresses the finding, a link back to the dashboard, and what still needs testing.

Opening the draft is automated. Merging and deploying it are separate decisions. I want to be able to ask: does this diff address what the evidence actually showed? If not, the draft is useful feedback for improving the investigation skill.

For the live run, we'll inspect a draft opened in the designated demo repository, not a change to production.

CLICK: Bring it back to the engineer's role.
<!-- endnote -->
