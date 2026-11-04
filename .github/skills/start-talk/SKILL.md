---
name: start-talk
description: "Interactive two-phase workflow to start a new presentation from user documents: Phase 1 aligns on the Red Line narrative arc and story metaphor; Phase 2 co-designs the talk slide by slide (layout selection from the 14-layout catalog, ultra-minimal on-slide words, image placeholder specs, and spoken stage notes). Use when starting a new talk, creating a presentation from docs, or running /start-talk."
---

# Start a New Talk — Interactive Co-Design Workflow (`start-talk`)

Use this skill when the user wants to start a new talk, turn reference documents/notes into a presentation, or runs `/start-talk`.

## Reference Style & Layout Catalog

Always ground the talk design in:
- **Personal Style Guide**: [matthias_personal_slide_style.md](../../../matthias_personal_slide_style.md)
- **14 Individual Slide Layout Templates**: [talks/_template/talk.md](../../../talks/_template/talk.md)
  - **Layout 01 (`Header / Title Cover`)**: [01-header-title-slide.md](../../../talks/_template/slides/01-title-cover/01-header-title-slide.md) — Full-bleed cover image (`1280×720`) + dark lower-third banner.
  - **Layout 02 (`Who am I? Bio`)**: [02-who-am-i-bio.md](../../../talks/_template/slides/01-title-cover/02-who-am-i-bio.md) — Left 5-photo collage (`640×720`, incl. BBQ griller) + Right bold bio & social handles.
  - **Layout 03 (`Chapter — Lower Banner`)**: [01-chapter-lower-banner.md](../../../talks/_template/slides/02-chapter-dividers/01-chapter-lower-banner.md) — Full-bleed chapter illustration + warm `#82766A` lower-third band.
  - **Layout 04 (`Chapter — Dark Mega Hero`)**: [02-chapter-mega-dark.md](../../../talks/_template/slides/02-chapter-dividers/02-chapter-mega-dark.md) — Dark backdrop + `86pt` centered title with `#00FF00` / `#FEE600` highlight.
  - **Layout 05 (`Text & Pic — Big Statement`)**: [01-statement-and-pic.md](../../../talks/_template/slides/03-text-and-pic/01-statement-and-pic.md) — 4–8 word `52pt` statement/question on left + `600×720` right-bleed picture.
  - **Layout 06 (`Text & Pic — Keywords + => Arrow`)**: [02-keywords-and-pic.md](../../../talks/_template/slides/03-text-and-pic/02-keywords-and-pic.md) — Headline + 3–4 short keywords (2–4 words each) + red `=> Takeaway!` + `600×720` right-bleed picture.
  - **Layout 07 (`Text & Pic — Mega Number / Incident`)**: [03-mega-number-and-pic.md](../../../talks/_template/slides/03-text-and-pic/03-mega-number-and-pic.md) — Giant `66pt–88pt` number/case study + 2–3 short facts + `=>` arrow + `600×720` right-bleed picture.
  - **Layout 08 (`2 Columns`)**: [01-two-cols.md](../../../talks/_template/slides/04-columns/01-two-cols.md) — Top header + 2 side-by-side visual comparison cards.
  - **Layout 09 (`3 Columns`)**: [02-three-cols.md](../../../talks/_template/slides/04-columns/02-three-cols.md) — Top header + 3 equal visual pillar/logo cards.
  - **Layout 10 (`4 Columns / Four Fists`)**: [03-four-cols.md](../../../talks/_template/slides/04-columns/03-four-cols.md) — Red provocative question + 4 side-by-side pillar cards (`🤛 ITEM 1..4`).
  - **Layout 11 (`Only Pic — Full-Bleed`)**: [01-only-pic-fullbleed.md](../../../talks/_template/slides/05-visual-and-quotes/01-only-pic-fullbleed.md) — Zero words on slide; `1280×720` full-screen emotional image.
  - **Layout 12 (`Only Pic + Short Top Headline`)**: [02-only-pic-framed.md](../../../talks/_template/slides/05-visual-and-quotes/02-only-pic-framed.md) — 2–4 word top headline + large centered diagram/screenshot (`1104×480`).
  - **Layout 13 (`Dark Prompt / Quote / Formula Card`)**: [03-dark-prompt-or-quote.md](../../../talks/_template/slides/05-visual-and-quotes/03-dark-prompt-or-quote.md) — Dark canvas + central quote/prompt box + white underline rule + `#FFFF00` punchline.
  - **Layout 14 (`Closing / Thank You & Q&A`)**: [01-closing-thank-you.md](../../../talks/_template/slides/06-closing/01-closing-thank-you.md) — `Thank you very much!` + `Questions?` + social links + `560×720` closing character & QR placeholder.

