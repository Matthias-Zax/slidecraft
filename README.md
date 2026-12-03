# SlideCraft

An agent-first template repository for conference keynotes, structured business briefings, biannual IT retrospectives, and dual-screen presenter cockpits — built for both **GitHub Copilot (VS Code)** and **OpenCode**.

Maintain talk metadata and slides as Markdown, while reusable HTML templates, CSS stylesheets, and JavaScript controllers live as native `.html`, `.css`, and `.js` asset files inside `.github/skills/<skill-name>/assets/` — with zero source code snippets embedded in Markdown files.

## Modes & Visual Styles

When starting a new deck, SlideCraft asks for two orthogonal choices — **Deck Mode** (layout catalog & text density) and **Style / Theme** (`theme:` in `talk.md`):

### Deck Modes (`talks/_templates/<mode>/`)

1. **`showman-talk`** ([talks/_templates/showman-talk/talk.md](talks/_templates/showman-talk/talk.md)) — 14 stage-first layouts with ultra-minimal on-slide words (0–8 words), big expressive visuals, and energetic keynote storytelling.
2. **`business-talk`** ([talks/_templates/business-talk/talk.md](talks/_templates/business-talk/talk.md)) — 10 executive & architecture layouts with crisp action titles, structured bold lead-ins, KPI scorecards, option matrices, roadmaps, and bottom decision banners.
3. **`retrospective`** ([talks/_templates/retrospective/talk.md](talks/_templates/retrospective/talk.md)) — 11 biannual IT Checkpoint & team retrospective layouts (Sailboat 4-quadrant synthesis, flipchart photo + sticky splits, dot-voting leaderboards, Working Group Champions, Stop/Start/Continue, and open-mic room prompts).

### Visual Styles (`styles/*.md` + CSS Themes)

- **`showman`** ([styles/showman.md](styles/showman.md), [theme-showman.css](.github/skills/slide-components/assets/css/theme-showman.css)) — High-contrast light/dark stage style, Verdana/Tahoma, yellow/green/red accents *(backward-compatible aliases: `matthias`, `matthias_personal_slide_style`)*.
- **`business`** ([styles/business.md](styles/business.md), [theme-business.css](.github/skills/slide-components/assets/css/theme-business.css)) — Clean slate-white & executive navy, Segoe UI/Inter, KPI badges, and decision bars.
- **`retrospective`** ([styles/retrospective.md](styles/retrospective.md), [theme-retrospective.css](.github/skills/slide-components/assets/css/theme-retrospective.css)) — Warm dot-grid whiteboard (`#FAF7F0`), colorful sticky notes, taped Polaroid flipchart frames, dot-voting pills, and Champion badges.
- **`rbi`** ([theme-rbi.css](.github/skills/slide-components/assets/css/theme-rbi.css)) — Raiffeisen Bank International corporate style (`#225B45` green, `#FEE600` yellow, `#F1EDE6` warm gray).
- **`cyberpunk` / `showman-cyberpunk`** ([theme-cyberpunk.css](.github/skills/slide-components/assets/css/theme-cyberpunk.css), [theme-matthias-cyberpunk.css](.github/skills/slide-components/assets/css/theme-matthias-cyberpunk.css)) — Dark neon HUD aesthetic.

## Workflow

1. Select the `slide-architect` agent in VS Code or OpenCode (`Tab` to switch primary agent).
2. Run `/start-talk` (or `/start-retro` to jump straight into Checkpoint / Retrospective mode):
   - **Step 0**: Choose your **Deck Mode** (`showman-talk`, `business-talk`, `retrospective`) and **Style** (`showman`, `business`, `retrospective`, `rbi`, `cyberpunk`).
   - **Phase 1**: Align interactively on the **Red Line / Storyboard** (`talks/<talk-name>/red-line.md`).
   - **Phase 2**: Co-design the deck **slide by slide** using the mode's layout catalog.
3. Run `/create-slide` to add or update individual slides with layout components, image/flipchart specs, and speaker or facilitation notes.
4. Run `/generate-talk <your-talk-name>` (e.g., `/generate-talk _templates/retrospective`) to assemble the audience, presenter, and standalone HTML views under `dist/<talk-name>/`.
5. While presenting or facilitating in `presenter.html`, use **Change Mode** (`E` Edit Text — great for typing live Checkpoint volunteers!, `C` Comment Section, `G` Comment Slide, `M` Maximize) and click **Export .md** to save a `slide-edits-YYYY-MM-DD_HH-MM-SS.md` changelog.
6. Run `/apply-slide-edits` with the exported `slide-edits-*.md` file to apply all changes back to `talks/<talk-name>/slides/**/*.md`, regenerate `dist/<talk-name>/`, and archive the processed changelog into `done/`.
7. Run `/rehearse-talk` to review narrative flow and pacing against the session's target duration.

