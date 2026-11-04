# SlideCraft Guidelines (copilot-instructions.md)

Welcome to **SlideCraft**, an agent-first template repository for creating conference presentations and presenter cockpits in both **GitHub Copilot** and **OpenCode**.

<instructions>

## Core Architecture

SlideCraft is structured as a reusable template repository with native skill assets and zero code snippets embedded in Markdown files:

- **Agent Customizations**: Shared across VS Code GitHub Copilot (`.github/`) and OpenCode ([opencode.json](../opencode.json)).
- **Native Skill Assets**: Reusable HTML templates, CSS stylesheets, and JavaScript controllers live as real `.html`, `.css`, and `.js` files inside `.github/skills/<skill-name>/assets/`. Never embed multi-line source code snippets inside `.md` documentation files.
- **Starter Talk Template**: Copy [talks/_template/talk.md](../talks/_template/talk.md) and its 5-chapter slide blueprint under [talks/_template/slides/01-hook/01-title.md](../talks/_template/slides/01-hook/01-title.md) when scaffolding a new talk under `talks/<talk-name>/`.
- **Generated Outputs**: Self-contained HTML views are written to `dist/<talk-name>/`:
  - `audience.html` — Clean 16:9 projector display without clutter or speaker controls (supports live sync and live text edits from Presenter Mode).
  - `presenter.html` — 3-column dual-screen presenter cockpit (Chapter Browser, `#slide-master` Current/Next slide previews, live clock & elapsed timer, Wake Lock, speaker notes, and Change Mode with inline text editing, section/slide comments, and `slide-edits-*.md` export).
  - `deck.html` — Standalone presentation for reading or online sharing.

## Slide Markdown Conventions

Every slide lives in its own `.md` file inside `talks/<talk-name>/slides/<chapter>/`, following the layout examples in `talks/_template/slides/` ([01-title.md](../talks/_template/slides/01-hook/01-title.md), [02-problem-contrast.md](../talks/_template/slides/01-hook/02-problem-contrast.md), [01-core-mechanism.md](../talks/_template/slides/02-deep-dive/01-core-mechanism.md), [01-three-pillars.md](../talks/_template/slides/03-analysis/01-three-pillars.md), [01-decision-matrix.md](../talks/_template/slides/04-solutions/01-decision-matrix.md), and [01-closing.md](../talks/_template/slides/05-takeaways/01-closing.md)):

- **YAML Frontmatter**: Define `title`, `subtitle`, `layout` (`single`, `split-2col`, `3col`, `math-focus`, `table-focus`, `closing`), `chapter`, `footer`, and `tags`.
- **Slide Body**: Write concise Markdown and compose layout blocks from the [slide-components skill](./skills/slide-components/SKILL.md) asset files.
- **Speaker Notes**: Place spoken narrative and `[STAGE: ...]` cues between `<!-- note -->` and `<!-- endnote -->` at the bottom of the slide file.

## Agent Workflow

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

