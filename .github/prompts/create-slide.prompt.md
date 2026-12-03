---
name: create-slide
description: Scaffold a new slide in SlideCraft matching the talk's Mode (showman-talk, business-talk, retrospective) and Style, with stage or facilitation notes.
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Help me create a new slide for the current deck.

Read the deck's `talk.md` (`mode:` and `theme:`) and load the [slide-components skill](../skills/slide-components/SKILL.md) and [speaker-coach skill](../skills/speaker-coach/SKILL.md). Pick the matching layout blueprint from [showman-talk](../../talks/_templates/showman-talk/talk.md), [business-talk](../../talks/_templates/business-talk/talk.md), or [retrospective](../../talks/_templates/retrospective/talk.md) and write the slide under `talks/<talk-name>/slides/<chapter>/`; do not generate HTML unless requested.

Please provide:

1. **Title, Subtitle & Chapter**: Matched to the deck's mode (ultra-minimal punchline for `showman-talk`, crisp action title for `business-talk`, or workshop board header for `retrospective`).
2. **Layout**: One of `title`, `single`, `split-2col`, `3col`, `math-focus`, `table-focus`, `closing`.
3. **Slide Body**: Built from the mode's layout templates and `.github/skills/slide-components/assets/components/` (`.mz-*` for Showman, `.biz-*` for Business, `.retro-*` for Retrospective).
4. **Speaker / Facilitation Notes (`<!-- note -->`)**:
   - `[STAGE: ...]` physical or room-facilitation cues
   - Conversational spoken narrative or open-floor discussion prompt
   - Target slide pacing

