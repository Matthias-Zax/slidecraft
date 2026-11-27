---
name: matthias-personal-slide-style
description: "Abstracted visual, structural, typographic, and rhetorical slide style of Matthias Zax, derived from reference PowerPoint decks in slides_pptx/."
author: "Matthias Zax"
canvas_size: "1280x720"
aspect_ratio: "16:9"
source_decks:
  - "AI's Impact on IT and Carpentry_Testing.pptx"
  - "DevSecOps - FH_StPolten.pptx"
---

# Matthias Zax — Personal Slide Style (`matthias_personal_slide_style`)

This document abstracts the personal presentation design system, layout archetypes, color palette, typography, and speaker-note storytelling style of **Matthias Zax**, derived from the extracted decks in [slides_pptx/](slides_pptx):

- [AI's Impact on IT and Carpentry_Testing.md](slides_pptx/AI's%20Impact%20on%20IT%20and%20Carpentry_Testing.md) (33 slides, TestBustersDay 2023)
- [DevSecOps - FH_StPolten.md](slides_pptx/DevSecOps%20-%20FH_StPolten.md) (58 slides, FH St. Pölten / Meetup)

---

## 1. Core Design Philosophy

1. **Ultra-Minimal Words on Slide ("Voice Carries the Message")**:
   - **Rule #1**: Slides are an emotional backdrop, **never** a document or handout. The audience should read a slide in **under 2 seconds** so their eyes and ears stay on Matthias.
   - **Word Budget**:
     - **60% of slides**: **0 to 6 words total** (a single big provocative question, a 2-word punchline like *"Shift left"*, *"Crowdstrike"*, *"Good Prompt => Better Output"*, or a full-screen image with zero text).
     - **30% of slides**: **Asymmetric Visual Split** — a 4–8 word headline on the left (`48pt–54pt`) paired with a huge emotional/humorous picture on the right (`50%–60%` of the canvas).
     - **10% of slides**: **Short Keyword List** — max 3–5 bullets of **2 to 5 words each** (e.g., `Main idea`, `Conditions`, `Flow`, `Placeholders`), ending with `=> Takeaway!`. Never write full sentences or paragraphs in bullets!
   - **No Subtitles or Card Paragraphs**: Do not clutter slides with secondary explanation paragraphs or multi-column text boxes. All explanations, numbers, and stories come 100% from Matthias's live voice.
2. **Picture-Driven Emotion & Entertainment**:
   - Every slide uses strong visual imagery (full-bleed photography, expressive AI illustrations, movie references like *Bud Spencer & Terence Hill*, kitchen/carpenter scenes, dramatic metaphors, or real screenshots) to trigger curiosity, laughter, or surprise.
   - Visuals take up **50% to 100% of the 1280×720 canvas**.
