---
name: start-talk
description: "Interactive two-phase workflow to start a new presentation or retrospective: Step 0 selects Deck Mode (showman-talk, business-talk, retrospective) and Style (showman, business, retrospective, rbi, cyberpunk); Phase 1 aligns on the Red Line / Storyboard; Phase 2 co-designs slide by slide. Use when starting a talk, business deck, or retrospective (/start-talk or /start-retro)."
---

# Start a New Deck — Multi-Mode Interactive Co-Design (`start-talk`)

Use this skill whenever the user wants to start a new conference talk, business briefing, or biannual Checkpoint / retrospective (`/start-talk` or `/start-retro`).

## Modes, Styles & Layout Catalogs

SlideCraft separates **Deck Mode** (content density, layout catalog, and narrative structure) from **Visual Style / Theme** (`theme:` in `talk.md`):

### 1. Deck Modes (`talks/_templates/<mode>/`)

- **Showman Talk (`showman-talk`)** — Stage keynotes & conference talks with ultra-minimal text (0–8 words/slide) and big expressive visuals:
  - Catalog (14 layouts): [talks/_templates/showman-talk/talk.md](../../../talks/_templates/showman-talk/talk.md) ([01-header-title-slide.md](../../../talks/_templates/showman-talk/slides/01-title-cover/01-header-title-slide.md), [02-who-am-i-bio.md](../../../talks/_templates/showman-talk/slides/01-title-cover/02-who-am-i-bio.md), [01-chapter-lower-banner.md](../../../talks/_templates/showman-talk/slides/02-chapter-dividers/01-chapter-lower-banner.md), [02-chapter-mega-dark.md](../../../talks/_templates/showman-talk/slides/02-chapter-dividers/02-chapter-mega-dark.md), [01-statement-and-pic.md](../../../talks/_templates/showman-talk/slides/03-text-and-pic/01-statement-and-pic.md), [02-keywords-and-pic.md](../../../talks/_templates/showman-talk/slides/03-text-and-pic/02-keywords-and-pic.md), [03-mega-number-and-pic.md](../../../talks/_templates/showman-talk/slides/03-text-and-pic/03-mega-number-and-pic.md), [01-two-cols.md](../../../talks/_templates/showman-talk/slides/04-columns/01-two-cols.md), [02-three-cols.md](../../../talks/_templates/showman-talk/slides/04-columns/02-three-cols.md), [03-four-cols.md](../../../talks/_templates/showman-talk/slides/04-columns/03-four-cols.md), [01-only-pic-fullbleed.md](../../../talks/_templates/showman-talk/slides/05-visual-and-quotes/01-only-pic-fullbleed.md), [02-only-pic-framed.md](../../../talks/_templates/showman-talk/slides/05-visual-and-quotes/02-only-pic-framed.md), [03-dark-prompt-or-quote.md](../../../talks/_templates/showman-talk/slides/05-visual-and-quotes/03-dark-prompt-or-quote.md), [01-closing-thank-you.md](../../../talks/_templates/showman-talk/slides/06-closing/01-closing-thank-you.md)).
- **Business Talk (`business-talk`)** — Executive briefings, architecture reviews & steering decks with structured text on slides (action titles, KPI scorecards, option matrices, roadmaps, and decision asks):
  - Catalog (10 layouts): [talks/_templates/business-talk/talk.md](../../../talks/_templates/business-talk/talk.md) ([01-executive-cover.md](../../../talks/_templates/business-talk/slides/01-opening/01-executive-cover.md), [02-agenda-and-objective.md](../../../talks/_templates/business-talk/slides/01-opening/02-agenda-and-objective.md), [01-executive-summary-3col.md](../../../talks/_templates/business-talk/slides/02-executive-summary/01-executive-summary-3col.md), [02-kpi-scorecard.md](../../../talks/_templates/business-talk/slides/02-executive-summary/02-kpi-scorecard.md) — see full list in [talk.md](../../../talks/_templates/business-talk/talk.md)).
- **Retrospective / Checkpoint (`retrospective`)** — Biannual IT Checkpoint Meetings & team retrospectives looking back and looking ahead (Sailboat 4-quadrant synthesis, flipchart photo + sticky splits, dot-voting leaderboards, Working Group Champions, Stop/Start/Continue, and open-mic prompts):
  - Catalog (11 layouts): [talks/_templates/retrospective/talk.md](../../../talks/_templates/retrospective/talk.md) ([01-checkpoint-cover.md](../../../talks/_templates/retrospective/slides/01-opening/01-checkpoint-cover.md), [01-sailboat-overview.md](../../../talks/_templates/retrospective/slides/02-look-back/01-sailboat-overview.md), [02-flipchart-and-synthesis.md](../../../talks/_templates/retrospective/slides/02-look-back/02-flipchart-and-synthesis.md), [02-dot-voting-priorities.md](../../../talks/_templates/retrospective/slides/03-prioritize/02-dot-voting-priorities.md), [01-champions-and-owners.md](../../../talks/_templates/retrospective/slides/04-look-ahead/01-champions-and-owners.md), [01-open-discussion-closing.md](../../../talks/_templates/retrospective/slides/05-closing/01-open-discussion-closing.md)).

