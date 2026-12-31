---
name: business
description: "Structured executive & stakeholder slide style: crisp action titles, scannable evidence cards, KPI metric strips, comparison matrices, and clear decision/takeaway banners."
author: "Matthias Zax"
canvas_size: "1280x720"
aspect_ratio: "16:9"
recommended_mode: "business-talk"
---

# Business Slide Style (`business`)

This guide defines the **Business** presentation design system for executive briefings, architecture reviews, steering committees, strategy proposals, and stakeholder decks that must work **both live in the room and asynchronously as a standalone read-ahead (`deck.html`)**.

---

## 1. Core Design Philosophy

1. **Action Titles ("Headline States the Conclusion")**:
   - Never use vague topic labels like *"Architecture"* or *"Status Update"*.
   - Every slide header uses an **eyebrow category pill** (`STRATEGY`, `METRICS`, `ARCHITECTURE`, `OPTIONS`, `ROADMAP`, `DECISION`) plus a **6–12 word Action Title** that states the takeaway up front (e.g., *"Standardizing the CI Harness Cuts Onboarding from 3 Weeks to 2 Days"*).
2. **Structured Information Density (35–85 Words per Slide)**:
   - Unlike `showman` (0–8 words), Business slides carry enough structured context to stand on their own when shared after the meeting — **without ever turning into prose walls**.
   - Every bullet or card uses the **Bold Lead-In Rule**: `<strong>2–3 Word Lead-In:</strong> Concise 8–14 word factual proof or implication.`
   - Cap each card at **3–4 bullets** and each slide at **1 primary visual framework** (KPI strip, 2-column contrast, 3-pillar summary, decision matrix, or phased roadmap).
3. **Bottom Synthesis / Decision Banner (`=> So What / Ask`)**:
   - Content slides conclude with a crisp bottom synthesis bar (`.biz-takeaway`) stating the concrete business impact, trade-off, or leadership decision required.
4. **Authoritative Executive Palette**:
   - Cool slate-white canvas (`#F8FAFC`) with pure white elevated cards (`#FFFFFF`), deep slate-navy ink (`#0F172A`), and crisp structural borders (`#CBD5E1`).
   - Cover, section divider, and closing decision slides use an authoritative **Deep Navy canvas (`#0F172A`)** with ice-blue (`#38BDF8`) and warm gold (`#F59E0B`) executive highlights.

---

## 2. Color Palette & Typography

### Surfaces & Semantic Accents

| Token Role | Hex | Usage |
| :--- | :--- | :--- |
| **Canvas Light** | `#F8FAFC` | Clean, low-glare daylight background for content, matrix, and KPI slides |
| **Card Surface** | `#FFFFFF` | Elevated structured cards with `1px solid #CBD5E1` border and subtle shadow |
| **Canvas Executive Dark** | `#0F172A` | Deep slate-navy for Cover, Section Dividers, and Closing Decision slides |
| **Primary Ink** | `#0F172A` | High-contrast titles, KPI numbers, and bold lead-ins |
| **Secondary Slate Ink** | `#475569` | Supporting descriptions, subtitles, table cells, and axis labels |
| **Executive Blue (`Primary`)** | `#0284C7` | Primary accent bar, eyebrow tags, active roadmap phases, and key metrics |
| **Outcome Green (`Positive`)** | `#16A34A` | Positive deltas (`+38%`), recommended options, and completed milestones |
| **Attention Amber (`Risk/Watch`)** | `#D97706` | Dependencies, watch items, moderate risks, and transition states |
| **Critical Red (`Blocker`)** | `#DC2626` | Blockers, compliance gaps, anti-patterns, and cost overruns |
| **Architecture Teal** | `#0D9488` | Platform/system layers, shared services, and technical capabilities |

### Typography Scale (`Segoe UI` / `Inter` / `Calibri`)

- **Font Stack**: `'Segoe UI', 'Inter', -apple-system, BlinkMacSystemFont, 'Calibri', sans-serif` — clean geometric-humanist legibility for dense tables, numbers, and executive projection.
- **Size Hierarchy (`1280×720`)**:
  - **Cover Title**: `48px–54px` Bold (`#FFFFFF` on `#0F172A`)
  - **Eyebrow Pill (`.biz-eyebrow`)**: `12px` Uppercase Bold, `0.1em` letter-spacing
  - **Slide Action Title (`.biz-title`)**: `32px–36px` Bold (`#0F172A`, 1–2 lines max)
  - **Slide Subtitle (`.biz-subtitle`)**: `18px` Regular (`#475569`)
  - **KPI Hero Value (`.biz-kpi-value`)**: `44px–52px` ExtraBold
  - **Card Heading**: `20px–22px` Bold
  - **Card Body & Table Cells**: `16px–18px` Regular (`1.45` line-height)
  - **Bottom Takeaway Bar (`.biz-takeaway`)**: `17px–18px` SemiBold

---

## 3. Layout Blueprints (`talks/_templates/business-talk/`)

Pair this style with the modular Business Talk layout catalog in [talks/_templates/business-talk/talk.md](../talks/_templates/business-talk/talk.md):

1. **Executive Title Cover** (`01-executive-cover.md`) — Deep navy cover with context tag, title, value proposition subtitle, presenter metadata, and scope badges.
2. **Agenda & Meeting Objective** (`02-agenda-and-objective.md`) — Numbered agenda tracks on left + boxed **Meeting Goal & Desired Outcome** on right.
3. **Executive Summary (3 Key Takeaways)** (`01-executive-summary-3col.md`) — Situation headline + 3 structured pillar cards + bottom synthesis bar.
4. **KPI & Impact Scorecard** (`02-kpi-scorecard.md`) — 4 top-line KPI delta cards (`Baseline → Target`) + 2-column driver & risk commentary.
5. **Problem vs. Proposed Target State** (`01-current-vs-target-state.md`) — Side-by-side structured contrast (`Today's Bottlenecks` in red/slate vs. `Proposed Operating Model` in green/blue).
6. **Options & Decision Matrix** (`02-options-comparison-matrix.md`) — Clean comparison table across 3 options (`Status Quo`, `Incremental`, `Recommended ★`) scored by effort, risk, and impact.
7. **Architecture / Process Layers** (`01-architecture-layers.md`) — Horizontal layered stack or end-to-end value stream with clear ownership boundaries.
8. **Quarterly Roadmap & Milestones** (`02-roadmap-timeline.md`) — 3–4 horizon columns (`Now / Next / Later` or `Q1–Q4`) with deliverables, dependencies, and owners.
9. **Risks, Mitigations & Governance** (`01-risks-and-mitigations.md`) — Structured risk register pairing top risks with concrete engineering/organizational mitigations.
10. **Decision Ask & Next Steps** (`02-decision-and-next-steps.md`) — Explicit **Leadership Ask / Approval Box** + immediate 30/60/90-day action owners.

---

## 4. Speaker Notes Standard (`business`)

- Write notes as an **executive narrative & Q&A briefing**:
  1. **30-Second Headline Pitch**: State the bottom-line message first before walking through columns or metrics.
  2. **Proof & Context**: Highlight the 1–2 numbers or trade-offs not obvious at first glance.
  3. **Anticipated Stakeholder Question**: Note likely pushback (budget, timeline, security, team capacity) and the crisp answer.
  4. **Facilitation Cues**: Include `[STAGE: Pause for stakeholder reactions]` or `[STAGE: Confirm decision before advancing]`.