---

## Interactive Two-Phase Workflow

**CRITICAL RULE**: Never generate all slides at once! This is a highly interactive co-design process with the speaker. Always pause and use the question tool (`ask_user` when available) at every checkpoint.

### Step 0: Document Ingestion & Discovery

1. Read all source documents, Markdown files, folders, or notes provided by the user.
2. If the user has not yet specified the **talk slug (`<talk-name>`)**, **target audience / event**, **target duration** (e.g., 20, 30, or 45 minutes), or **source documents**, ask for them first.

### Phase 1: Align on the "Red Line" (Story Arc & Storyboard)

1. Synthesize the source material into a **Red Line Proposal**:
   - **Core Story Metaphor / Emotional Hook**: Propose 2–3 fun, memorable metaphors in Matthias's style (like *Rudi the Carpenter*, *Four Fists for a Hallelujah*, or *The Stressed Pizza Chef*).
   - **Chapter Arc (5 Acts)**: Hook → Deep Dive → Analysis/Case Studies → Solutions → Takeaways/Closing.
   - **Proposed Slide List (Storyboard Table)**: For each planned slide, list:
     - Slide # & Title
     - Recommended Layout (from Layouts 01–14)
     - Exact On-Slide Words (ultra-minimal: 0–8 words or 3 short keywords)
     - Picture Concept & Target Emotion
2. Present the Red Line Proposal to the user and **STOP to ask for feedback/approval** before writing any slide files.
3. Iterate on the Red Line until the user approves it. Once approved:
   - Create `talks/<talk-name>/talk.md`.
   - Save the agreed storyboard to `talks/<talk-name>/red-line.md` using [red-line-template.txt](./assets/red-line-template.txt) so progress is tracked across turns.

### Phase 2: Interactive Slide-by-Slide Alignment

Go through the approved storyboard **one slide at a time** (or in a small group only if the user explicitly asks to batch):

1. **Propose Slide $N$**:
   - Show the proposed **Layout (01–14)** (offer 1–2 layout alternatives if helpful, e.g., *"Layout 05: Big Statement + Right Pic"* vs. *"Layout 11: Only Pic"*).
   - Show the exact **On-Slide Text** (keeping it under 2 seconds of reading time; zero walls of text).
   - Show the **Image Placeholder Description & Search Prompt** (`.mz-img-placeholder`: what is in the picture, search query / AI prompt, and what emotion/laugh it triggers).
   - Show the **Spoken Narrative & Stage Choreography (`<!-- note -->`)**: Written in Matthias's energetic first-person voice with `[STAGE: ...]`, `CLICK:` cues, and audience questions.
2. **Ask the User to Align on Slide $N$**:
   - Ask the user whether to:
     - **Approve & write Slide $N$** (and move to Slide $N+1$),
     - **Switch the layout** (e.g., change from Layout 06 Keywords+Pic to Layout 05 Statement+Pic or Layout 10 4-Cols), or
     - **Tweak the words, picture idea, or speaker notes**.
3. **Write & Track**:
   - Once aligned, write `talks/<talk-name>/slides/<chapter>/<slide>.md` by copying and adapting the chosen layout from `talks/_template/slides/` and update `talks/<talk-name>/red-line.md` (`Status: Done`).
   - Optionally regenerate `dist/<talk-name>/` whenever the user wants a live visual check in `presenter.html` or `audience.html`, and definitely at the end of Phase 2.
