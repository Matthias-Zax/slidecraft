---
name: showman
aliases:
  - matthias
  - matthias_personal_slide_style
description: "High-energy keynote & conference stage slide style: ultra-minimal on-slide words, big visual punchlines, light/dark canvas switching, and performance-ready speaker choreography."
author: "Matthias Zax"
canvas_size: "1280x720"
aspect_ratio: "16:9"
recommended_mode: "showman-talk"
source_decks:
  - "AI's Impact on IT and Carpentry_Testing.pptx"
  - "DevSecOps - FH_StPolten.pptx"
---

# Showman Slide Style (`showman`)

*(Formerly `matthias_personal_slide_style` — backward-compatible aliases `matthias` and `matthias_personal_slide_style` remain active in `generate_talk.py`.)*

This guide defines the **Showman** presentation design system, layout archetypes, color palette, typography, and stage-performance storytelling style derived from live conference decks in [slides_pptx/](../slides_pptx):

- [AI's Impact on IT and Carpentry_Testing.md](../slides_pptx/AI's%20Impact%20on%20IT%20and%20Carpentry_Testing.md) (33 slides, TestBustersDay)
- [DevSecOps - FH_StPolten.md](../slides_pptx/DevSecOps%20-%20FH_StPolten.md) (58 slides, FH St. Pölten / Meetup)

---

## 1. Core Design Philosophy

1. **Ultra-Minimal Words on Slide ("Voice Carries the Message")**:
   - **Rule #1**: Slides are an emotional stage backdrop, **never** a document or handout. The audience must scan a slide in **under 2 seconds** so their eyes and ears return immediately to the speaker.
   - **Word Budget**:
     - **60% of slides**: **0 to 6 words total** (a single provocative question, a 2-word punchline like *"Shift left"*, *"Crowdstrike"*, *"Good Prompt => Better Output"*, or a full-screen image with zero text).
     - **30% of slides**: **Asymmetric Visual Split** — a 4–8 word headline on the left (`48pt–54pt`) paired with a bold, expressive picture on the right (`50%–60%` of the canvas).
     - **10% of slides**: **Short Keyword List** — max 3–5 bullets of **2 to 5 words each**, ending with `=> Takeaway!`. Never write full sentences or paragraphs in bullets.
   - **No Subtitles or Card Paragraphs**: Avoid secondary explanation paragraphs or dense multi-column text boxes. All explanations, data stories, and context come 100% from the live voice.
2. **Picture-Driven Emotion & Entertainment**:
   - Every slide uses strong visual imagery (full-bleed photography, expressive illustrations, iconic movie metaphors, kitchen/carpenter scenes, or real screenshots) to trigger curiosity, laughter, or surprise.
   - Visuals occupy **50% to 100% of the 1280×720 canvas**.
3. **High-Energy Physical Stage Presence & Showmanship**:
   - Move intentionally across the stage, step toward the screen to point at visual details, ask the room for a show of hands, use dramatic pauses, and act out metaphors.
   - Speaker notes (`<!-- note -->`) read like a **keynote performance script** with explicit `[STAGE: ...]` movement cues, `CLICK:` cues, audience interaction questions, and storytelling beats.
4. **High-Contrast Light/Dark Switching**:
   - Dramatic hooks, cover slides, section dividers, and punchline quotes use a **full-bleed dark/photo canvas (`#000000`)** with bold white (`#FFFFFF`) or neon-yellow (`#FFFF00`) text overlays.
   - Visual split slides and keyword lists use a **clean white canvas (`#FFFFFF`)** with crisp black (`#000000`) `Verdana`/`Tahoma` typography and edge-to-edge right-hand visuals.

---

## 2. Canvas & Geometry Grid

- **Canvas Resolution**: `1280 × 720 px` (16:9 widescreen).
- **Standard Horizontal Margin**: `x = 88px` (left/right safe margin; standard full-width content span `w = 1104px`).
- **Standard Header Zone**: `x = 88px`, `y = 31px–40px`, `w = 1104px`, `h = 80px–139px`.
- **Standard Body Zone**: `x = 88px`, `y = 191px–236px`, `h = 456px`.
- **Footer & Progress Chrome**:
  - Bottom progress bar (`.slide-progress-bar`): `y = 704px`, `h = 16px`, fill `#A9A9A9`, width growing proportionally `(slide_index / total_slides) * 1280px`.
  - Bottom-right progress pie indicator (`.slide-progress-pie`): `28 × 28px` conic-gradient (`#A9A9A9` / `#FFFFFF` with `#D3D3D3` border).

---

## 3. Color Palette

### Primary Surfaces & Text

| Token Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Canvas Light (`--bg-primary`)** | `#FFFFFF` | Default background for content, split-screen, and diagram slides |
| **Canvas Dark (`--bg-dark`)** | `#000000` | Cover slides, chapter dividers, quote slides, and full-bleed photo backdrops |
| **Surface Muted (`--bg-surface`)** | `#E7E6E6` / `#F1EDE6` | Subtle accent surfaces and prompt text on dark overlays |
| **Surface Warm Banner** | `#82766A` | Lower-third horizontal banner (`h = 260px`) behind chapter titles on full-bleed illustrations |
| **Text Primary (Light Canvas)** | `#000000` | Default titles, keywords, and labels on white slides |
| **Text Primary (Dark Canvas)** | `#FFFFFF` | Titles, subtitles, and quotes over dark/photo backgrounds |
| **Progress Chrome Gray** | `#A9A9A9` / `#D3D3D3` | Bottom progress bar and corner progress pie chart |

