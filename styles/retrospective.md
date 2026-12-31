---
name: retrospective
description: "Warm Whiteboard + Showman facilitation style for biannual IT Checkpoint Meetings & team retrospectives: dot-grid canvas, colorful sticky notes, flipchart photo frames, dot-voting badges, champion cards, and open-floor discussion prompts."
author: "Matthias Zax"
canvas_size: "1280x720"
aspect_ratio: "16:9"
recommended_mode: "retrospective"
---

# Retrospective & Checkpoint Style (`retrospective`)

This guide defines the **Retrospective** presentation design system crafted for **biannual IT Checkpoint Meetings**, Engineering Guild retrospectives, and interactive team workshops where people **look back honestly, synthesize workshop flipcharts, look ahead together, and commit to real improvements**.

---

## 1. Core Design Philosophy

1. **Tactile Workshop Warmth + Showman Clarity**:
   - A retrospective deck must **never** feel like a top-down management audit. People in the room should immediately recognize their own workshop energy, sticky notes, dot votes, and handwritten flipcharts.
   - Combines a **Warm Whiteboard / Miro-style dot-grid canvas (`#FAF7F0`)** with colorful sticky-note clusters, marker highlights, and **Polaroid / Flipchart photo evidence**, delivered with Matthias's warm, punchy Showman energy.
2. **Facilitate a Conversation, Don't Monologue**:
   - In a Keynote (`showman`), the speaker carries 100% of the voice. In a Checkpoint (`retrospective`), the speaker is an **energetic host & facilitator** who sets the frame in 45 seconds and **gets the room talking**.
   - Every major section ends or pairs with a **Room Prompt** (*"What surprised you on this board?"*, *"Who wants to join Alvaro's Automated Compliance crew?"*, *"Are we missing an elephant in the room?"*).
3. **Three-Act Checkpoint Arc (`Look Back → Prioritize → Look Ahead`)**:
   - **Act 1 — Look Back (Mirror & Sailboat)**: Celebrate real wins and community energy (*Sun / Feel Good* & *Wind in Sails*), and name friction and risks without blame (*Anchors* & *Icebergs*). Pair digital sticky synthesis directly with real photos of the workshop flipcharts!
   - **Act 2 — Synthesize & Vote (Signal Over Noise)**: Cluster dozens of raw stickies into 5–8 clear themes, surface *"What We Need Moving Forward"*, and show transparent **Dot-Voting Priorities** (`● 12`).
   - **Act 3 — Look Ahead & Commit (Champions, Not Orphans)**: Every priority gets a named **Champion / Owner** (`👤 NAME`) and a concrete scope — because an action item without an owner is just a wish. Close with an open-mic check-in and commitment to the next Checkpoint!
4. **Scannable Sticky-Note Brevity**:
   - Keep each sticky note to **3–9 words** (just like a real Sharpie on a 3×3 Post-it!).
   - Group stickies into **3–4 visual clusters** or a **4-quadrant Sailboat** so the whole board is readable from the back of the meeting room.

---

## 2. Visual System & Color Tokens

### Whiteboard Surfaces & Ink

| Token Role | Hex | Usage |
| :--- | :--- | :--- |
| **Warm Whiteboard Canvas** | `#FAF7F0` | Primary slide background with subtle `24px` radial dot-grid (`#DFD8CA`) |
| **Warm Chalkboard Dark** | `#1C1917` | Cover, chapter dividers, and open-mic prompt slides for dramatic contrast |
| **Board Zone Card** | `#FFFFFF` | Clean white board containers (`2px solid #D6D0C4`) holding sticky clusters |
| **Sharpie Charcoal Ink** | `#1E293B` | Primary titles, sticky-note handwriting/text, and champion names |
| **Muted Pencil Gray** | `#57534E` | Subtitles, photo captions, and secondary metadata |

### Sticky Note & Workshop Accents

| Workshop Element | Fill / Border | Semantic Role in Retrospectives |
| :--- | :--- | :--- |
| **Sun / Idea Yellow (`.yellow`)** | `#FEF08A` / `#EAB308` | *Feel Good / Island*, bright ideas, and core workshop stickies |
| **Wind / Win Mint (`.green`)** | `#BBF7D0` / `#16A34A` | *Wind in Sails*, achievements, shipped improvements, and momentum |
| **Anchor Coral-Pink (`.pink`)** | `#FECDD3` / `#E11D48` | *Anchors / Pain Points*, blockers, and things to **Stop** |
| **Iceberg / Risk Orange (`.orange`)** | `#FED7AA` / `#EA580C` | *Icebergs / Future Risks*, watch items, and capacity warnings |
| **Need / Enabler Sky (`.blue`)** | `#BAE6FD` / `#0284C7` | *What We Need*, platform/tooling requests, and cross-team alignment |
| **Experiment Lavender (`.purple`)** | `#E9D5FF` / `#9333EA` | *Experiments / Hackathons*, culture rituals, and working groups |
| **Dot-Vote Pill (`.retro-votes`)** | `#16A34A` or `#DC2626` | Workshop dot-vote count badge (`●●● 9` or `🔥 Top Vote`) |
| **Champion Tag (`.retro-owner`)** | `#1E293B` + `#FACC15` | Named owner badge (`👤 ALVARO`, `👤 JOSEP`) on working-group cards |

