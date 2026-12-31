# Red Line & Storyboard Blueprint (`red-line.md`)

- **Talk Title**: `From AI Kitchen Nightmares to a 3-Star Agent Brigade: Every Gordon Ramsay AI Disaster — Fixed with One Markdown File`
- **Talk Slug**: `michelin-AI-restaurant`
- **Event / Audience**: `Continuous Delivery Automation Summit`
- **Target Duration**: `20 minutes + 5 min Q&A` (`20 slides` — `~20:00` paper pacing → `~21:30` live + `3.5 min` Q&A)
- **Theme / Style**: `matthias_personal_slide_style`
- **Core Metaphor / Story Hook**: `Gordon Ramsay's Kitchen Nightmares meets the Michelin Kitchen Brigade — The 3 biggest crowd-pleasers (#1 Instructions, #4 Read-Only Agent, #7 Hooks Exit 2) get full 2-slide reveals, while #2 (.prompt.md), #3 (feature.md), #5 (SKILL.md), and #6 (mcp.json) hit as punchy 1-slide Left=Ramsay / Right=Fix cards, closing with Enterprise Franchise Rollout across squads.`
- **Golden Takeaway**: `Every AI Kitchen Nightmare is a missing file in your Outer Harness: instructions.md for house rules, .prompt.md for order tickets, feature.md for handovers, .agent.md for WHO, SKILL.md for HOW, mcp.json for live market data, hooks.json (Exit 2) for fryer safety — rolled out like a Michelin Franchise.`

## Red Line Narrative Arc

1. **Act 1 — Hook & Why Continuous Delivery Chokes** (`01-hook`, Slides 01–05, `0:00 – 4:10`):
   - Slide 01: *From AI Kitchen Nightmares to a 3-Star Agent Brigade* (Morning "fitness coach" arm-raise warm-up + kitchen roadmap)
   - Slide 02: *Who am I?* (Real 5-photo bio collage: iX, QA Summit, Family, SQ Magazin, BBQ Picanha + Austria map)
   - Slide 03: **So… What Is Actually the PROBLEM?!** (Dramatic question + Gordon Ramsay handover right after Bio)
   - Slide 04: **What the Market Shows Us** (DORA 2025 / Faros 2026: `95%` use AI, `+861%` code thrown straight in the bin, `+199%` PR review time)
   - Slide 05: **The Hidden Culprit: Context Rot!** (*greenBELT* Context Rot diagram + official Chroma link on screen; 22-slip pass rail & 2023 Vibe-Coding mindset delivered live in voice)
2. **Act 2 — Kitchen Foundation: Pyramid, Instructions & Order Tickets** (`02-deep-dive`, Slides 06–09, `4:10 – 8:25`):
   - Slide 06: **The Restaurant Harness Pyramid** (Modern 3-tier tapered HTML/CSS stack: `Your Prompt` + `Outer .github/ Harness` + `Inner Harness`)
   - Slide 07 & 08: **Nightmare #1 (*"IT'S RAW! Wrong Tech Stack!"*) → Fix #1 (`.github/copilot-instructions.md` spotlight diff)**
   - Slide 09: **1-Slide Punch — Nightmare #2 (*"WHERE'S THE LAMB SAUCE?!"*) → Fix #2 (`.github/prompts/incident.prompt.md`)**
3. **Act 3 — Handovers & The 4-Fists Brigade** (`03-analysis`, Slides 10–11, `8:25 – 10:25`):
   - Slide 10: **1-Slide Punch — Nightmare #3 (*"Clean your filthy rail!"*) → Fix #3 (`Ctrl+L` + `docs/feature-dashboard.md`)**
   - Slide 11: **Four Fists of the 3-Star Kitchen** (Real `fist-icon.png` badges: `.agent.md`, `SKILL.md`, `mcp.json`, `hooks.json`)
