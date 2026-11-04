# SlideCraft

An agent-first template repository for technical presentations and dual-screen presenter cockpits, built for both **GitHub Copilot (VS Code)** and **OpenCode**.

Maintain talk metadata and slides as Markdown, while reusable HTML templates, CSS stylesheets, and JavaScript controllers live as native `.html`, `.css`, and `.js` asset files inside `.github/skills/<skill-name>/assets/` — with zero source code snippets embedded in Markdown files.

## Using as a Template Repository

1. Click **Use this template** on GitHub (or create a repository from this template) to start a new presentation repository.
2. Browse the 14 modular slide layout blueprints in [talks/_template/](talks/_template) ([talk.md](talks/_template/talk.md), [01-header-title-slide.md](talks/_template/slides/01-title-cover/01-header-title-slide.md), [02-who-am-i-bio.md](talks/_template/slides/01-title-cover/02-who-am-i-bio.md), [01-chapter-lower-banner.md](talks/_template/slides/02-chapter-dividers/01-chapter-lower-banner.md), [01-statement-and-pic.md](talks/_template/slides/03-text-and-pic/01-statement-and-pic.md), [01-two-cols.md](talks/_template/slides/04-columns/01-two-cols.md), [02-three-cols.md](talks/_template/slides/04-columns/02-three-cols.md), [03-four-cols.md](talks/_template/slides/04-columns/03-four-cols.md), [01-only-pic-fullbleed.md](talks/_template/slides/05-visual-and-quotes/01-only-pic-fullbleed.md), and [01-closing-thank-you.md](talks/_template/slides/06-closing/01-closing-thank-you.md)).
3. Open the repository in **VS Code (GitHub Copilot)** or **OpenCode** ([opencode.json](opencode.json) maps the instructions, skills, `slide-architect` primary agent, and slash commands automatically).

## Workflow

1. Select the `slide-architect` agent in VS Code or OpenCode (`Tab` to switch primary agent).
2. Run `/start-talk` with your reference documents to interactively align on the **Red Line** (`talks/<talk-name>/red-line.md`) first, and then co-design the presentation **slide by slide** using the 14 layout blueprints and [matthias_personal_slide_style.md](matthias_personal_slide_style.md).
3. Run `/create-slide` to add or update individual slides with layout components, image search placeholders, speaker notes, and stage cues.
4. Run `/generate-talk <your-talk-name>` (or `/generate-talk _template`) to assemble the audience, presenter, and standalone HTML views under `dist/<talk-name>/`.
5. While reviewing or rehearsing in `presenter.html`, use **Change Mode** (`E` Edit Text, `C` Comment Section, `G` Comment Slide, `M` Maximize) and click **Export .md** to save a `slide-edits-YYYY-MM-DD_HH-MM-SS.md` changelog.
6. Run `/apply-slide-edits` with the exported `slide-edits-*.md` file to apply all changes back to `talks/<talk-name>/slides/**/*.md`, regenerate `dist/<talk-name>/`, and archive the processed changelog into `done/`.
7. Run `/rehearse-talk` to review narrative flow and pacing against the talk's target duration.

## Repository Layout

- **Dual-Harness Configuration**:
  - [opencode.json](opencode.json) — OpenCode project config wiring instructions, `.github/skills`, the `slide-architect` agent, and slash commands.
  - [.github/copilot-instructions.md](.github/copilot-instructions.md) — Shared repository instructions loaded by both GitHub Copilot and OpenCode.
  - [.github/agents/slide-architect.agent.md](.github/agents/slide-architect.agent.md) — Primary `slide-architect` agent definition.
  - Prompts / Slash Commands: [start-talk](.github/prompts/start-talk.prompt.md), [create-slide](.github/prompts/create-slide.prompt.md), [generate-talk](.github/prompts/generate-talk.prompt.md), [apply-slide-edits](.github/prompts/apply-slide-edits.prompt.md), and [rehearse-talk](.github/prompts/rehearse-talk.prompt.md).