## Repository Layout

- **Dual-Harness Configuration**:
  - [opencode.json](opencode.json) — OpenCode project config wiring instructions, `.github/skills`, the `slide-architect` agent, and slash commands.
  - [.github/copilot-instructions.md](.github/copilot-instructions.md) — Shared repository instructions loaded by both GitHub Copilot and OpenCode.
  - [.github/agents/slide-architect.agent.md](.github/agents/slide-architect.agent.md) — Primary `slide-architect` agent definition.
  - Prompts / Slash Commands: [start-talk](.github/prompts/start-talk.prompt.md), [start-retro](.github/prompts/start-retro.prompt.md), [create-slide](.github/prompts/create-slide.prompt.md), [generate-talk](.github/prompts/generate-talk.prompt.md), [apply-slide-edits](.github/prompts/apply-slide-edits.prompt.md), and [rehearse-talk](.github/prompts/rehearse-talk.prompt.md).
- **Style Guides**:
  - [styles/showman.md](styles/showman.md), [styles/business.md](styles/business.md), and [styles/retrospective.md](styles/retrospective.md).
- **Self-Contained Skills & Native Assets**:
  - [start-talk](.github/skills/start-talk/SKILL.md) — Multi-mode interactive deck starter ([red-line-template.txt](.github/skills/start-talk/assets/red-line-template.txt) and [retro-red-line-template.txt](.github/skills/start-talk/assets/retro-red-line-template.txt)).
  - [presentation-runtime](.github/skills/presentation-runtime/SKILL.md) — HTML shells ([audience.html](.github/skills/presentation-runtime/assets/templates/audience.html), [deck.html](.github/skills/presentation-runtime/assets/templates/deck.html), [presenter.html](.github/skills/presentation-runtime/assets/templates/presenter.html)), JS controllers ([sync-engine.js](.github/skills/presentation-runtime/assets/js/sync-engine.js), [audience-controller.js](.github/skills/presentation-runtime/assets/js/audience-controller.js), [presenter-controller.js](.github/skills/presentation-runtime/assets/js/presenter-controller.js)), and [generate_talk.py](.github/skills/presentation-runtime/scripts/generate_talk.py).
  - [slide-components](.github/skills/slide-components/SKILL.md) — CSS themes ([theme-showman.css](.github/skills/slide-components/assets/css/theme-showman.css), [theme-business.css](.github/skills/slide-components/assets/css/theme-business.css), [theme-retrospective.css](.github/skills/slide-components/assets/css/theme-retrospective.css), [theme-rbi.css](.github/skills/slide-components/assets/css/theme-rbi.css), [theme-cyberpunk.css](.github/skills/slide-components/assets/css/theme-cyberpunk.css), [components.css](.github/skills/slide-components/assets/css/components.css), [presenter.css](.github/skills/slide-components/assets/css/presenter.css)) and HTML component templates ([two-column-split.html](.github/skills/slide-components/assets/components/two-column-split.html), [metric-box.html](.github/skills/slide-components/assets/components/metric-box.html), [callout.html](.github/skills/slide-components/assets/components/callout.html), [math-block.html](.github/skills/slide-components/assets/components/math-block.html), [business-exec-summary.html](.github/skills/slide-components/assets/components/business-exec-summary.html), [retro-sailboat.html](.github/skills/slide-components/assets/components/retro-sailboat.html), [retro-flipchart-split.html](.github/skills/slide-components/assets/components/retro-flipchart-split.html), [retro-champions-grid.html](.github/skills/slide-components/assets/components/retro-champions-grid.html)).
  - [apply-slide-edits](.github/skills/apply-slide-edits/SKILL.md) — Changelog processor and [slide-edits-example.txt](.github/skills/apply-slide-edits/assets/slide-edits-example.txt).
  - [speaker-coach](.github/skills/speaker-coach/SKILL.md) — Mode-aware pacing guidelines, stage directions, and facilitation tips.
- **Mode Catalogs & Generated Outputs**:
  - [talks/_templates/showman-talk/](talks/_templates/showman-talk), [talks/_templates/business-talk/](talks/_templates/business-talk), and [talks/_templates/retrospective/](talks/_templates/retrospective).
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


