---
name: presentation-runtime
description: 'Generate self-contained SlideCraft HTML presentations from Markdown talks. Use when generating a deck, audience display, or presenter cockpit with navigation, speaker notes, timers, live change mode, and synchronized screens.'
---

# Presentation Runtime

## Bundled Runtime Assets

- HTML templates:
  - [audience.html](./assets/templates/audience.html) — Clean 16:9 projector display shell.
  - [deck.html](./assets/templates/deck.html) — Standalone reading and sharing deck shell.
  - [presenter.html](./assets/templates/presenter.html) — 3-column dual-screen presenter cockpit shell.
- JavaScript controllers:
  - [sync-engine.js](./assets/js/sync-engine.js) — Multi-transport synchronization engine (`BroadcastChannel` + `localStorage`).
  - [audience-controller.js](./assets/js/audience-controller.js) — Audience keyboard navigation, blackout, and live sync listener.
  - [presenter-controller.js](./assets/js/presenter-controller.js) — Presenter cockpit controller, Chapter Browser, timers, Wake Lock, and Change Mode.
- Generator script:
  - [generate_talk.py](./scripts/generate_talk.py) — CLI generator supporting selectable themes via `talk.md` (`theme:`) or `--theme <name>` (`--list-themes` lists registered themes).
- Presentation styles (from the [slide-components skill](../slide-components/SKILL.md)):
  - [theme-showman.css](../slide-components/assets/css/theme-showman.css) (`showman`, plus legacy aliases `matthias` / `matthias_personal_slide_style`)
  - [theme-business.css](../slide-components/assets/css/theme-business.css) (`business`)
  - [theme-retrospective.css](../slide-components/assets/css/theme-retrospective.css) (`retrospective` / `retro` / `checkpoint`)
  - [theme-rbi.css](../slide-components/assets/css/theme-rbi.css) (`rbi`)
  - [theme-matthias-cyberpunk.css](../slide-components/assets/css/theme-matthias-cyberpunk.css) (`showman-cyberpunk` / `matthias-cyberpunk` overlay)
  - [theme-cyberpunk.css](../slide-components/assets/css/theme-cyberpunk.css) (`cyberpunk`)
  - [components.css](../slide-components/assets/css/components.css)
  - [presenter.css](../slide-components/assets/css/presenter.css)

Run [generate_talk.py](./scripts/generate_talk.py) (or read the native `.html`, `.js`, and `.css` asset files directly) when generating HTML outputs under `dist/<talk-name>/` (or `dist/<talk-name>-<theme>/` when overriding with `--theme`). Relative media paths under `assets/`, `bilder/`, `media/`, and `images/` inside a talk folder are automatically base64-inlined into the generated HTML files.

## Theme Selection

Register new themes in `THEMES` inside [generate_talk.py](./scripts/generate_talk.py) and place their stylesheets under [slide-components/assets/css/](../slide-components/assets/css/):

- **Per-talk default**: Set `theme:` in `talks/<talk-name>/talk.md` (e.g. `showman`, `business`, `retrospective`, `rbi`, `showman-cyberpunk`, `cyberpunk`) — outputs to `dist/<talk-name>/`.
- **Build-time override**: Pass `--theme <name>` to [generate_talk.py](./scripts/generate_talk.py) — outputs to `dist/<talk-name>-<theme>/` with its own sync channel (`slidecraft:<talk-name>-<theme>`) so multiple designs can coexist side by side.

## Generation Workflow

