---
name: slide-components
description: 'Reusable HTML and CSS assets for SlideCraft Showman, Business, Retrospective, RBI, and Cyberpunk presentations. Use when authoring slide layouts, choosing components, or generating styled HTML decks.'
---

# SlideCraft Slide Components

Use these standard CSS stylesheets and HTML component assets when authoring slides or assembling HTML views in SlideCraft.

## Bundled Stylesheets

Inline the required stylesheets into generated HTML views:

- [common.css](./assets/css/common.css) — Shared 1280×720 16:9 canvas geometry, blackout overlay, and SlideCraft brand mark.
- [theme-showman.css](./assets/css/theme-showman.css) — **Showman** keynote style (`showman`, formerly `matthias` / `matthias_personal_slide_style`), featuring light/dark canvas switching, Verdana/Tahoma typography, semantic accents (`#FFFF00`, `#92D050`, `#FFC000`, `#67D0AB`), and bottom progress chrome. ([theme-matthias.css](./assets/css/theme-matthias.css) is retained for legacy reference.)
- [theme-business.css](./assets/css/theme-business.css) — **Business** executive & architecture style (`business`), featuring slate-white surfaces, deep navy covers, action-title headers (`.biz-header`), structured cards (`.biz-card`), KPI scorecards (`.biz-kpi-card`), and decision synthesis bars (`.biz-takeaway`).
- [theme-retrospective.css](./assets/css/theme-retrospective.css) — **Retrospective & Checkpoint** style (`retrospective`), featuring a warm dot-grid whiteboard (`#FAF7F0`), colorful sticky notes (`.retro-sticky`), Sailboat 4-quadrant boards (`.retro-sailboat`), taped Polaroid flipchart frames (`.retro-photo-frame`), dot-voting pills (`.retro-votes`), and Working Group Champion cards (`.retro-champion-card`, `.retro-owner`).
- [theme-rbi.css](./assets/css/theme-rbi.css) — **RBI Corporate** style (`rbi`) with Amalia typography, `#225B45` forest green covers, `#FEE600` yellow highlights, and `#F1EDE6` warm gray surfaces.
- [theme-matthias-cyberpunk.css](./assets/css/theme-matthias-cyberpunk.css) — **Showman-Cyberpunk** neon HUD overlay (`showman-cyberpunk`).
- [theme-cyberpunk.css](./assets/css/theme-cyberpunk.css) — Pure SlideCraft **Cyberpunk** theme (`cyberpunk`).
- [components.css](./assets/css/components.css) — Shared grid layouts (`.grid-2col`, `.grid-3col`), cards (`.card-cyber`), metric boxes (`.metric-box`), callouts (`.callout`), tables, math containers, and cross-theme structural fallbacks for `.biz-*` and `.retro-*` classes.
- [presenter.css](./assets/css/presenter.css) — 3-column Presenter Cockpit layout, Chapter Browser, scaled viewports, and Change Mode popover styles.

## Reusable HTML Component Templates

Copy and adapt these HTML component templates when authoring slide bodies under `talks/<talk-name>/slides/`:

1. **Two-Column Split Layout**: [two-column-split.html](./assets/components/two-column-split.html) — Side-by-side `.grid-2col` comparison with `.card-cyber`.
2. **Metric Highlight Box**: [metric-box.html](./assets/components/metric-box.html) — High-impact numeric callout (`.metric-box`, `.metric-value`, `.metric-label`, `.metric-desc`).
3. **Callout Block**: [callout.html](./assets/components/callout.html) — Emphasized conference quote or takeaway (`blockquote.callout.green`).
4. **Mathematical Equation Block**: [math-block.html](./assets/components/math-block.html) — Centered display math block (`.math-block`).
5. **Business Executive Summary**: [business-exec-summary.html](./assets/components/business-exec-summary.html) — Action-title header + 3-pillar `.biz-card` summary + `.biz-takeaway` decision bar.
6. **Retrospective Sailboat Board**: [retro-sailboat.html](./assets/components/retro-sailboat.html) — 4-quadrant Sailboat synthesis (`.retro-sailboat` with `sun`, `wind`, `anchor`, and `iceberg` sticky zones).
7. **Retrospective Flipchart + Synthesis Split**: [retro-flipchart-split.html](./assets/components/retro-flipchart-split.html) — Left `.retro-photo-frame` Polaroid flipchart photo + Right synthesized sticky clusters and room check-in banner.
8. **Retrospective Champions Grid**: [retro-champions-grid.html](./assets/components/retro-champions-grid.html) — Working group ownership cards (`.retro-champion-card`) with `👤` `.retro-owner` badges and volunteer slots.

## Example

For a Checkpoint Meeting board slide, copy [retro-flipchart-split.html](./assets/components/retro-flipchart-split.html) to pair a workshop flipchart photo (`bilder/*.jpg`) with legible digital sticky notes, or use [business-exec-summary.html](./assets/components/business-exec-summary.html) for an executive steering slide.