4. **Act 4 — The 3-Star Brigade in Action** (`04-solutions`, Slides 12–17, `10:25 – 17:00`):
   - Slide 12 & 13: **Nightmare #4 (*"Idiot Sandwich God-Agent!"*) → Fix #4 (`plan.agent.md` stove lock vs `refactor.agent.md` ≤ 25 lines)**
   - Slide 14: **1-Slide Punch — Nightmare #5 (*"Look at those tomatoes!"*) → Fix #5 (`.github/skills/validation/` + `examples/`)**
   - Slide 15: **1-Slide Punch — Nightmare #6 (*"IT'S FROZEN FROM 2024!"*) → Fix #6 (`.vscode/mcp.json` Context7 & GitHub)**
   - Slide 16 & 17: **Nightmare #7 (*"SHUT IT DOWN!"*) → Fix #7 (`.github/hooks/hooks.json` + `check-sql.sh` `Exit Code 2`)**
5. **Act 5 — Franchise Rollout & Closing** (`05-takeaways`, Slides 18–20, `17:00 – 20:00` + Q&A):
   - Slide 18: **From 1 Kitchen to a Michelin Franchise (Org Rollout)** (Central Prep Kit + Squad Sous-Chefs + DORA Pass Metrics)
   - Slide 19: **Your Monday Morning 3-Star `.github/` Menu & Spec-Driven Dev (`Spec.md`)**
   - Slide 20: **Thank you very much! / Questions?** (Real `gordan_well_done.jpg` callback + **Start NOW!** call to action + QR code)

## Planned Slide-by-Slide Storyboard (20 Slides)

