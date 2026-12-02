---
title: "One alert. Eight systems."
layout: split-2col
chapter: "1. Hook"
footer: "Raiffeisen Bank International | Agents in Ops"
tags: ["hook", "on-call"]
---

<div style="display:grid; grid-template-columns: 0.9fr 1.1fr; gap: 48px; align-items:center; height:100%;">
  <h1 style="font:700 56px/1.05 var(--font-display); color:var(--rbi-charcoal); margin:0;">One alert.<br><span style="font-size:106px; color:var(--rbi-green-dark);">Eight</span><br>systems.</h1>
  <svg viewBox="0 0 520 420" role="img" aria-label="An on-call engineer surrounded by eight screens" style="width:100%; max-height:420px;">
    <circle cx="262" cy="217" r="177" fill="var(--rbi-warm-gray)"/>
    <g fill="var(--rbi-white)" stroke="var(--rbi-charcoal)" stroke-width="4">
      <rect x="30" y="58" width="103" height="70" rx="10"/><rect x="150" y="37" width="103" height="70" rx="10"/><rect x="269" y="37" width="103" height="70" rx="10"/><rect x="389" y="58" width="103" height="70" rx="10"/>
      <rect x="20" y="157" width="103" height="70" rx="10"/><rect x="399" y="157" width="103" height="70" rx="10"/><rect x="37" y="256" width="103" height="70" rx="10"/><rect x="381" y="256" width="103" height="70" rx="10"/>
    </g>
    <path d="M48 103l20-13 16 11 19-25 12 16m54-20h62m57 0h63m56 29h65M39 194h64m315 0h65M56 293h63m280 0h65" fill="none" stroke="var(--rbi-green-mid)" stroke-width="5" stroke-linecap="round"/>
    <path d="M157 375q0-83 103-83t103 83z" fill="var(--rbi-green-dark)"/>
    <circle cx="260" cy="250" r="52" fill="var(--rbi-amber)"/>
    <path d="M209 238v-8a51 51 0 0 1 101-3q-31 1-51-20-18 25-50 31z" fill="var(--rbi-charcoal)"/>
    <path d="M234 237h7m38 0h7m-37 34q11-10 22 0" fill="none" stroke="var(--rbi-charcoal)" stroke-width="7" stroke-linecap="round"/>
    <path d="M219 327h82l-8 44h-66z" fill="var(--rbi-yellow)"/>
  </svg>
</div>

<!-- note -->
[STAGE: Hold up one finger, then mime opening tabs. Aim for 2 minutes.]

One alert. I open Grafana for impact and OpenShift for workload events. I check Mercury for runtime context. I chase changes through GitHub, Kargo, and Argo, then look for an incident in Jira and a runbook in Confluence. By the time I find something useful, I'm trying to remember which timestamp I saw where.

[STAGE: Ask for a show of hands. Leave a beat for the response.]
Who's lost the original alert in their own tabs?

If the error looks unfamiliar, I search Google and Stack Overflow for general clues, without copying internal logs or identifiers into public tools. I may find a useful idea there. I still have to test it against our system.

CLICK: Advance to the manual timeline, then pause.
<!-- endnote -->