### High-Impact Semantic Accents

| Accent Role | Hex | Usage in Slides |
| :--- | :--- | :--- |
| **Punchline Yellow** | `#FFFF00` / `#FEE600` | High-impact takeaway text on dark backgrounds and highlight badges |
| **Warning / Pipeline Amber** | `#FFC000` / `#ED7D31` | Stage badges, backlog dividers, and warm highlights |
| **Culture / Activity Green** | `#92D050` / `#00FF00` | Positive emphasis in statements (e.g., *"CULTURE"*, *"continuous"*) |
| **Alert / Problem Red** | `#FF0000` | Provocative problem questions and `=>` takeaway arrows |
| **Technical Teal / Mint** | `#67D0AB` | Giant incident/case-study numbers and callouts |
| **Link / Reference Blue** | `#0070C0` | Standard hyperlinks, card top borders, and keyword bullets |

---

## 4. Typography Scale

- **Primary Display & Narrative Sans**: `Verdana` — wide aperture, high x-height, unmistakable clarity on conference projectors.
- **Secondary Technical Sans**: `Tahoma` — crisp labels, metadata footers, and compact badges.
- **Size Hierarchy (`1280×720`)**:
  - **Mega Chapter Hero**: `86px–150px` Bold
  - **Closing / Case-Study Hero**: `64px–88px` Bold
  - **Statement / Split Headline**: `48px–60px` Bold
  - **Cover / Chapter Banner Title**: `42px–52px` Bold Italic
  - **Standard Layout Header**: `36px–42px` Bold
  - **Keyword List Items**: `28px–34px` Regular/Bold
  - **Footer & Attribution**: `12px–14px` Regular (`Tahoma`)

---

## 5. Layout Blueprints (`talks/_templates/showman-talk/`)

Pair this style with the 14 Showman layout blueprints in [talks/_templates/showman-talk/talk.md](../talks/_templates/showman-talk/talk.md):

1. **Header / Title Cover** (`01-header-title-slide.md`) — Full-bleed cover photo + dark lower-third banner.
2. **"Who am I?" Bio** (`02-who-am-i-bio.md`) — Left 5-photo collage + Right bold bio & social handles.
3. **Chapter — Lower Banner** (`01-chapter-lower-banner.md`) — Full-bleed chapter illustration + warm `#82766A` lower-third band.
4. **Chapter — Dark Mega Hero** (`02-chapter-mega-dark.md`) — Dark backdrop + huge centered title with `#00FF00` / `#FEE600` highlight.
5. **Big Statement + Pic** (`01-statement-and-pic.md`) — 4–8 word `52px` statement on left + `600×720` right-bleed picture.
6. **Keywords + `=>` Takeaway + Pic** (`02-keywords-and-pic.md`) — Headline + 3–4 short keywords + red `=>` takeaway + right-bleed picture.
7. **Mega Number / Incident + Pic** (`03-mega-number-and-pic.md`) — `88px` number/callout + 2–3 keywords + right-bleed picture.
8. **2 Columns** (`01-two-cols.md`) — Top header + 2 side-by-side visual comparison cards.
9. **3 Columns** (`02-three-cols.md`) — Top header + 3 equal visual pillar cards.
10. **4 Columns / Four Fists** (`03-four-cols.md`) — Red provocative question + 4 side-by-side pillar cards.
11. **Only Pic — Full-Bleed** (`01-only-pic-fullbleed.md`) — Zero words on slide; `1280×720` full-screen emotional image.
12. **Only Pic + Short Top Headline** (`02-only-pic-framed.md`) — 2–4 word top headline + large centered diagram/screenshot.
13. **Dark Prompt / Quote / Formula** (`03-dark-prompt-or-quote.md`) — Dark canvas + central quote/prompt box + white underline rule + `#FFFF00` punchline.
14. **Closing / Thank You & Q&A** (`01-closing-thank-you.md`) — `Thank you very much!` + `Questions?` + social links + right character/QR placeholder.

---

## 6. Narrative Stance & Stage Playbook

1. **Showman Hook + Serious Engineering Substance**: Hook the room with warmth, humor, and vivid analogies (kitchen/franchise, carpentry, movie heroes), backed underneath by rigorous architecture and real operational data.
2. **Short, Data-Backed Problem Statement**: Establish the gap quickly (e.g., high individual adoption vs. missing team/product impact) and pivot fast to actionable solutions.
3. **Intuition Over Academic Jargon**: Replace dense theory with a 30-second intuitive visual or concrete failure story.
4. **Timeless Fundamentals Over Ephemeral Hype**: Anchor takeaways on enduring engineering habits rather than transient version numbers.
5. **Direct, Natural Punchlines**: Write punchlines that land immediately for international technical audiences (*"Models change. Fundamentals stay. Build the kitchen."*).
