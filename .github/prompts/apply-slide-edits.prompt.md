---
name: apply-slide-edits
description: 'Apply a Presenter Mode slide-edits-*.md changelog back to the talk Markdown sources, regenerate the HTML views, and archive the processed file to done/.'
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Apply the attached or referenced `slide-edits-*.md` file using the [apply-slide-edits skill](../skills/apply-slide-edits/SKILL.md), [slide-components skill](../skills/slide-components/SKILL.md), and [presentation-runtime skill](../skills/presentation-runtime/SKILL.md).

1. Verify that a `slide-edits-*.md` file (`schema: slidecraft-slide-edits/v1`) is provided. If none is attached or specified, ask me for the file path before proceeding.
2. For each slide entry in the changelog, open its `Source File` under `talks/<talk-name>/slides/<chapter>/<slide>.md` and apply all **Whole-Slide Comments**, **Element Changes**, and **Section Comments** to the YAML frontmatter and Markdown body.
3. Regenerate `dist/<talk-name>/audience.html`, `dist/<talk-name>/presenter.html`, and `dist/<talk-name>/deck.html` directly from the updated Markdown sources and native skill assets.
4. Move the processed `slide-edits-*.md` file into a `done/` folder next to its original location.
5. Output a summary table of all applied changes and provide a brief manual verification checklist. Do not run automated browser tests.