1. Read `talks/<talk-name>/talk.md` for title, subtitle, speaker, theme, aspect ratio, and target minutes. Read slides in sorted chapter and filename order.
2. Interpret slide YAML frontmatter as metadata, not visible content. Separate `<!-- note -->` through `<!-- endnote -->` from the body. Render Markdown headings, lists, tables, emphasis, and code fences into HTML; preserve intentional HTML components.
3. Render each slide as a `.slide` section inside `.deck-container` (for audience/deck) and inside `#slide-master` (for presenter), with header, body, and footer. Add `data-chapter="<chapter>"` and `data-source-file="talks/<talk-name>/slides/<chapter>/<slide>.md"` on every `.slide` section so Change Mode maps edits directly back to the Markdown source file. Mark only the first slide `active`.
4. Use [audience.html](./assets/templates/audience.html) and [deck.html](./assets/templates/deck.html) with [theme-cyberpunk.css](../slide-components/assets/css/theme-cyberpunk.css) and [components.css](../slide-components/assets/css/components.css). Use [presenter.html](./assets/templates/presenter.html) with theme, component, and [presenter.css](../slide-components/assets/css/presenter.css) styles, `window.SLIDECRAFT_TALK_META` (`{ slug, title, subtitle, speaker, targetMinutes }`), and an ordered `window.SLIDECRAFT_DATA` array containing `{ index, id, meta, notes, filePath }` (using forward slashes in `filePath`) for each slide.
5. Inline the CSS and JavaScript from `assets/` and replace every `{{...}}` placeholder. Escape text for its HTML context. Serialize data with JSON and escape `<` as `\u003c` in inline scripts so slide text cannot terminate a script element.
6. Write `audience.html`, `presenter.html`, and `deck.html` under `dist/<talk-name>/`. Keep speaker notes out of both audience and deck output.

## Required Runtime Capabilities

Ensure generated files include these runtime behaviors from the bundled asset files:

- **Talk-Specific Synchronization**: Set `window.SLIDECRAFT_CHANNEL` to `slidecraft:<talk-name>` in presenter and audience. Set `window.SLIDECRAFT_STANDALONE = true` in `deck.html` so standalone reading does not broadcast into a live presentation.
- **Single-DOM Master Store (`#slide-master`)**: Presenter mode embeds the slides once inside `#slide-master` and clones the current and next slides into scaled 1280×720 viewports (`#deck-current` and `#deck-next`), avoiding `file://` iframe issues and duplicate asset bloat. At the final slide, `#deck-next` renders an explicit End of Talk card.
- **Chapter Browser**: Group slides by `meta.chapter` in the left column with a chapter `<select>` dropdown, per-chapter progress bar, clickable slide rows with edited/done badges, and Prev/Next Chapter buttons.
- **Live Change Mode (`E`, `C`, `G`, `M`, `Ctrl+S`, `Export .md`)**:
  - `E` toggles inline `contenteditable` text editing on `#deck-current`, diffs against baseline snapshots, persists to `localStorage`, and broadcasts `SLIDE_EDIT` live to `audience.html`.
  - `C` toggles Section Comment mode to click any `.card-cyber`, `.metric-box`, `.callout`, or block on the slide and attach a change comment.
  - `G` opens the Whole-Slide Comment editor (also accessible via the quick input bar beneath the current slide).
  - `M` maximizes/restores the current slide stage for focused editing and commenting.
  - `Ctrl+S` saves the updated `presenter.html` and `Export .md` writes `slide-edits-YYYY-MM-DD_HH-MM-SS.md` (`schema: slidecraft-slide-edits/v1`) using the File System Access API (`showDirectoryPicker` cached in IndexedDB) with Blob download fallback.
- **Late Audience Sync**: On audience connection or reload, `audience.html` sends `STATE_REQUEST` and `presenter.html` replies with `STATE_REPLY` (plus any live `SLIDE_EDIT` on the active slide).
- **Timers, Clock & Wake Lock**: Derive timer warning (80%) and overtime (100%) thresholds from `targetMinutes`, display a live wall clock, and keep the screen awake using the Wake Lock API with a 1-pixel base64 WebM video fallback.
- **Safe Notes Rendering**: Build `[STAGE: ...]` cue highlights using safe DOM construction rather than injecting unescaped notes into `innerHTML`.

## Example

Request: `/generate-talk my-talk`

Output: `dist/my-talk/audience.html`, `presenter.html`, and `deck.html`, assembled from the talk's Markdown metadata, ordered slides, and the native HTML, CSS, and JavaScript assets in this skill.

## Verification

Check slide counts, ordering, `data-source-file` attributes, notes separation, resolved placeholders, and JavaScript syntax without automated browser tests. Ask the user to manually verify both screens, chapter browser, current and next previews, Change Mode (`E`, `C`, `G`, `M`, `Export .md`), blackout (`B`), timer controls (`T`, `R`), and desktop/mobile layout.

