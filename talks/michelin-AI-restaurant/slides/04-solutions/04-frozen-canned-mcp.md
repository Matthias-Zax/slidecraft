---
title: "Nightmare #6: IT'S FROZEN FROM 2024! → Fix: mcp.json"
subtitle: "Stop cooking with stale training weights — wire live docs & DB schemas via MCP"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "SE Fix #6 • .vscode/mcp.json (USB-C for Context7, GitHub & PostgreSQL) • © by Matthias Zax"
tags: ["solutions", "ramsay-nightmare", "mcp"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    “It’s <span style="color: #cc0000;">FROZEN from 2024!”</span> → <span style="color: #0070c0;">.vscode/mcp.json</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card red">
      <div class="mz-col-title" style="color: #cc0000;">❌ Stale Weights = Fake APIs</div>
      <div style="flex: 1; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column; background: #000000; max-height: 330px;">
        <img src="assets/market/15-rusty-cans.jpg" alt="Tin Cans, Bodie Ghost Town 1999" style="width: 100%; flex: 1; min-height: 0; object-fit: cover;" />
        <div style="padding: 3px 8px; background: #111318; font-family: var(--font-tech); font-size: 10.5px; color: #cbd5e1; text-align: right;">
          Photo: “Tin Cans, Bodie Ghost Town 1999” by inkknife_2000 / Wikimedia, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer" style="color: #67d0ab;">CC BY-SA 2.0</a> (cropped)
        </div>
      </div>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">✅ .vscode/mcp.json (Live Market)</div>
      <pre class="code-block" style="flex: 1; font-size: 16.5px; line-height: 1.55; margin-top: 8px;"><code><span class="code-dim">// USB-C cable to live docs &amp; systems</span>
{
  "servers": {
    <span class="code-hl-green">"context7": {</span>
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    <span class="code-hl">"github": {</span>
      "command": "docker",
      "args": ["run", "-i", "github-mcp-server"]
    }
  }
}</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Point to Ramsay holding the rusty 2024 tin can on the left, then step to `.vscode/mcp.json` on the right]
*Kitchen Nightmare #6!* Chef Ramsay opens your walk-in freezer, pulls out a dusty tin can, and yells: **"IT'S FROZEN FROM 2024!"**
Without external tools, an LLM is trapped inside its training cutoff—serving deprecated Angular 16 APIs in an Angular 21 app!
Here is **Fix #6**: `.vscode/mcp.json`!
Skills teach the agent how to *think*; **MCP gives the agent hands to *check the live market***—plugging directly into **Context7** for today's library docs, plus **GitHub** and **PostgreSQL** for live PRs and schemas!
<!-- endnote -->
