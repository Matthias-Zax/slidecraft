---
name: generate-talk
description: 'Generate audience, presenter, and standalone HTML files directly from a Markdown talk using SlideCraft skills.'
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Generate HTML for the requested talk using the [presentation-runtime skill](../skills/presentation-runtime/SKILL.md) and [slide-components skill](../skills/slide-components/SKILL.md).

1. Use the talk named in my request. If none is named and only one non-template talk exists, use it; otherwise ask which talk to generate.
2. Check if a theme was requested (e.g. `--theme matthias-cyberpunk`); otherwise use the `theme:` from `talks/<talk-name>/talk.md`.
3. Run `.github/skills/presentation-runtime/scripts/generate_talk.py <talk-name>` (adding `--theme <name>` when overriding the talk's default theme) to build `audience.html`, `presenter.html`, and `deck.html` under `dist/<talk-name>/` (or `dist/<talk-name>-<theme>/`).
4. Preserve speaker notes and stage cues only in the presenter output. Apply the runtime skill's synchronization, preview, timer, escaping, and offline-resource requirements.
5. Check the generated files structurally, then provide clickable output paths and a short manual verification checklist. Do not run automated browser tests.