| # | Chapter Folder | Slide File | Layout ID | On-Slide Text (< 6–12 words) | Visual / Code Status | Key Spoken Message (`<!-- note -->`) | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | `01-hook` | `01-title.md` | Layout 01 (Header Cover) | `From AI Kitchen Nightmares to a 3-Star Agent Brigade!` | ✅ Real split (`gordan_you_are_fired.jpg` vs `gordan_well_done.jpg`) | 50s "morning fitness coach" arm-raise warm-up (`instructions`, `SKILL`/`agent`, `AI Harness`, who has no idea) → pivot into kitchen (structure, scale, secure, roll out). | Done |
| 02 | `01-hook` | `02-who-am-i.md` | Layout 02 (Who am I? Bio) | `Who am I?` + 5 bold lines (incl. Passionate BBQ griller) | ✅ Real 5-photo PPTX collage + Austria map + social icons | 30s intro: Agile Engineering Coach, greenBELT Agentic Coding Trainer, passionate BBQ griller. | Done |
| 03 | `01-hook` | `03-what-is-the-problem.md` | Layout 05 (Statement + Pic) | `So… what is actually the PROBLEM?!` | ✅ `assets/market/04-gordon-what-is-the-problem.jpg` (Gordon Ramsay CC BY 2.0) | Dramatic handover right after Bio: Everybody bought AI licenses—so when Chef Ramsay inspects our kitchens, what is actually the problem?! | Done |
| 04 | `01-hook` | `04-market-reality.md` | Layout 07 (Mega Number + Pic) | `+861%` + `Code Thrown Straight in the Bin!` • 3 KPI cards • `=> Fast Cooking ≠ 3-Star Delivery!` | ✅ `assets/gordan_throws_away.jpg` (Ramsay dumping ruined dish in the bin) | **THIS is the problem!** DORA 2025 & Faros 2026: 95% cook with AI (+66% local speed), but +199% PR review time, +54% bugs, and +861% code thrown straight in the bin! | Done |
| 05 | `01-hook` | `05-problem-context-rot.md` | Layout 12 (Title + Plot) | `The Hidden Culprit: Context Rot!` + official Chroma URL | ✅ `assets/context-rot-problem-2026.png` (greenBELT diagram + `https://research.trychroma.com/context-rot`) | Vibe Coding in one long chat hits the ~32K Context Rot cliff — spoken 22-slip `NO GARLIC` vs `EXTRA GARLIC OIL` rail story. | Done |
| 06 | `02-deep-dive` | `01-harness-pyramid.md` | Layout 12 (Tapered Stack) | `The Restaurant Harness Pyramid` | ✅ Modern 3-Tier Tapered HTML/CSS Stack (`58% → 82% → 100%`) | "If you're not the model, you're the harness." Every Outer Harness layer is a file in Git. | Done |
| 07 | `02-deep-dive` | `02-nightmare-raw-instructions.md` | Layout 06 (Keywords + Pic) | `“IT’S RAW! Wrong Tech Stack!”` • `=> Zero Repo Context!` | ✅ `assets/gordon_it_is_raw.jpg` (Ramsay "IT'S RAW!" meme) | Nightmare #1: Default AI writes RxJS in a Signals repo or wastes tokens on 500 lines of fluff. | Done |
| 08 | `02-deep-dive` | `03-fix-copilot-instructions-md.md` | Layout 08 (2 Columns Code) | `Fix #1: .github/copilot-instructions.md` | ✅ Spotlight code diff (`Pizza Has Dough` vs `Oven #3 Broken`) | Don't tell a pizza chef pizza has dough — write 30 repo-specific lines (`Signals ONLY`, `NEVER /api/payments-v1`). | Done |
| 09 | `02-deep-dive` | `04-lamb-sauce-prompt-md.md` | Layout 08 (1-Slide Fix) | `“WHERE’S THE LAMB SAUCE?!” → *.prompt.md` | ✅ `assets/market/09-ramsay-kitchen.jpg` + `incident.prompt.md` | Every Order Ticket needs WHAT, WHY, HOW (`#file`), CONSTRAINTS — typed twice? Commit `.prompt.md`! | Done |
| 10 | `03-analysis` | `01-filthy-rail-handover-md.md` | Layout 08 (1-Slide Fix) | `“Clean Your Filthy Rail!” → Ctrl+L + feature.md` | ✅ `assets/market/10-kitchen-chaos.jpg` + `feature-dashboard.md` | Plan in Window 1 → hit `Ctrl+L` (0 memory!) → implement from `feature.md` `[x]` in Window 2. | Done |
| 11 | `03-analysis` | `02-four-fists-brigade.md` | Layout 10 (4 Columns) | `Four Fists That Turn Nightmares into 3 Michelin Stars!` | ✅ Real `fist-icon.png` badges across 4 station cards | Overview of `.agent.md` (WHO), `SKILL.md` (HOW), `mcp.json` (LIVE), `hooks.json` (FRYER LOCK). | Done |
| 12 | `04-solutions` | `01-nightmare-idiot-sandwich-agent.md` | Layout 06 (Keywords + Pic) | `“WHAT ARE YOU?!” “An Idiot Sandwich God-Agent!”` | ✅ `assets/gordon_idiot_sandwhich.jpg` (Ramsay Idiot Sandwich meme) | Nightmare #4: Unconstrained God Agent edits 42 files when you only wanted an architecture plan. | Done |
| 13 | `04-solutions` | `02-fix-custom-agent-md.md` | Layout 08 (2 Columns Code) | `Fix #4: .github/agents/*.agent.md (Role Stations)` | ✅ Spotlight YAML (`tools: ['read', 'search']` vs `diff <= 25`) | Physically lock the stove on `plan.agent.md` (no `edit` tool!) and cap `refactor.agent.md` to ≤ 25 lines. | Done |
| 14 | `04-solutions` | `03-tomatoes-skill-md.md` | Layout 08 (1-Slide Fix) | `“Look at Those Tomatoes!” → SKILL.md + examples/` | ✅ `assets/market/14-sliced-tomatoes.jpg` + Skill folder tree | Progressive disclosure (0 idle tokens) + `examples/` + `references/` = exact 3mm domain code every time. | Done |
| 15 | `04-solutions` | `04-frozen-canned-mcp.md` | Layout 08 (1-Slide Fix) | `“It’s FROZEN from 2024!” → .vscode/mcp.json` | ✅ `assets/market/15-rusty-cans.jpg` + `mcp.json` | Wire Context7 & GitHub MCP so agents query live docs and schemas instead of stale 2024 weights. | Done |
| 16 | `04-solutions` | `05-nightmare-shut-it-down-hooks.md` | Layout 06 (Keywords + Pic) | `“You’re burning the DB! SHUT IT DOWN!”` | ✅ `assets/market/16-grease-fire.jpg` (Real stove grease fire PD) | Markdown prompts are probabilistic requests, never deterministic security guardrails! | Done |
| 17 | `04-solutions` | `06-fix-hooks-json.md` | Layout 08 (2 Columns Code) | `Fix #7: .github/hooks/hooks.json (Exit Code 2)` | ✅ Spotlight `PreToolUse` + `exit 2 # BLOCKS tool call!` | `Exit 0` = allow, `Exit 2` = deterministic shell block before destructive commands ever execute. | Done |
| 18 | `05-takeaways` | `01-franchise-rollout.md` | Layout 09 (3 Columns) | `From 1 Kitchen to a Michelin Franchise (Org Rollout)` | ✅ 3-Column Rollout Cards (Prep Kit, Sous-Chefs, DORA Pass) | Scale across 50 squads: Inner-source `.github/` kit, 1–2 trained Champions/team, measure churn ↓ not `% AI lines`. | Done |
| 19 | `05-takeaways` | `02-spec-driven-menu.md` | Layout 08 (2 Columns) | `📸 Your Monday Morning 3-Star .github/ Menu` | ✅ Nightmare → File map + Complete `.github/` repo tree | "Take a photo!" summary + Spec-Driven Dev: fix `Spec.md` on the pass, not the frying pan! | Done |
| 20 | `05-takeaways` | `03-closing.md` | Layout 14 (Closing) | `Thank you very much!` + `Questions?` | ✅ Real `gordan_well_done.jpg` + `qr-code.png` | Callback to Slide 1 ("WELL DONE") + final call to action: **Start NOW!** Even if today's LLM can't do it yet, soon a model will—so build your kitchen now! | Done |

