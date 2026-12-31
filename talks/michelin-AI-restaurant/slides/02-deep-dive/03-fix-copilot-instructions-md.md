---
title: "The Fix: .github/copilot-instructions.md"
subtitle: "Don't tell a pizza chef that pizza has dough — document only what is unique to your repo"
layout: split-2col
chapter: "2. Deep Dive: Context & Prompts"
footer: "SE Fix #1 • .github/copilot-instructions.md & .github/instructions/*.instructions.md • © by Matthias Zax"
tags: ["deep-dive", "md-fix", "copilot-instructions"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #1: <span style="color: #0070c0;">.github/copilot-instructions.md</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card red">
      <div class="mz-col-title" style="color: #cc0000;">❌ “Pizza Has Dough” (Noise)</div>
      <pre class="code-block" style="flex: 1; font-size: 17.5px; line-height: 1.6; margin-top: 8px;"><code><span class="code-dim"># .github/copilot-instructions.md</span>
- Use TypeScript &amp; clean code.
- Use async/await for promises.
- Follow REST conventions.
- Use camelCase variables.

<span class="code-hl">❌ LLM already knows this!</span></code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">✅ “Oven #3 is Broken” (Repo Truth)</div>
      <pre class="code-block" style="flex: 1; font-size: 17.5px; line-height: 1.6; margin-top: 8px;"><code><span class="code-dim"># .github/copilot-instructions.md</span>
- Stack: Angular 21 + Spring Boot 3.4
<span class="code-hl-green">- State: Signals ONLY (NO RxJS!)</span>
- UI: GDS Freya components only
- Auth: Legacy Gateway proxy
<span class="code-hl">⚠️ NEVER call /api/payments-v1!</span></code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Walk from the red left code block to the green right code block, pointing directly at the `.github/copilot-instructions.md` lines]
Here is **Software Engineering Fix #1**: `.github/copilot-instructions.md` (plus path-scoped `.github/instructions/*.instructions.md` with `applyTo: "**/*.component.ts"`).
In greenBELT we teach one golden rule: **"Don't tell a pizza chef that pizza has dough!"**
Look at the left code block: *"Use TypeScript, use async/await, follow REST, use camelCase."* The LLM already knows that from training data! Putting generic textbook advice in `copilot-instructions.md` wastes tokens on every single turn.
[STAGE: Point to the green code block on the right]
Now look at the right side—tell the chef how **your** kitchen works:
*"Use Angular Signals ONLY, never RxJS. Use GDS Freya UI components. Route auth through the Legacy Gateway. And NEVER call `/api/payments-v1` directly—Oven #3 is broken!"*
30 lines of repo-specific truth beats 500 lines of generic noise!
<!-- endnote -->