---

## 3. Flipchart & Workshop Photo Handling

Real Checkpoint Meetings produce smartphone photos of physical flipcharts and sticky boards (often stored in `bilder/`, `assets/`, or `images/`):

- **Automatic Self-Contained Inlining**: `generate_talk.py` automatically base64-inlines relative `src="bilder/..."`, `src="assets/..."`, `src="media/..."`, and `src="images/..."` paths so `presenter.html`, `audience.html`, and `deck.html` stay 100% single-file portable.
- **Taped Polaroid / Flipchart Frame (`.retro-photo-frame`)**: Wraps workshop photos in a crisp white Polaroid border with a translucent masking-tape strip at the top, natural drop shadow, `object-fit: contain` (so zero sticky notes at the edges are cropped!), and a caption strip underneath.
- **Orientation Support**: Respects JPEG EXIF orientation (`image-orientation: from-image`) automatically, and provides `.retro-rot-90`, `.retro-rot-180`, and `.retro-rot-270` utility classes if raw images ever need manual rotation.
- **Golden Rule for Flipchart Photos**: Small handwriting on a photographed flipchart is hard to read from 6 meters away. Always pair a flipchart photo on one side with **synthesized, high-contrast digital sticky notes** on the other side ("Photo proves authenticity; digital stickies provide legibility").

---

## 4. Layout Blueprints (`talks/_templates/retrospective/`)

Pair this style with the 11 Checkpoint & Retrospective layouts in [talks/_templates/retrospective/talk.md](../talks/_templates/retrospective/talk.md):

1. **Checkpoint Cover** (`01-checkpoint-cover.md`) — Warm dark workshop board + sticky-yellow badge + Checkpoint title, date, team/guild name, and Look-Back / Look-Ahead agenda pills.
2. **Semester in Numbers & Milestones** (`02-look-back-timeline.md`) — Quick celebratory snapshot: key numbers (hackathons, members, releases, quickies) + timeline strip of what happened since last Checkpoint.
3. **Sailboat 4-Quadrant Synthesis** (`01-sailboat-overview.md`) — Classic 4-zone Sailboat board: ☀️ *Feel Good / Island*, 💨 *Wind in Sails*, ⚓ *Anchors (Held Back)*, and 🧊 *Icebergs (Future Risks)* filled with color-coded stickies.
4. **Flipchart Photo + Sticky Synthesis Split** (`02-flipchart-and-synthesis.md`) — Left taped Polaroid frame showing the real workshop flipchart photo + Right synthesized sticky-note takeaways.
5. **Wins & Community Energy (`Feel Good + Wind`)** (`03-wins-and-energy.md`) — Dedicated celebratory spotlight on what worked and energized the team.
6. **Anchors, Icebergs & Honest Friction** (`04-anchors-and-risks.md`) — Honest, blame-free deep dive into systemic blockers and upcoming risks.
7. **What We Need Moving Forward** (`01-needs-cluster-board.md`) — 3–4 thematic sticky clusters grouping what the team needs (e.g., *Time & Mandate*, *Skills & AI Enablement*, *Visibility & Impact*).
8. **Dot-Voting Priority Leaderboard** (`02-dot-voting-priorities.md`) — Ranked topic strips with visual green/red dot clusters (`●●●●●`) separating *Top Committed Bets* from *Backlog*.
9. **Working Groups & Champions Grid** (`01-champions-and-owners.md`) — Topic cards with scope bullets and prominent `👤 CHAMPION` owner badges (plus `🙋 Open — Need Volunteer!` slots for unclaimed topics).
10. **Stop / Start / Continue Action Board** (`02-stop-start-continue.md`) — 3-column commitment board (`🛑 STOP`, `🚀 START`, `💚 CONTINUE` — or `⚡ Quick Wins` vs. `🎯 Big Bets`).
11. **Open Mic Discussion & Next Checkpoint Closing** (`01-open-discussion-closing.md`) — Big facilitator question to open the floor + summary of how we track progress until the next Checkpoint Meeting.

---

## 5. Facilitation & Speaker Notes Standard (`retrospective`)

Write `<!-- note -->` blocks as a **live workshop facilitation guide**:

- Include explicit **facilitation cues** in `[STAGE: ...]` brackets:
  - `[STAGE: Point to the flipchart photo — thank everyone who contributed stickies]`
  - `[STAGE: Pause 30 seconds — ask the room: "Does this match how the last 6 months felt for you?"]`
  - `[STAGE: Give a round of applause to each Champion as you read their name!]`
  - `[STAGE: Open floor for 5 minutes — capture new volunteers in Presenter Change Mode (press 'E' or 'C')!]`
- Remind the facilitator that **Presenter Change Mode (`E` inline edit / `C` comment)** can be used **live during the Checkpoint Meeting** to type in a volunteer's name on screen while `audience.html` updates on the projector in real time!
