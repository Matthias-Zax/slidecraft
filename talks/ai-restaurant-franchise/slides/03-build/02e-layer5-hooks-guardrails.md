---
title: "Layer 5: Hooks = Don't Drop Table"
subtitle: "Deterministic guardrails the AI cannot bypass"
layout: split-2col
chapter: "3. Context Engineering"
footer: "Context Pyramid • Layer 5: Hooks & Guardrails"
tags: ["build", "pyramid", "opencode", "hooks", "guardrails"]
---

<div style="display: grid; grid-template-columns: 0.72fr 1.28fr; gap: 36px; align-items: center; height: 100%; width: 100%;">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 7px; width: 100%;">
    <div style="width: 38%; height: 42px; background: #fef9c3; border: 3px solid #eab308; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #854d0e;">Ticket</div>
    <div style="width: 50%; height: 42px; background: #fef2f2; border: 3px solid #cc0000; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #991b1b; box-shadow: 0 4px 12px rgba(204, 0, 0, 0.25);">5. Hooks</div>
    <div style="width: 62%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">4. MCP</div>
    <div style="width: 74%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">3. Skill</div>
    <div style="width: 86%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">2. Agent</div>
    <div style="width: 100%; height: 42px; background: #dcfce7; border: 3px solid #2e8540; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 700; font-size: 17px; color: #14532d;">1. Domain</div>
    <div style="width: 100%; height: 38px; background: #e2e8f0; border: 2px solid #64748b; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-family: var(--font-tech); font-weight: 700; font-size: 14px; color: #334155; margin-top: 4px;">InnerHarness (OpenCode)</div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 14px;">
    <div style="font-family: var(--font-tech); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #cc0000;">
      Layer 5 of 5 (Outer Harness) • Hooks &amp; Guardrails
    </div>
    <div class="mz-statement" style="font-size: 38px; line-height: 1.15;">
      Fire Safety → <span style="color: #cc0000;">Never DROP TABLE</span>
    </div>
    <div style="background: #fef2f2; border-left: 6px solid #cc0000; padding: 10px 16px; border-radius: 8px; font-family: var(--font-tech); font-size: 18px; font-weight: 700; color: #991b1b;">
      Kitchen: Automatic gas shutoff — AI cannot talk its way past it
    </div>
    <pre style="background: #0f172a; color: #e2e8f0; border-left: 6px solid #f87171; border-radius: 10px; padding: 18px 22px; font-family: var(--font-mono); font-size: 16px; line-height: 1.5; margin: 0; overflow: hidden;"><span style="color: #4ade80; font-weight: 700;">// .opencode/hooks/safety-guard.ts</span>
<span style="color: #38bdf8;">"tool.execute.before"</span>: async (input, out) =&gt; {
  const cmd = String(out.args?.command || "");
  if (<span style="color: #f87171; font-weight: 700;">/DROP\s+TABLE/i</span>.test(cmd)) {
    throw new Error(<span style="color: #fbbf24;">"Blocked: destructive SQL!"</span>);
  }
}</pre>
  </div>
</div>

<!-- note -->
[STAGE: Point to the red bottom-most owned layer — the full pyramid is now complete!]
Layer 5: **Hooks**—our fire safety system.
Prompts are polite suggestions. Hooks are **deterministic code** that runs before a tool executes. If an agent ever tries `DROP TABLE`, the OpenCode hook blocks it cold—zero chance of burning down production.
[STAGE: Sweep your hand over the complete 5-layer pyramid]
That is the complete **Context Pyramid**. You rent the model at the bottom, and you **own** all five layers above it in Git.
<!-- endnote -->
