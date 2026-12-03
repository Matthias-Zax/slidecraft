# SlideCraft Guidelines (copilot-instructions.md)

Welcome to **SlideCraft**, an agent-first template repository for creating conference keynotes, structured business briefings, biannual IT retrospectives, and dual-screen presenter cockpits in both **GitHub Copilot** and **OpenCode**.

<instructions>

## Core Architecture

SlideCraft is structured as a multi-mode, multi-style template repository with native skill assets and zero code snippets embedded in Markdown files:

- **Agent Customizations**: Shared across VS Code GitHub Copilot (`.github/`) and OpenCode ([opencode.json](../opencode.json)).
- **Native Skill Assets**: Reusable HTML templates, CSS stylesheets, and JavaScript controllers live as real `.html`, `.css`, and `.js` files inside `.github/skills/<skill-name>/assets/`. Never embed multi-line source code snippets inside `.md` documentation files.
- **Deck Modes (`talks/_templates/<mode>/`)**: Choose the presentation mode based on content density and purpose:
  - `showman-talk`: [talks/_templates/showman-talk/talk.md](../talks/_templates/showman-talk/talk.md) — 14 stage-first layouts with ultra-minimal text (0–8 words/slide) and expressive imagery.
  - `business-talk`: [talks/_templates/business-talk/talk.md](../talks/_templates/business-talk/talk.md) — 10 executive & architecture layouts with crisp action titles, structured bold lead-ins, KPI scorecards, option matrices, and decision banners.
  - `retrospective`: [talks/_templates/retrospective/talk.md](../talks/_templates/retrospective/talk.md) — 11 biannual Checkpoint & workshop layouts (Sailboat 4-quadrant synthesis, flipchart photo + sticky splits, dot-voting leaderboards, Working Group Champions, Stop/Start/Continue, and open-mic discussion prompts).
- **Visual Styles (`styles/*.md` & `theme:` in `talk.md`)**:
  - `showman`: [styles/showman.md](../styles/showman.md) (legacy aliases `matthias` / `matthias_personal_slide_style`)
  - `business`: [styles/business.md](../styles/business.md)
  - `retrospective`: [styles/retrospective.md](../styles/retrospective.md)
  - `rbi`, `cyberpunk`, and `showman-cyberpunk`
- **Generated Outputs**: Self-contained HTML views are written to `dist/<talk-name>/`:
  - `audience.html` — Clean 16:9 projector display without clutter or speaker controls (supports live sync and live text edits from Presenter Mode).
  - `presenter.html` — 3-column dual-screen presenter cockpit (Chapter Browser, `#slide-master` Current/Next slide previews, live clock & elapsed timer, Wake Lock, speaker notes, and Change Mode with inline text editing, section/slide comments, and `slide-edits-*.md` export).
  - `deck.html` — Standalone presentation for reading or online sharing.

## Slide Markdown Conventions

Every slide lives in its own `.md` file inside `talks/<talk-name>/slides/<chapter>/`, following the talk's chosen mode catalog under `talks/_templates/<mode>/` and style guide under `styles/`:

- **YAML Frontmatter**: Define `title`, `subtitle`, `layout` (`title`, `single`, `split-2col`, `3col`, `math-focus`, `table-focus`, `closing`), `chapter`, `footer`, and `tags`. Set `mode:` and `theme:` in `talks/<talk-name>/talk.md`.
- **Slide Body**: Match text density to the mode — ultra-minimal (0–8 words) for `showman-talk`, structured action cards & KPIs for `business-talk`, or concise sticky-note clusters, `bilder/*.jpg` flipchart photos, and Champion tags for `retrospective`, using components from the [slide-components skill](./skills/slide-components/SKILL.md).
- **Speaker & Facilitation Notes**: Place spoken narrative, stakeholder Q&A cues, or room facilitation prompts (`[STAGE: ...]`) between `<!-- note -->` and `<!-- endnote -->` at the bottom of the slide file.

## Agent Workflow

- Use `/start-talk` with `slide-architect` and the [start-talk skill](./skills/start-talk/SKILL.md) to interactively start any new deck: Step 0 asks for **Deck Mode** (`showman-talk`, `business-talk`, `retrospective`) and **Style** (`showman`, `business`, `retrospective`, `rbi`, `cyberpunk`); Phase 1 aligns on the Red Line / Storyboard (`talks/<talk-name>/red-line.md`); Phase 2 co-designs slide by slide.
- Use `/start-retro` ([start-retro.prompt.md](./prompts/start-retro.prompt.md)) as a direct shortcut for biannual IT Checkpoint Meetings and team retrospectives (`mode: retrospective`).
- Use `/create-slide` to author slide Markdown with the [slide-components skill](./skills/slide-components/SKILL.md) and [speaker-coach skill](./skills/speaker-coach/SKILL.md).
- Use `/generate-talk <talk-name>` with `slide-architect` to assemble all three HTML views from the native `.html`, `.css`, and `.js` assets in [presentation-runtime](./skills/presentation-runtime/SKILL.md) and [slide-components](./skills/slide-components/SKILL.md).
- Use `/apply-slide-edits <path-to-slide-edits.md>` with `slide-architect` and [apply-slide-edits](./skills/apply-slide-edits/SKILL.md) to apply Presenter Mode `slide-edits-*.md` changelogs (`schema: slidecraft-slide-edits/v1`) back to `talks/<talk-name>/slides/**/*.md`, regenerate `dist/<talk-name>/`, and archive the processed file into `done/`.
- Use `/rehearse-talk` to review pacing and delivery.
- Keep reusable HTML, CSS, and JavaScript in native `.html`, `.css`, and `.js` files under `.github/skills/<skill-name>/assets/`, never inside Markdown code fences.
- Treat generated HTML under `dist/` as disposable output. Update Markdown slide sources or skill asset files and regenerate.
- Verify generated structure and JavaScript syntax; browser testing is performed manually by the user, not through automated browser tests.

## Speaker Notes Standard

- Always include `[STAGE: ...]` cues for body language, vocal pacing, slide timing, or room discussion facilitation.
- Write speaker notes as natural spoken narrative or live workshop facilitation prompts, not dry bullet points.
- Ensure slides match the session pacing (90–120s/slide for Showman keynotes, executive Q&A buffer for Business talks, and open-floor discussion pauses for Retrospectives).

</instructions>