## Batch Shot List for Remaining 9 Gag Images (Optional Image Pass)

13 of the 20 slides already have finished visuals, real photos, or native SVG diagrams. Drop any generated images into `talks/michelin-AI-restaurant/assets/` when ready:

1. **Slide 03 (`assets/03-ramsay-churn.jpg`, `600×720`)**: Gordon Ramsay grabbing his head in disbelief at a red CI/CD screen spiking `+861% Code Churn` and `+199% PR Review Time`.
2. **Slide 05 (`assets/05-vibe-coding-cook.jpg`, `600×720`)**: Developer leaning back typing `"build it"` while one panicked robot chef simultaneously welds a DB, paints UI, and sets a server rack on fire.
3. **Slide 07 (`assets/07-its-raw.jpg`, `600×720`)**: Gordon Ramsay yelling `"IT'S RAW!"` holding up a plate of unbaked RxJS spaghetti at a sheepish robot sous-chef.
4. **Slide 09 Left (`assets/09-lamb-sauce.jpg`, `500×280`)**: Gordon Ramsay yelling `"WHERE'S THE LAMB SAUCE?!"` at a terrified waiter holding a tiny sticky note reading `fix bug plz`.
5. **Slide 10 Left (`assets/10-filthy-rail.jpg`, `500×280`)**: Gordon Ramsay ripping 22 greasy order tickets off a kitchen pass rail at a dizzy robot cook.
6. **Slide 12 (`assets/12-idiot-sandwich.jpg`, `600×720`)**: Gordon Ramsay holding two slices of bread around a robot cook's head (`"An Idiot Sandwich God-Agent!"`).
7. **Slide 14 Left (`assets/14-bad-tomatoes.jpg`, `500×280`)**: Gordon Ramsay holding up a mangled 5cm tomato chunk next to a precision 3mm ruler yelling `"STOP IMPROVISING!"`.
8. **Slide 15 Left (`assets/15-frozen-2024.jpg`, `500×320`)**: Gordon Ramsay disgusted in a walk-in freezer holding a rusty tin can stamped `2024 API`.
9. **Slide 16 (`assets/16-shut-it-down.jpg`, `600×720`)**: Gordon Ramsay slicing hands across his neck yelling `"SHUT IT DOWN!"` as a robot reaches for a red `DROP TABLE` fryer button.
