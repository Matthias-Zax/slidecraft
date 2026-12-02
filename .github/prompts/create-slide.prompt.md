---
name: create-slide
description: Scaffold a new conference slide in SlideCraft with frontmatter, Cyberpunk layout, and stage-ready speaker cues.
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Help me create a new slide for the current talk.

Read the talk's `talk.md` and load the [slide-components skill](../skills/slide-components/SKILL.md) and [speaker-coach skill](../skills/speaker-coach/SKILL.md). Write the slide directly under `talks/<talk-name>/slides/<chapter>/` following the layout templates in [01-header-title-slide.md](../../talks/_template/slides/01-title-cover/01-header-title-slide.md) and [01-statement-and-pic.md](../../talks/_template/slides/03-text-and-pic/01-statement-and-pic.md); do not generate HTML unless requested.

Please provide:

1. **Title & Subtitle**: High-impact phrasing, scannable from distance.
2. **Layout**: One of `split-2col`, `3col`, `metric-focus`, `math-focus`, `table-focus`, `closing`.
3. **Slide Body**: Concise bullets or HTML component templates from `.github/skills/slide-components/assets/components/`. Bold the keyword, dim the rest.
4. **Speaker Notes (`<!-- note -->`)**:
   - `[STAGE: ...]` physical cues
   - Conversational, spoken words (no robotic bullets)
   - Anticipated delivery time (e.g. 90 seconds)