- **Self-Contained Skills & Native Assets**:
  - [start-talk](.github/skills/start-talk/SKILL.md) — Two-phase interactive talk starter (Phase 1: Red Line alignment + [red-line-template.txt](.github/skills/start-talk/assets/red-line-template.txt); Phase 2: slide-by-slide co-design).
  - [presentation-runtime](.github/skills/presentation-runtime/SKILL.md) — HTML shells ([audience.html](.github/skills/presentation-runtime/assets/templates/audience.html), [deck.html](.github/skills/presentation-runtime/assets/templates/deck.html), [presenter.html](.github/skills/presentation-runtime/assets/templates/presenter.html)) and JS controllers ([sync-engine.js](.github/skills/presentation-runtime/assets/js/sync-engine.js), [audience-controller.js](.github/skills/presentation-runtime/assets/js/audience-controller.js), [presenter-controller.js](.github/skills/presentation-runtime/assets/js/presenter-controller.js)).
  - [slide-components](.github/skills/slide-components/SKILL.md) — CSS stylesheets ([theme-matthias.css](.github/skills/slide-components/assets/css/theme-matthias.css), [theme-cyberpunk.css](.github/skills/slide-components/assets/css/theme-cyberpunk.css), [components.css](.github/skills/slide-components/assets/css/components.css), [presenter.css](.github/skills/slide-components/assets/css/presenter.css)) and HTML component templates ([two-column-split.html](.github/skills/slide-components/assets/components/two-column-split.html), [metric-box.html](.github/skills/slide-components/assets/components/metric-box.html), [callout.html](.github/skills/slide-components/assets/components/callout.html), [math-block.html](.github/skills/slide-components/assets/components/math-block.html)).
  - [apply-slide-edits](.github/skills/apply-slide-edits/SKILL.md) — Changelog processor and [slide-edits-example.txt](.github/skills/apply-slide-edits/assets/slide-edits-example.txt).
  - [speaker-coach](.github/skills/speaker-coach/SKILL.md) — Pacing guidelines, stage directions, and rehearsal feedback.
- **Talks & Generated Outputs**:
  - [talks/_template/](talks/_template) — 14-layout modular slide catalog ([talk.md](talks/_template/talk.md) and [01-header-title-slide.md](talks/_template/slides/01-title-cover/01-header-title-slide.md)).
  - `dist/<talk-name>/` — Generated `audience.html`, `presenter.html`, and `deck.html`.

## Presenting & Change Mode

Open the generated `presenter.html` on your laptop and click **Open Audience** (or open its sibling `audience.html` on the projector in extended-display mode). Open `deck.html` for independent reading or sharing.

- **Navigation**: Arrows, Space, Page Up/Down, Home/End, or the left-hand **Chapter Browser**.
- **Stage Controls**: `B` toggles blackout; `T` pauses/resumes the presenter timer; `R` resets it; **Awake** indicator keeps the screen from sleeping via the Wake Lock API (with a base64 WebM fallback on `file://`).
- **Live Change Mode**:
  - `M` — Maximize/restore the current slide viewport.
  - `E` — Toggle inline `contenteditable` text editing on the current slide (live-synced to `audience.html` and persisted in `localStorage`).
  - `C` — Toggle section comment mode; click any card or block on the slide to attach a change request.
  - `G` — Open the whole-slide general comment editor.
  - `Ctrl+S` — Save updated `presenter.html` directly to disk.
  - **Export .md** — Export all recorded edits and comments as `slide-edits-YYYY-MM-DD_HH-MM-SS.md` (`schema: slidecraft-slide-edits/v1`) for `/apply-slide-edits`.

## Toolkit Validation

Validate all customization Markdown files against [strict-governance.agent-linter.yaml](strict-governance.agent-linter.yaml) using the Agent Markdown Linter Suite (`lint-agents.mjs --config strict-governance.agent-linter.yaml ".github/**/*.md"`).


