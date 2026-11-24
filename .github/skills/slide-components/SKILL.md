---
name: slide-components
description: 'Reusable HTML and CSS assets for SlideCraft Cyberpunk presentations. Use when authoring slide layouts, choosing components, or generating styled HTML decks.'
---

# SlideCraft Slide Components

Use these standard CSS stylesheets and HTML component assets when authoring slides or assembling HTML views in SlideCraft.

## Bundled Stylesheets

Inline the required stylesheets into generated HTML views:

- [theme-cyberpunk.css](./assets/css/theme-cyberpunk.css) — Core Cyberpunk color tokens, typography, and 16:9 slide frame rules.
- [theme-matthias.css](./assets/css/theme-matthias.css) — Matthias Zax personal slide style (`matthias_personal_slide_style`), featuring light/dark canvas switching, Verdana/Tahoma typography, semantic accents (`#FFFF00`, `#92D050`, `#FFC000`, `#67D0AB`), and bottom progress bar/pie chrome.
- [theme-matthias-cyberpunk.css](./assets/css/theme-matthias-cyberpunk.css) — Optional neon overlay for Matthias-style talks. Load after `theme-matthias.css` and `components.css` and add `slide-dark` to every `<section class="slide">`; remaps the `mz-*` components and inline light-mode colors to a cyberpunk look.
- [components.css](./assets/css/components.css) — Grid layouts (`.grid-2col`, `.grid-3col`), cards (`.card-cyber`), metric boxes (`.metric-box`), callouts (`.callout`), tables, and math containers.
- [presenter.css](./assets/css/presenter.css) — 3-column Presenter Cockpit layout, Chapter Browser, scaled viewports, and Change Mode popover styles.

## Reusable HTML Component Templates

Copy and adapt these HTML component templates when authoring slide bodies under `talks/<talk-name>/slides/`:

1. **Two-Column Split Layout**: [two-column-split.html](./assets/components/two-column-split.html) — Side-by-side `.grid-2col` comparison with `.card-cyber` and `.highlight-cyan`.
2. **Metric Highlight Box**: [metric-box.html](./assets/components/metric-box.html) — High-impact numeric callout (`.metric-box`, `.metric-value`, `.metric-label`, `.metric-desc`).
3. **Cyber Callout Block**: [callout.html](./assets/components/callout.html) — Emphasized conference quote or golden rule (`blockquote.callout.green`).
4. **Mathematical Equation Block**: [math-block.html](./assets/components/math-block.html) — Centered display math block (`.math-block`).

## Example

When creating a comparison slide, copy the structure from [two-column-split.html](./assets/components/two-column-split.html) into the slide body and pair it with a bottom quote from [callout.html](./assets/components/callout.html).

