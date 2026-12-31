---
name: apply-slide-edits
description: 'Apply a Presenter Mode slide-edits Markdown file (slidecraft-slide-edits/v1) back to talks/<talk-name>/slides/**/*.md, regenerate dist/<talk-name>/*.html, and move the processed changelog to a done/ folder. Use when applying slide-edits-*.md files or running /apply-slide-edits.'
---

# Apply Slide Edits

Process unified Presenter Mode changelog files (`schema: slidecraft-slide-edits/v1`) exported from `dist/<talk-name>/presenter.html`, apply all changes back to the Markdown slide sources under `talks/<talk-name>/`, regenerate the HTML views, and archive the processed file into a `done/` folder.

## Schema & Example Asset

Read the [sample Presenter Slide Edits changelog](./assets/slide-edits-example.txt) for the exact structure of `slide-edits-YYYY-MM-DD_HH-MM-SS.md` files.

## Mandatory Input Requirement

- Require a `slide-edits-*.md` file (`schema: slidecraft-slide-edits/v1`) attached or referenced as input.
- If no `slide-edits-*.md` file is provided, stop and ask the user to attach or specify the path to the `slide-edits-*.md` file before making changes.

## Application Workflow

1. **Verify Input**: Confirm that the `slide-edits-*.md` file exists and uses `schema: slidecraft-slide-edits/v1`. Read its `talk` frontmatter field (or infer the talk folder from `Source File`).
2. **Parse & Apply Slide Changes**:
   - For each slide section referencing `talks/<talk-name>/slides/<chapter>/<slide>.md`:
     - Open the referenced Markdown slide file.
     - **Whole-Slide Comment**: Execute the slide-level instruction on the slide's YAML frontmatter (`title`, `subtitle`, `chapter`, `footer`, `layout`), body content, or speaker notes. If the comment asks to delete the slide, remove the `.md` slide file.
     - **Element Changes**: Map changes on `.slide-title`, `.slide-subtitle`, `.slide-tag`, or `.footer-quote` back to the slide's YAML frontmatter (`title`, `subtitle`, `chapter`, `footer`), and apply body text/HTML edits to the Markdown body while preserving SlideCraft component classes (`<strong>`, `.card-cyber`, `.callout`, `.metric-box`).
     - **Section Comments**: Locate the target section (`Target Section` selector + `Section Text Excerpt`) in the slide's Markdown body and implement the requested change using the [slide-components skill](../slide-components/SKILL.md).
3. **Regenerate Talk HTML**:
   - Follow the [presentation-runtime skill](../presentation-runtime/SKILL.md) to regenerate `dist/<talk-name>/audience.html`, `dist/<talk-name>/presenter.html`, and `dist/<talk-name>/deck.html` so all updated slides, notes, and baseline edit snapshots are fresh.
4. **Archive Processed File to `done/`**:
   - Move the processed `slide-edits-*.md` file into a `done/` subdirectory next to where the file was located (e.g., `dist/<talk-name>/done/`), creating the `done/` directory if needed.
5. **Summary & Manual Verification**:
   - Report a concise table of updated slides (`| Slide | Source File | Title | Change Applied |`), confirm that `dist/<talk-name>/` was regenerated and the changelog was archived to `done/`, and ask the user to verify the updated slides manually in the browser. Never run automated browser tests.

## Example

Request: `/apply-slide-edits dist/my-talk/slide-edits-2026-11-03_10-15-00.md`

Input format: See [slide-edits-example.txt](./assets/slide-edits-example.txt).

Output: Updated Markdown slide files under `talks/my-talk/slides/`, regenerated `dist/my-talk/{audience,presenter,deck}.html`, and the processed changelog archived to `dist/my-talk/done/slide-edits-2026-11-03_10-15-00.md`.

