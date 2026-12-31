---
title: "Your OpenCode Kitchen in Git"
subtitle: "AGENTS.md, commands, custom agents, skills, MCP, and hooks — portable and owned"
layout: split-2col
chapter: "3. Context Engineering"
footer: "Context Pyramid Layers • OpenCode & AGENTS.md in Git"
tags: ["build", "opencode", "agents-md", "context-pyramid"]
---

<div style="display: grid; grid-template-columns: 1fr 1.15fr; gap: 44px; align-items: center; height: 100%; width: 100%;">
  <div style="background: #0f172a; border-left: 8px solid #4ade80; border-radius: 12px; padding: 28px 32px; font-family: var(--font-mono); font-size: 20px; line-height: 1.85; color: #e2e8f0; box-shadow: 0 12px 28px rgba(15, 23, 42, 0.16);">
    <div style="color: #4ade80; font-weight: 700;">AGENTS.md <span style="color: #94a3b8; font-weight: 400;">← House Rules</span></div>
    <div style="color: #38bdf8; font-weight: 700;">opencode.json <span style="color: #94a3b8; font-weight: 400;">← Grafana MCP</span></div>
    <div style="color: #fbbf24; font-weight: 700;">.opencode/</div>
    <div>├── <span style="color: #fde047;">commands/</span> <span style="color: #94a3b8;">(rca.md)</span></div>
    <div>├── <span style="color: #4ade80;">agents/</span> <span style="color: #94a3b8;">(sre.md)</span></div>
    <div>├── <span style="color: #fbbf24;">skills/</span> <span style="color: #94a3b8;">(analyze-logs/SKILL.md)</span></div>
    <div>└── <span style="color: #f87171;">hooks/</span> <span style="color: #94a3b8;">(safety-guard.ts)</span></div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 14px;">
    <div style="font-family: var(--font-tech); font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2e8540;">
      Complete Franchise Manual
    </div>
    <div class="mz-statement" style="font-size: 42px; line-height: 1.15; margin-bottom: 4px;">
      Your Kitchen in <span class="accent-green">Git</span>
    </div>
    <div style="background: #fefce8; border-left: 6px solid #eab308; padding: 12px 18px; border-radius: 8px; font-family: var(--font-tech); font-size: 20px; font-weight: 700; color: #854d0e;">
      ① Ticket &amp; House Rules (<code>commands/</code>, <code>AGENTS.md</code>)
    </div>
    <div style="background: #f0fdf4; border-left: 6px solid #2e8540; padding: 12px 18px; border-radius: 8px; font-family: var(--font-tech); font-size: 20px; font-weight: 700; color: #166534;">
      ② Brigade &amp; Recipes (<code>agents/</code>, <code>skills/</code>)
    </div>
    <div style="background: #f8fafc; border-left: 6px solid #0f172a; padding: 12px 18px; border-radius: 8px; font-family: var(--font-tech); font-size: 20px; font-weight: 700; color: #0f172a;">
      ③ Pantry (<code>Grafana MCP</code>)
    </div>
    <div style="background: #fef2f2; border-left: 6px solid #cc0000; padding: 12px 18px; border-radius: 8px; font-family: var(--font-tech); font-size: 20px; font-weight: 700; color: #991b1b;">
      ④ Fire Safety (<code>hooks/</code>)
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Pause, gesture to the full OpenCode folder tree on the left]
And here is what that entire kitchen looks like in Git—portable, open, and tool-friendly with **OpenCode** and `AGENTS.md`:
Reusable `/rca` tickets, specialized SRE agents, log-analysis skills, live Grafana MCP, and deterministic safety hooks.
[STAGE: Look straight at the audience — clean handover to Act 4]
Great. So now we know **what** we train. The real question is: **how do we roll this out across an entire company?**
<!-- endnote -->
