# SlideCraft Guidelines (copilot-instructions.md)

Welcome to **SlideCraft**, an agent-first template repository for creating conference presentations and presenter cockpits in both **GitHub Copilot** and **OpenCode**.

<instructions>

## Core Architecture

SlideCraft is structured as a reusable template repository with native skill assets and zero code snippets embedded in Markdown files:

- **Agent Customizations**: Shared across VS Code GitHub Copilot (`.github/`) and OpenCode ([opencode.json](../opencode.json)).
- **Native Skill Assets**: Reusable HTML templates, CSS stylesheets, and JavaScript controllers live as real `.html`, `.css`, and `.js` files inside `.github/skills/<skill-name>/assets/`. Never embed multi-line source code snippets inside `.md` documentation files.
- **Starter Layout Catalog**: Pick individual slide layouts from [talks/_template/talk.md](../talks/_template/talk.md) (such as [01-header-title-slide.md](../talks/_template/slides/01-title-cover/01-header-title-slide.md), [02-who-am-i-bio.md](../talks/_template/slides/01-title-cover/02-who-am-i-bio.md), [01-chapter-lower-banner.md](../talks/_template/slides/02-chapter-dividers/01-chapter-lower-banner.md), [01-statement-and-pic.md](../talks/_template/slides/03-text-and-pic/01-statement-and-pic.md), [01-two-cols.md](../talks/_template/slides/04-columns/01-two-cols.md), [02-three-cols.md](../talks/_template/slides/04-columns/02-three-cols.md), [03-four-cols.md](../talks/_template/slides/04-columns/03-four-cols.md), [01-only-pic-fullbleed.md](../talks/_template/slides/05-visual-and-quotes/01-only-pic-fullbleed.md), and [01-closing-thank-you.md](../talks/_template/slides/06-closing/01-closing-thank-you.md)) when co-designing a talk under `talks/<talk-name>/`.
- **Generated Outputs**: Self-contained HTML views are written to `dist/<talk-name>/`:
  - `audience.html` — Clean 16:9 projector display without clutter or speaker controls (supports live sync and live text edits from Presenter Mode).
  - `presenter.html` — 3-column dual-screen presenter cockpit (Chapter Browser, `#slide-master` Current/Next slide previews, live clock & elapsed timer, Wake Lock, speaker notes, and Change Mode with inline text editing, section/slide comments, and `slide-edits-*.md` export).
  - `deck.html` — Standalone presentation for reading or online sharing.

## Slide Markdown Conventions

Every slide lives in its own `.md` file inside `talks/<talk-name>/slides/<chapter>/`, following [matthias_personal_slide_style.md](../matthias_personal_slide_style.md) and the 14 layout blueprints in [talks/_template/talk.md](../talks/_template/talk.md):

- **YAML Frontmatter**: Define `title`, `subtitle`, `layout` (`title`, `single`, `split-2col`, `3col`, `math-focus`, `table-focus`, `closing`), `chapter`, `footer`, and `tags`.
- **Slide Body**: Keep on-slide words ultra-minimal (0–8 words or 3–4 short keywords) paired with `.mz-img-placeholder` picture specs or images and components from the [slide-components skill](./skills/slide-components/SKILL.md).
- **Speaker Notes**: Place spoken narrative and `[STAGE: ...]` cues between `<!-- note -->` and `<!-- endnote -->` at the bottom of the slide file.

## Agent Workflow

- Use `/start-talk` with `slide-architect` and the [start-talk skill](./skills/start-talk/SKILL.md) to interactively start a new talk from reference documents: Phase 1 aligns on the Red Line story arc (`talks/<talk-name>/red-line.md`); Phase 2 co-designs the talk slide by slide.
- Use `/create-slide` to author slide Markdown with the [slide-components skill](./skills/slide-components/SKILL.md) and [speaker-coach skill](./skills/speaker-coach/SKILL.md).
- Use `/generate-talk <talk-name>` with `slide-architect` to assemble all three HTML views from the native `.html`, `.css`, and `.js` assets in [presentation-runtime](./skills/presentation-runtime/SKILL.md) and [slide-components](./skills/slide-components/SKILL.md).
- Use `/apply-slide-edits <path-to-slide-edits.md>` with `slide-architect` and [apply-slide-edits](./skills/apply-slide-edits/SKILL.md) to apply Presenter Mode `slide-edits-*.md` changelogs (`schema: slidecraft-slide-edits/v1`) back to `talks/<talk-name>/slides/**/*.md`, regenerate `dist/<talk-name>/`, and archive the processed file into `done/`.
- Use `/rehearse-talk` to review pacing and delivery.
- Keep reusable HTML, CSS, and JavaScript in native `.html`, `.css`, and `.js` files under `.github/skills/<skill-name>/assets/`, never inside Markdown code fences.
- Treat generated HTML under `dist/` as disposable output. Update Markdown slide sources or skill asset files and regenerate.
- Verify generated structure and JavaScript syntax; browser testing is performed manually by the user, not through automated browser tests.

## Speaker Notes Standard

- Always include `[STAGE: ...]` cues for body language, vocal pacing, or slide timing.
- Write speaker notes as spoken narrative, not bullet points.
- Ensure all slides can be delivered comfortably within the allotted talk time (typically 60-120 seconds per slide).

</instructions>

