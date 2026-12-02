---
name: start-talk
description: "Start a new talk interactively from reference documents: Phase 1 aligns on the Red Line story arc and metaphor; Phase 2 co-designs the talk slide by slide with layout selection, minimal text, image placeholders, and spoken stage notes."
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Help me start and co-design a new talk interactively using the [start-talk skill](../skills/start-talk/SKILL.md), [matthias_personal_slide_style.md](../../matthias_personal_slide_style.md), and the 14 layout blueprints in [talks/_template/talk.md](../../talks/_template/talk.md).

Follow the strict two-phase interactive workflow:

1. **Step 0 — Read Docs & Clarify**: Read the documents or files I provided. If the talk name (`<talk-name>`), event/audience, or target duration are not specified yet, ask me first.
2. **Phase 1 — Align on the Red Line**:
   - Propose 2–3 catchy story metaphors / emotional hooks in my style.
   - Present the proposed **Red Line** (5-act chapter arc + slide-by-slide storyboard table showing Slide #, Title, recommended Layout 01–14, < 6-word on-slide text, and image concept).
   - **STOP and ask for my feedback** to refine and lock in the Red Line. Once approved, create `talks/<talk-name>/talk.md` and `talks/<talk-name>/red-line.md`.
3. **Phase 2 — Slide-by-Slide Interactive Co-Design**:
   - Go through the talk **slide by slide** (do NOT generate all slides at once).
   - For each slide, present the proposed Layout (from the 14 templates in `talks/_template/slides/`), exact minimal on-slide words, `.mz-img-placeholder` description & search query, and energetic spoken notes (`<!-- note -->` with `[STAGE: ...]` and `CLICK:` cues).
   - **Wait for my confirmation or adjustments** on each slide before writing `talks/<talk-name>/slides/<chapter>/<slide>.md` and moving to the next slide.
4. When all slides are aligned (or whenever I ask to preview), generate `dist/<talk-name>/audience.html`, `presenter.html`, and `deck.html` using the [presentation-runtime skill](../skills/presentation-runtime/SKILL.md).
