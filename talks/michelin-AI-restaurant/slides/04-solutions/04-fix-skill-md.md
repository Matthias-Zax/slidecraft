---
title: "The Fix: .github/skills/<name>/SKILL.md"
subtitle: "A Skill is a technique — rules, golden code examples, and reference data loaded on demand"
layout: split-2col
chapter: "4. Solutions: The 3-Star Brigade"
footer: "SE Fix #5 • .github/skills/financial-validation/ • Show, Don't Just Tell! • © by Matthias Zax"
tags: ["solutions", "md-fix", "skills"]
---

<div style="display: flex; flex-direction: column; height: 100%; width: 100%;">
  <div class="mz-layout-header">
    Fix #5: <span style="color: #2e8540;">.github/skills/financial-validation/</span>
  </div>

  <div class="mz-cols-2">
    <div class="mz-col-card">
      <div class="mz-col-title" style="color: #0070c0;">🔪 Technique Folder (Loaded on Demand)</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.5; margin-top: 8px;"><code>.github/skills/financial-validation/
├── SKILL.md            # 🔥 250°C Oven Rules
├── examples/           # 📸 Plating Photo
│   ├── currency-validator.ts
│   └── iban-validator.ts
└── references/         # 📏 3mm Tomato Data
    └── iso-4217-codes.json

# Progressive Disclosure:
# 1. Collect (name + description only)
# 2. Reason  (loads SKILL.md when matched!)
# 3. Act     (mirrors examples/ + references/)</code></pre>
    </div>

    <div class="mz-col-card green">
      <div class="mz-col-title" style="color: #2e8540;">💻 examples/ + references/ = Deterministic</div>
      <pre class="code-block" style="flex: 1; font-size: 15px; line-height: 1.5; margin-top: 8px;"><code>// examples/currency-validator.ts
export function isValidCurrency(code: string): boolean {
  const n = code.trim().toUpperCase();
  return ISO_CODES.has(n);
}

// references/iso-4217-codes.json
["AED", "AFN", "ALL", "AMD", "ANG",
 "EUR", "GBP", "CHF", "USD", ...]
// ✅ Agent mirrors exact function signature
// ✅ Zero hallucinated currency codes!</code></pre>
    </div>
  </div>
</div>

<!-- note -->
[STAGE: Point to the skill folder structure on the left, then the TypeScript example and JSON reference on the right]
Here is **Software Engineering Fix #5**: `.github/skills/<name>/SKILL.md`!
In our kitchen analogy, **a Skill is a technique, not a recipe.** And thanks to progressive disclosure (`Collect → Reason → Act`), it costs zero tokens until your task matches its description!
Look at the folder on the left and the code on the right:
1. **`SKILL.md` (The 250°C Oven Rules)** — defines the workflow and constraints.
2. **`examples/currency-validator.ts` (The Plating Photo)** — **Show, don't tell!** The agent mirrors your exact pure-function signature and normalization step.
3. **`references/iso-4217-codes.json` (The 3mm Tomato Ruler)** — real domain constants so the agent never hallucinates currency codes from training data!
<!-- endnote -->
