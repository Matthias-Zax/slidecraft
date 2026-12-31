---
name: start-retro
description: "Start a biannual IT Checkpoint Meeting or team retrospective interactively: transcribe workshop flipcharts/notes, align on the Look-Back / Prioritize / Look-Ahead Storyboard, and co-design slide by slide."
agent: slide-architect
model: Gemini 4 Neon (copilot)
---

Help me start and co-design a biannual Checkpoint Meeting or team retrospective in `mode: retrospective` using the [start-talk skill](../skills/start-talk/SKILL.md), [styles/retrospective.md](../../styles/retrospective.md), and the 11 Checkpoint layouts in [talks/_templates/retrospective/talk.md](../../talks/_templates/retrospective/talk.md).

Follow the interactive Checkpoint workflow:

1. **Step 0 — Inspect Workshop Artifacts & Confirm Style**:
   - Inspect all flipchart photos, sticky-note dumps, or notes in `talks/<talk-name>/` (such as `bilder/`, `assets/`, or attached docs).
   - Confirm the `<talk-name>` slug, Guild/team name, session duration, and desired visual style (`retrospective` Warm Whiteboard by default, or `showman` / `business` if preferred).
2. **Phase 1 — Align on the Checkpoint Storyboard (`Look Back → Prioritize → Look Ahead`)**:
   - Transcribe and cluster the workshop inputs into:
     - **Look Back (Sailboat)**: ☀️ *Feel Good / Island*, 💨 *Wind in Sails*, ⚓ *Anchors*, and 🧊 *Icebergs / Risks*, paired with real flipchart photos.
     - **Prioritize**: Clustered *What We Need* themes and **Dot-Voting Priorities**.
     - **Look Ahead**: **Working Group Champions** (`👤 Owner` + `🙋 Volunteer` slots), *Stop / Start / Continue* habits, and **Open Mic** discussion prompts.
   - Present the complete slide-by-slide Checkpoint Storyboard table and **STOP to ask for my feedback** before creating `talks/<talk-name>/talk.md` and `talks/<talk-name>/red-line.md`.
3. **Phase 2 — Slide-by-Slide Interactive Co-Design**:
   - Walk through the approved Checkpoint Storyboard **one slide at a time** (do NOT generate all slides at once).
   - For each slide, present the chosen Retro Layout (01–11), sticky-note clusters, flipchart photo pairing (`bilder/*.jpg`), Champion tags, and room facilitation notes (`<!-- note -->` with `[STAGE: ...]` cues and Change Mode `E` live-volunteer tips).
   - **Wait for my confirmation or tweaks** before writing `talks/<talk-name>/slides/<chapter>/<slide>.md`.
4. Generate `dist/<talk-name>/audience.html`, `presenter.html`, and `deck.html` via the [presentation-runtime skill](../skills/presentation-runtime/SKILL.md) whenever requested and upon completion.