3. **High-Energy Physical Stage Presence & Showmanship**:
   - Matthias moves constantly across the stage, steps toward the screen to point at a visual detail, asks the audience for a show of hands, uses dramatic pauses, and acts out metaphors (e.g., miming a carpenter's tool belt or a chef pinning order tickets).
   - Speaker notes (`<!-- note -->`) are written like a **stand-up / keynote performance script** with explicit `[STAGE: ...]` movement cues, `CLICK:` cues, audience interaction questions, and storytelling beats.
4. **High-Contrast Light/Dark Switching**:
   - Dramatic hooks, cover slides, section dividers, and punchline quotes use a **full-bleed dark/photo canvas (`#000000`)** with bold white (`#FFFFFF`) or neon-yellow (`#FFFF00`) text overlays.
   - Visual split slides and keyword lists use a **clean white canvas (`#FFFFFF`)** with crisp black (`#000000`) `Verdana`/`Tahoma` typography and edge-to-edge right-hand visuals.

---

## 2. Canvas & Geometry Grid

- **Canvas Resolution**: `1280 × 720 px` (`12192000 × 6858000 EMU`, 16:9 widescreen).
- **Standard Horizontal Margin**: `x = 88px` (left/right safe margin; standard full-width content span `w = 1104px`).
- **Standard Header Zone**: `x = 88px`, `y = 31px–40px`, `w = 1104px`, `h = 80px–139px`.
- **Standard Body Zone**: `x = 88px`, `y = 191px–236px`, `h = 456px`.
- **Corner Badge / Tool Icon Slot**: Small square or rectangular badge (`65×65px` to `118×118px`) anchored in the top-left (`x = 8px–20px, y = 4px–20px`) or top-right (`x = 1133px–1165px, y = 5px–20px`) corner to indicate the tool/AI generator used (e.g., DALL·E, Midjourney, GitHub logo, security fist icon).
- **Footer & Progress Chrome** *(Lecture / Deep-Dive Variant)*:
  - Bottom progress bar (`POWER_USER_PROGRESS_BAR`): `y = 704px`, `h = 16px`, fill `#A9A9A9`, width growing proportionally `(slide_index / total_slides) * 1280px`.
  - Bottom-right progress pie indicator (`POWER_USER_PROGRESS_PIE`): `x = 1246.7px`, `y = 686.7px`, `33.3 × 33.3px` (`#A9A9A9` / `#FFFFFF` with `#D3D3D3` border).
  - Date (`x = 88px, y = 667px`) and Slide Number (`x = 904px–1128px, y = 667px`).

---

## 3. Color Palette

### Primary Surfaces & Text

| Token Role | Hex / Value | Usage |
| :--- | :--- | :--- |
| **Canvas Light (`bg1`)** | `#FFFFFF` | Default background for content, split-screen, and diagram slides |
| **Canvas Dark (`tx1` / Full-bleed)** | `#000000` | Cover slides, chapter dividers, quote slides, and full-bleed photo backdrops |
| **Surface Muted (`bg2`)** | `#E7E6E6` / `#F1EDE6` | Subtle geometric accent shapes (e.g., vertical polygon behind interactive Q&A/Menti slides) and prompt text on dark overlays |
| **Surface Warm Banner** | `#82766A` | Lower-third horizontal banner (`y = 428px, h = 292px`) behind section titles on full-bleed illustration slides |
| **Text Primary (Light Canvas)** | `#000000` | Default titles, bullets, and labels on white slides |
| **Text Primary (Dark Canvas)** | `#FFFFFF` | Titles, subtitles, and quotes over dark/photo backgrounds |
| **Progress Chrome Gray** | `#A9A9A9` / `#D3D3D3` | Bottom progress bar and corner progress pie chart |

### High-Impact Semantic Accents

Matthias uses saturated, high-contrast spot colors sparingly to highlight a single key phrase, takeaway, or diagram lane:

| Accent Role | Hex | Usage in Slides |
| :--- | :--- | :--- |
| **Punchline Yellow** | `#FFFF00` / `#FEE600` | High-impact takeaway text on dark backgrounds (e.g., *"Good Prompt => Better Output"* at `60pt`) & RBI corporate highlights |
| **Warning / Pipeline Amber** | `#FFC000` / `#ED7D31` | Pipeline stage badges (`Triggers`), backlog divider background, and warm highlights |
| **Culture / Activity Green** | `#92D050` / `#00FF00` | Positive emphasis in titles (e.g., *"The most important competence is CULTURE"*, *"continuous"* highlight) and pipeline `Activities` lane border/fill |
| **Alert / Problem Red** | `#FF0000` | Provocative problem questions (e.g., *"How we can rid of these security vulnerabilities?"*) |
| **Technical Teal / Mint** | `#67D0AB` | Big incident/case-study callouts (`66pt` bold Verdana: *"Crowdstrike"*, *"log4j"*) and pipeline `Triggers` container border |
| **Link / Reference Blue** | `#0070C0` / `#4472C4` | Standard hyperlinks and reference subtitles (e.g., OWASP Top 10 URL) |

---

## 4. Typography Scale

### Font Families

1. **Primary Display & Narrative Sans**: `Verdana` (used across 100% of *AI's Impact on IT* and for signature bio, incident callouts, and hero slides in *DevSecOps*). Wide aperture, high x-height, unmistakable clarity on projectors.
2. **Secondary Technical & Lecture Sans**: `Tahoma` (used for dense technical lists, security testing breakdowns, pipeline labels, and 9pt image attribution URLs in *DevSecOps*).
3. **Corporate / Infographic Sans**: `Amalia` (`Amalia Light` / `Amalia Medium`) when embedding company fact-sheet slides.

### Size Hierarchy (`pt` -> `px` at 1280×720)

| Element Type | PPTX Size (`pt`) | CSS Equivalent (`px`) | Weight & Style |
| :--- | :--- | :--- | :--- |
| **Mega Chapter Hero** (*"The Hallelujah"*) | `115pt` | `~153px` | Regular, centered or left-aligned |
| **Closing / Case-Study Hero** (*"Thank you!"*, *"Crowdstrike"*) | `66pt – 72pt` | `~88px – 96px` | **Bold** |
| **Statement / Takeaway / Split Headline** | `48pt – 60pt` | `~64px – 80px` | Regular or **Bold** |
| **Cover Title / Chapter Banner Title** | `40pt – 44pt` | `~53px – 59px` | **Bold** (often *Bold Italic* on dark banners) |
| **Standard Slide Title / Prompt Text** | `32pt – 40pt` | `~43px – 53px` | Regular or **Bold** |
| **Big Concept List Items** (3–4 short items) | `32pt – 36pt` | `~43px – 48px` | Regular |
| **Standard Body Bullets & Bio Lines** | `18pt – 24pt` (`20pt` default) | `~24px – 32px` (`27px` default) | Regular (or **Bold** on bio slide) |
| **Contact Handles & Diagram Node Labels** | `14pt – 16pt` | `~19px – 21px` | **Bold** |
| **Image Source Attribution URL** | `9pt – 10pt` | `~12px – 13px` | Regular (`Tahoma`), bottom-right corner |

---

## 5. Signature Slide Archetypes (12 Patterns)

Every deck built in Matthias's personal style is composed from these recurring slide archetypes:

### Archetype 1: Full-Bleed Dark Cover (`cover-dark-banner`)
- **Structure**: Full-canvas background photo (`1280×720`) over a `#000000` base rectangle.
- **Overlay**: Either a dark lower-third banner (`y = 422px, w = 1156px, h = 238px`, fill `#000000`) or upper-left hero block (`x = 88px, y = 63px`).
- **Typography**: White title (`42pt–44pt`, bold/italic) + white subtitle at the bottom (`y = 582px–610px`, `20pt`) with date, event name, and `© by Matthias Zax`.
- **Attribution**: Optional `9pt` Pixabay/image source URL at bottom-right (`x = 800px, y = 699px`) or AI badge in top-left (`68×68px`).

### Archetype 2: Signature "Who am I?" Speaker Bio (`speaker-bio-collage`)
- **Identical across decks** (Slide 02 in *AI*, Slide 03 in *DevSecOps*):
- **Left Half (`x = 0..650px, y = 0..720px`)**: Edge-to-edge 5-photo personal collage arranged in two columns:
  - Col 1 (`x = 0, w = 315px`): Portrait top (`h = 411px`), hobby/action photo bottom (`y = 428px, h = 292px`).
  - Col 2 (`x = 334px, w = 317px`): Three stacked photos (`y = 0, h = 233px`; `y = 251px, h = 216px`; `y = 486px, h = 234px`).
- **Right Half (`x = 689px, w = 503px`)**:
  - Title: `Who am I?` (`40pt Verdana`, `y = 78.6px`).
  - Body (`20pt Verdana Bold`, `y = 200.7px`):
    - `Matthias Zax`
    - Role 1 (e.g., `Agile Engineering Coach – Test & Test Automation`)
    - Role 2 (e.g., `DevOps Guild Lead` / `Test Automation CoP`)
    - `Passionate BBQ griller`
    - `Conference Speaker & Author`
  - Floating visual badges on the right (`x = 945px–1062px`): Austria map silhouette (`105×105px`) and employer/community logo (`207×56px`).
  - Contact block at bottom-right (`y = 618px–677px`): LinkedIn & X/Twitter icons (`30.5×30.5px`) paired with bold `16pt Verdana` handles (`matthias-zax-40520183`, `AgileEngineerByHeart`).

### Archetype 3: Audience Icebreaker / Mentimeter Split (`interactive-menti`)
- **Left Half**: Vertical accent shape (`fill: bg2`) + centered title `What about you?` (`x = 53px, y = 233px, w = 456px`).
- **Right Half (`x = 743px..1202px`)**: Mentimeter header graphic, large centered QR code (`353×353px`), and instruction banner below.

### Archetype 4: Chapter / Section Divider (`chapter-divider`)
Two signature variants used to break the talk into chapters (e.g., *AI for prototyping*, *AI for design & development*, *Let's test it*, *Let's deploy it*, *Four fists and a Hallelujah*):
- **Variant A (Lower-Third Banner over Full-Bleed Illustration)**: Full-screen image (`1280×720`), warm gray/brown lower band (`#82766A` or `#000000`, `y = 428px, h = 292px`), title at `x = 63px, y = 550px` (`36pt–42pt`), top-left corner icon (`68×68px`).
- **Variant B (Centered Dark Photo Overlay)**: Black base (`#000000`) + full-screen atmospheric photo + large centered/upper title (`x = 160px, y = 118px, w = 960px`, `40pt–52pt` bold white, optionally with a `#00FF00` highlighted keyword).

### Archetype 5: Asymmetric Split — Big Statement + Full-Height Visual (`split-visual-right`)
- **Most frequent layout across both talks** (e.g., *Should Rudi switch his job now?*, *Come here AI "Show me your tricks"*, *SAST / DAST / IAST / RASP intros*, *The most important competence is CULTURE*):
- **Left Column (`x = 87px, y = 179px, w = 450px–535px, h = 300px`)**: Vertically centered large headline (`48pt–54pt Verdana/Tahoma`), sometimes with a key word in `#92D050` green, or a two-line acronym expansion (`48pt` acronym + `36pt` subtitle + small `111×83px` fist icon).
- **Right Column (`x = 573px–806px` to `1280px, y = 0, h = 720px`)**: Full-height edge-bleed photo or illustration (`w = 473px–720px, h = 720px`).

### Archetype 6: Content Bullets + Right Visual (`bullets-with-visual`)
- **Used for structured explanations** (e.g., *Security Testing*, *SAST / DAST / IAST / RASP details*, *10 steps to introduce DevSecOps*, *Deploy it to AWS*):
- **Header**: Standard top-left title (`x = 88px, y = 31px–40px`).
- **Left Body (`x = 88px, y = 191px, w = 611px–749px`)**:
  - 3–8 concise bullet points (`20pt–24pt`), with nested sub-bullets for examples or tool lists (`SonarQube`, `CodeQL`, `OWASP ZAP`, `Playwright`).
  - Often concludes with a takeaway arrow bullet: `=> There must be a solution!` or `=> AI will transform it to YAML syntax`.
- **Right Visual (`x = 727px–886px, w = 393px–552px, h = 720px`)**: Full-height thematic image or stacked tool logos on the right edge.

### Archetype 7: Dark Prompt / Quote Card with Underline Rule (`dark-prompt-card`)
- **Used when showing exact LLM prompts or famous quotes** (e.g., Slides 12, 18, 22, 30 in *AI*):
- **Background**: Dark background (`#000000` + subtle full-bleed background texture).
- **Content (`x = 120px–160px, y = 118px, w = 960px–1038px`)**: Bold light text (`32pt–40pt Verdana`, color `bg2` `#E7E6E6` or `#FFFFFF` or `#FFFF00`) starting with `Prompt: ...` or quotation marks `“AI won’t replace humans, BUT humans using AI will.”`.
- **Divider**: Centered horizontal white sketchy rule (`x = 417px, y = 458.6px, w = 445.5px, h = 2px`, fill `#FFFFFF`) separating the prompt/quote from the lower third.

### Archetype 8: Visual Evolution / Timeline Strip (`timeline-strip`)
- **Example**: *Why Rudi thought IT is stable…* (Slide 04 in *AI*):
- Top horizontal timeline arrow graphic (`x = 16px, y = 156px, w = 1237px, h = 103px`) spanning 6 eras (1960s Mainframe → 1980s PC → 1990s Internet → 2000s Mobile → 2010s Cloud → 2020s AI), with 6 equal-width vertical image cards (`w = ~203px–250px, y = 280px, h = 350px`) aligned side-by-side below.

### Archetype 9: Architecture / Pipeline Swimlane Matrix (`pipeline-matrix`)
- **Example**: *Secure Pipeline* (Slide 50 in *DevSecOps*):
- Top horizontal chevron/arrow header (`Secure CI / CD pipeline`, `x = 113px, y = 287px, w = 1059px, h = 62px`) across 5 columns (`Application/Feature Design`, `Coding / Code Review`, `Build / Package / Deployment`, `Testing`, `Continuously`).
- Two horizontal swimlane rectangles spanning all 5 columns (`x = 50px, w = 1141px`):
  - **Row 1 (`Triggers`, `y = 357px, h = 100px`)**: Amber label badge (`#FFC000`), teal border (`#67D0AB`).
  - **Row 2 (`Activities`, `y = 469px, h = 174px`)**: Green label badge (`#92D050`), green border (`#92D050`), containing `14pt` bold activity lists (`Thread Modeling`, `SAST`, `SCA`, `DAST`, `IAST`, `RASP`) decorated with mini fist icons (`47×35px`).

### Archetype 10: Full-Canvas Screenshot / Demo Evidence (`visual-evidence`)
- **Used for live demo fallbacks, GitHub code screenshots, and security reports** (e.g., Slides 09–11, 15, 20 in *AI*; Slides 20–24, 29–31, 36–37, 40 in *DevSecOps*):
- Either zero text or a single top title (`36pt–40pt`), with 1 or 2 large centered screenshots (`w = 880px–1257px`) showing the real tool, code diff, CVE entry, or AI output.
- Sometimes uses solid white rectangles (`fill: bg1`) as masks over parts of a screenshot to focus audience attention.

### Archetype 11: Closing / Thank You & Links (`closing-links`)
- **Structure**:
  - **Variant A (*AI* Slide 31)**: Huge bold title `Thank you very much!` (`72pt Verdana Bold`) on the left + GitHub repo links (`20pt Verdana`: `Matthias-Zax`, `Matthias-Zax/talk-rating-page`, `Matthias-Zax/password-validation-svc`) + QR code / illustration on the right.
  - **Variant B (*DevSecOps* Slide 53 & 58)**: `Questions?` (`40pt Tahoma Bold`) with LinkedIn/Twitter handles (`20pt`) over a visual background, followed by a dedicated `Links` slide (`32pt` clickable URLs) and an optional yellow (`#FFFF00`) `BackLog` divider for backup slides.

---

## 6. Speaker Notes & Rhetorical Style

When authoring speaker notes (`<!-- note --> ... <!-- endnote -->`) in Matthias's voice:

1. **Warm, Personal Opening**:
   - Always greet the audience directly (*"Hello, thank you very much for having me here..."* or *"Hello Ladies and Gentlemen, thank you very much for introducing myself..."*).
   - Frame the talk around practical engineering experience rather than abstract theory (*"I will not present you today some Gartner hypecycles... I want to tell you a story."*).
2. **Explicit `CLICK:` Synchronization Cues**:
   - Multi-bullet slides use `CLICK:` markers at the start of note paragraphs to indicate exactly when the speaker advances an animation step (e.g., `CLICK: It is a Whitebox testing approach...`).
3. **Interactive Questions & Humor**:
   - Frequent rhetorical questions to the room (*"Who knows this guy?"*, *"How much in 2031?"*, *"Ransomware will attack a company every x seconds?"*, *"Should Rudi switch his job now?"*).
   - Self-deprecating or pragmatic humor (*"Ask 10 people what they understand by security testing and you will get at least 11 different answers"*, *"Maybe not so nice – but I want to showcase the power of it"*).
4. **Embedded Reference Links & Demo Prompts**:
   - Keep live demo URLs, YouTube timestamps, Mentimeter edit links, and Pixabay image credits directly inside the speaker notes so the speaker has everything in the cockpit during delivery.

---

## 7. Mapping to SlideCraft Tokens (CSS Variables)

When applying `matthias_personal_slide_style` to a SlideCraft HTML deck, map the theme variables as follows:

- `--bg-primary`: `#ffffff` (light slides) / `#000000` (dark hero/chapter slides)
- `--bg-card`: `#f1ede6` (light card surface) / `#1a1a1a` (dark card surface)
- `--text-main`: `#000000` (on light) / `#ffffff` (on dark)
- `--text-dim`: `#44546a` (on light) / `#e7e6e6` (on dark)
- `--accent-yellow`: `#ffff00` / `#fee600` (primary high-contrast punchline accent)
- `--accent-amber`: `#ffc000` (triggers / warning accent)
- `--accent-green`: `#92d050` / `#00ff00` (culture / activities / positive highlight)
- `--accent-teal`: `#67d0ab` (case-study hero accent)
- `--accent-red`: `#ff0000` (problem / vulnerability highlight)
- `--accent-blue`: `#0070c0` (links & references)
- `--progress-bar`: `#a9a9a9` (`16px` bottom bar)
- `--font-display`: `'Verdana', 'Tahoma', Geneva, sans-serif`
- `--font-body`: `'Verdana', 'Tahoma', Geneva, sans-serif`

---

## 8. Narrative Stance & Storytelling Playbook (Live-Talk Rules)

When designing future talks and Red Lines in this repository, apply these core storytelling principles refined from live conference preparation:

1. **Showman Hook + Serious Professional Substance**:
   - Use entertaining openings, interactive audience warm-ups, and vivid analogies (e.g., kitchen/franchise, carpentry) to hook the room and earn attention—without ever letting the talk become silly or clownish.
   - Underneath the hook, the substance must be **rigorously professional**: grounded in real engineering architecture, enterprise reality, and measurable outcomes.
2. **Short, Data-Backed Problem Statement**:
   - Establish the problem quickly using credible industry reports (e.g., DORA, DX, Faros) as proof (*"the data is clear—if you want the exact numbers, check the reports"*), then pivot rapidly to the solution. Do not burn 25% of the talk dwelling on problems.
   - Highlight the **real gap**: e.g., high *individual* adoption vs. missing *team/product* impact.
3. **Intuition Over Academic Deep Dives**:
   - Explain technical root causes (e.g., Context Rot) only as deeply as needed to justify *why* the structured solution exists. If a deep dive feels too niche for the audience, replace it with a 30-second intuitive visual.
4. **Teach Timeless Fundamentals, Not Ephemeral Tools**:
   - Model names, frameworks, and UIs evolve constantly. Anchor the talk on **enduring fundamentals** (e.g., how LLMs process structured domain knowledge in Markdown files and knowledge bases) that remain true across model generations.
5. **One Transparent Rollout / Impact View**:
   - For enterprise adoption or training programs, prefer **one clean, transparent overview slide** showing progression from general foundations → individual upskilling → real team/product impact.
6. **Direct, Natural Punchlines (No Cryptic English Idioms)**:
   - Avoid clever or opaque English wordplay (like *"You are not your code"*). Write punchlines that land immediately for international audiences and match Matthias's authentic stage energy (e.g., *"Models change. Fundamentals stay. Build the kitchen."*, *"Everyone can cook now—build the kitchen first. Let's cook together!"*).

---

## 9. Visual Iteration & Layout Hygiene (SlideCraft Workflow Rules)

Lessons learned from iterating live decks with SlideCraft:

1. **Prototype Tricky Layouts as 3 Side-by-Side Browser Mockups**:
   - When a slide feels "off" (structure, hierarchy, or diagram orientation), generate a single temporary HTML file with **3 visual variations** in the session workspace and review them in the browser before touching slide Markdown. Pick a winner or combine (e.g., *"V3 visual + V2 order"*).
2. **Overview Diagrams vs. Progressive Walkthroughs**:
   - Full axis labels and brackets (e.g., `Specific ↔ Broad`, `Outer Harness / In Git`) belong on the **overview slide** where the diagram has generous width.
   - On narrow **step-by-step walkthrough slides**, strip side annotations down to clean highlight-state silhouettes so the diagram stays readable at a glance.
3. **Consistent Card/Pill Scale Over One-Off Hero Styling**:
   - Keep font sizes, border thicknesses, and pill proportions consistent with the rest of the deck. Avoid oversized custom banners that visually break the rhythm of surrounding slides.
4. **Show External Corporate PNGs As-Is (`object-fit: contain`)**:
   - When embedding existing corporate slides (e.g., company overview PNGs), render them full-bleed on `layout: title` with `object-fit: contain` rather than cropping or re-typesetting them.
5. **Verify Tooling & Config Syntax Against Official Docs**:
   - Before putting config snippets on a slide (e.g., OpenCode `.opencode/commands/*.md`, `agents/*.md`, `hooks/`, `provider/model` IDs), verify the exact schema against live documentation—never guess CLI/config conventions from memory.