### 2. Visual Styles / Themes (`styles/*.md` + `theme:` in `talk.md`)

- **`showman`**: [styles/showman.md](../../../styles/showman.md) — High-contrast white/black stage style, Verdana/Tahoma, yellow/green/red punchlines (legacy aliases: `matthias`, `matthias_personal_slide_style`).
- **`business`**: [styles/business.md](../../../styles/business.md) — Clean slate-white & executive navy, Segoe UI/Inter, KPI badges, and bottom decision synthesis bars.
- **`retrospective`**: [styles/retrospective.md](../../../styles/retrospective.md) — Warm dot-grid whiteboard (`#FAF7F0`), colorful sticky notes, taped Polaroid flipchart frames, dot-vote badges, and Champion tags.
- **`rbi`**: Corporate Raiffeisen Bank International style (`#225B45` forest green, `#FEE600` yellow, `#F1EDE6` warm gray).
- **`cyberpunk` / `showman-cyberpunk`**: Dark neon HUD aesthetic.

---

## Interactive Workflow

**CRITICAL RULE**: Never generate all slides at once! Always pause and use `ask_user` (when available) at every checkpoint.

### Step 0: Select Mode, Style & Ingest Source Artifacts

1. Inspect any source documents, notes, or workshop photos (e.g., `talks/<talk-name>/bilder/`) provided by the user.
2. If not already specified (for example, `/start-retro` pre-selects `mode: retrospective`), use `ask_user` to confirm:
   - **Deck Mode**: `showman-talk` (minimal stage talk), `business-talk` (structured executive/architecture talk with more text on slides), or `retrospective` (Checkpoint / team retro).
   - **Visual Style (`theme`)**: `showman`, `business`, `retrospective`, `rbi`, `cyberpunk`, or `showman-cyberpunk` (defaulting to the matching style for the chosen mode, while allowing any combination such as `retrospective` mode + `rbi` style).
   - **Deck Metadata**: `<talk-name>` slug, audience/event, and target duration.

### Phase 1: Align on the Red Line / Storyboard

1. Read the matching style guide (`styles/<style>.md`) and mode catalog (`talks/_templates/<mode>/talk.md`) and synthesize a **Phase 1 Storyboard Proposal**:
   - **For `showman-talk`**: Propose 2–3 catchy story metaphors, a 5-act chapter arc, and a slide table mapped to Showman Layouts 01–14 (< 6–8 words per slide + picture concept).
   - **For `business-talk`**: Propose the core Minto Pyramid thesis / Decision Ask, chapter flow, and a slide table mapped to Business Layouts 01–10 (Action Title + 3 key points/KPIs per slide).
   - **For `retrospective`**: Transcribe and cluster any workshop photos/notes into the 3-act Checkpoint arc (**Look Back**: Sailboat Sun/Wind/Anchors/Risks + Flipcharts → **Prioritize**: Needs & Dot Votes → **Look Ahead**: Working Group Champions, Stop/Start/Continue & Open Mic) mapped to Retro Layouts 01–11.
2. Present the Phase 1 Storyboard and **STOP (`ask_user`) for user feedback/alignment** before writing slide files.
3. Once aligned, write `talks/<talk-name>/talk.md` (recording both `mode:` and `theme:`) and `talks/<talk-name>/red-line.md` using [red-line-template.txt](./assets/red-line-template.txt) (or [retro-red-line-template.txt](./assets/retro-red-line-template.txt) for retrospectives).

### Phase 2: Interactive Slide-by-Slide Co-Design

Walk through the approved storyboard **one slide at a time** (unless the user explicitly asks to batch):

1. **Propose Slide $N$**:
   - Show the chosen **Layout Blueprint** from `talks/_templates/<mode>/slides/` (offering 1–2 alternatives when useful).
   - Show the exact **On-Slide Content** matching the mode's density rules (ultra-minimal for `showman-talk`; structured lead-ins/KPIs for `business-talk`; concise sticky clusters, flipchart `bilder/*.jpg` photo pairing, and Champion tags for `retrospective`).
   - Show the **Spoken / Facilitation Notes (`<!-- note -->`)** with `[STAGE: ...]` cues (stage movement for `showman-talk`, stakeholder Q&A prep for `business-talk`, room discussion prompts & live Change Mode `E` cues for `retrospective`).
2. **Confirm with the User (`ask_user`)**: Wait for approval or tweaks before writing `talks/<talk-name>/slides/<chapter>/<slide>.md` and updating `talks/<talk-name>/red-line.md` (`Status: Done`).
3. Regenerate `dist/<talk-name>/` via [presentation-runtime](../presentation-runtime/SKILL.md) whenever the user wants a live preview and at the end of Phase 2.
