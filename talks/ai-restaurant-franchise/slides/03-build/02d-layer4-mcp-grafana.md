---
title: "Layer 4: MCP = Live Grafana Connector"
subtitle: "Connecting OpenCode directly to live observability data"
layout: split-2col
chapter: "3. Context Engineering"
footer: "Context Pyramid • Layer 4: MCP (Grafana)"
tags: ["build", "pyramid", "opencode", "mcp", "grafana"]
---

<div style="display: grid; grid-template-columns: 0.72fr 1.28fr; gap: 36px; align-items: center; height: 100%; width: 100%;">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%;">
    <div style="width: 38%; height: 42px; background: #fef9c3; border: 3px solid #eab308; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #854d0e;">Ticket</div>
    <div style="width: 50%; height: 42px; background: #f8fafc; border: 2px solid #cbd5e1; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #64748b; opacity: 0.28;">5. Hooks</div>
    <div style="width: 62%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d; box-shadow: 0 4px 12px rgba(46, 133, 64, 0.25);">4. MCP</div>
    <div style="width: 74%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">3. Skill</div>
    <div style="width: 86%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">2. Agent</div>
    <div style="width: 100%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">1. Domain</div>
    <div style="width: 100%; height: 38px; background: #e2e8f0; border: 2px solid #64748b; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-tech); font-weight: 700; font-size: 14px; color: #334155; margin-top: 4px;">InnerHarness (OpenCode)</div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 14px;">
    <div style="font-family: var(--font-tech); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2e8540;">
      Layer 4 of 5 (Outer Harness) • MCP (Live Connectors)
    </div>
    <div class="mz-statement" style="font-size: 38px; line-height: 1.15;">
      Fresh Pantry → <span class="accent-green">Grafana MCP</span>
    </div>
    <div style="background: #fefce8; border-left: 6px solid #eab308; padding: 10px 16px; border-radius: 8px; font-family: var(--font-tech); font-size: 18px; font-weight: 700; color: #713f12;">
      Kitchen: Direct pipeline to fresh ingredients — no copy-pasting
    </div>
    <pre style="background: #0f172a; color: #e2e8f0; border-left: 6px solid #4ade80; border-radius: 10px; padding: 18px 22px; font-family: var(--font-mono); font-size: 17px; line-height: 1.5; margin: 0; overflow: hidden;"><span style="color: #4ade80; font-weight: 700;">// opencode.json</span>
{
  <span style="color: #38bdf8;">"mcp"</span>: {
    <span style="color: #fbbf24;">"grafana"</span>: {
      "type": "remote",
      "url": "https://grafana.internal/mcp",
      "enabled": <span style="color: #4ade80;">true</span>
    }
  }
}</pre>
  </div>
</div>

<!-- note -->
[STAGE: Point to Layer 4 — now 4 layers are lit]
Layer 4: **MCP**—our live pantry.
Instead of engineers copy-pasting screenshots from dashboards, `opencode.json` connects the agent directly to **Grafana** via MCP. The SRE agent queries live metrics, Loki logs, and traces in seconds.
[STAGE: Click to Layer 5]
Now—if an agent has live access to production tools, what stops it from doing something dangerous?
<!-- endnote -->
