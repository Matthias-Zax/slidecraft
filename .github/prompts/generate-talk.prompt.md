---
name: generate-talk
description: 'Generate audience, presenter, and standalone HTML files directly from a Markdown talk using SlideCraft skills.'
agent: slide-architect
model: claude-sonnet-4.5
---

Generate HTML for the requested talk using the [presentation-runtime skill](../skills/presentation-runtime/SKILL.md) and [slide-components skill](../skills/slide-components/SKILL.md).

1. Use the talk named in my request. If none is named and only one non-template talk exists, use it; otherwise ask which talk to generate.
2. Read its `talk.md` and all slide Markdown files in chapter and filename order.
3. Generate `dist/<talk-name>/audience.html`, `presenter.html`, and `deck.html` directly using the native `.html`, `.css`, and `.js` files in `.github/skills/<skill-name>/assets/`.
4. Preserve speaker notes and stage cues only in the presenter output. Apply the runtime skill's synchronization, preview, timer, escaping, and offline-resource requirements.
5. Check the generated files structurally, then provide clickable output paths and a short manual verification checklist. Do not run automated browser tests.

