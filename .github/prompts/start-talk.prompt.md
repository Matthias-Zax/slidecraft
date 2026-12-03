---
name: start-talk
description: "Start a new presentation interactively: Step 0 selects Deck Mode (showman-talk, business-talk, retrospective) and Style (showman, business, retrospective, rbi, cyberpunk); Phase 1 aligns on the Red Line / Storyboard; Phase 2 co-designs slide by slide."
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Help me start and co-design a new deck interactively using the [start-talk skill](../skills/start-talk/SKILL.md).

Follow the strict multi-mode interactive workflow:

1. **Step 0 — Mode, Style & Docs**:
   - Inspect any documents, notes, or workshop photos (`bilder/`, `assets/`) I provided.
   - Ask me (if not already specified) which **Deck Mode** to use:
     - `showman-talk` — Stage keynote with ultra-minimal text ([talks/_templates/showman-talk/talk.md](../../talks/_templates/showman-talk/talk.md))
     - `business-talk` — Structured executive / architecture deck with more text on slides ([talks/_templates/business-talk/talk.md](../../talks/_templates/business-talk/talk.md))
     - `retrospective` — Biannual Checkpoint / team retro looking back and ahead ([talks/_templates/retrospective/talk.md](../../talks/_templates/retrospective/talk.md))
   - Ask which **Style (`theme`)** to apply: `showman` ([styles/showman.md](../../styles/showman.md)), `business` ([styles/business.md](../../styles/business.md)), `retrospective` ([styles/retrospective.md](../../styles/retrospective.md)), `rbi`, or `cyberpunk`, along with the `<talk-name>` slug, audience, and target duration.
2. **Phase 1 — Align on the Red Line / Storyboard**:
   - Synthesize a complete **Phase 1 Storyboard** tailored to the selected mode (story metaphors + 14-layout table for `showman-talk`; action-title pyramid + KPIs/options for `business-talk`; Sailboat synthesis + dot-voted priorities + Working Group Champions for `retrospective`).
   - **STOP and ask for my feedback** to refine and lock in the Red Line. Once approved, create `talks/<talk-name>/talk.md` and `talks/<talk-name>/red-line.md`.
3. **Phase 2 — Slide-by-Slide Interactive Co-Design**:
   - Go through the deck **slide by slide** (do NOT generate all slides at once).
   - For each slide, present the proposed Layout from `talks/_templates/<mode>/slides/`, exact on-slide content, visual/photo/component plan, and spoken/facilitation notes (`<!-- note -->` with `[STAGE: ...]` cues).
   - **Wait for my confirmation or adjustments** on each slide before writing `talks/<talk-name>/slides/<chapter>/<slide>.md` and moving to the next slide.
4. When all slides are aligned (or whenever I ask to preview), generate `dist/<talk-name>/audience.html`, `presenter.html`, and `deck.html` using the [presentation-runtime skill](../skills/presentation-runtime/SKILL.md).
