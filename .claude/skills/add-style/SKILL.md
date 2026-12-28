---
name: add-style
description: Add a new web style to this library from a URL, a screenshot, or a text description. Produces styles/<slug>/ with tokens, rules, components, and previews, then regenerates catalog.json, index.json and the style's BRIEF.md.
---

# Add a style

Input: one of
- **URL**: a live site to capture
- **Screenshot**: an image path
- **Description**: text such as "dark neon cyberpunk dashboard"

Work through every step, and don't skip validation.

## 1. Understand the source

- **URL:** capture the site with `npx playwright screenshot --full-page <url> /tmp/source.png`, and view the image. Fetch the page HTML/CSS to read the real values: colors, font families, sizes, radii, shadows, spacing. Prefer measured values to guessed ones.
- **Screenshot:** view the image and estimate values. Sample colors precisely, and round spacing to a consistent scale.
- **Description:** design the style. Choose a coherent palette, type pairing, spacing scale, and component treatment that clearly express the description.

Write a one-paragraph summary of the style's character before going on.

## 2. Create the folder

Choose a slug: short, descriptive, lowercase kebab-case (e.g. `neo-brutalist`, `soft-glass-dark`). If `styles/<slug>/` already exists, ask the user before overwriting it.

```bash
cp -r templates/style styles/<slug>
```

## 3. Tokens

Fill in `styles/<slug>/tokens.json` (W3C DTCG format: `$value`, with `$type` on groups or tokens). Groups: `color`, `font`, `space`, `radius`, `shadow`, `border`, `motion`. Add or remove tokens to fit the style, and omit groups that don't apply.

Mirror every token in `tokens.css` as `--<group>-<name>` on `:root`. For `color_scheme: both`, put dark overrides under `[data-theme="dark"]`. Add web fonts to `STYLE.md` → Typography as a `<link>` snippet.

## 4. STYLE.md

Frontmatter:
- `slug` must equal the folder name.
- `tags`, `mood`, `use_cases`, and `fonts` are lists: `[a, b]`.
- `color_scheme`: `light | dark | both`.
- `source.type`: `url | screenshot | description | manual`. `source.ref` holds the URL, the image filename, or the description text. `source.captured` is today's date (YYYY-MM-DD).

Body: keep every heading, in order. Write **Rules** as concrete, checkable constraints that another agent could apply in any framework:
- Good: "All borders 3px solid `--color-ink`. Shadows are hard offsets (`4px 4px 0`), never blurred."
- Bad: "Bold, chunky look."

List each component file under **Components** as `- <name>: <variants>`, exactly one line per file in `components/` (the build fails otherwise).

Rules are copied verbatim into the generated `BRIEF.md` that agents read first, so keep them self-contained: state the constraint and the token, not where the value came from in the source.

## 5. Components

Delete the template `button.html` if it doesn't fit, and build the components that best show off the style. A typical set is 4–8 of: button, input, card, nav, hero, modal, table, badge, alert, footer, or anything distinctive to the style.

Each file:
- is a complete HTML document that renders when opened directly
- has the comment header right after `<!doctype html>` (`component` must equal the file name)
- links `../tokens.css` and any fonts, and keeps its CSS in one `<style>` block
- uses `var(--…)` tokens, with no hard-coded values where a token exists
- has no JavaScript unless the component is interactive (inline only, with no dependencies)
- shows its main variants side by side

## 6. Preview and compare

```bash
npm run screenshot -- <slug>
```

This writes `styles/<slug>/previews/<component>.png` (one per component, rendered with reduced motion so animations are settled) and `styles/<slug>/preview.png` (a contact sheet of all of them). View the contact sheet, then the per-component shots. For a URL or screenshot source, compare it with the source image and fix any differences in color, type, spacing or shape. Repeat until they match.

## 7. Validate

```bash
npm run build
npm test
```

Fix every reported error and re-run until it passes. `npm run build` also writes `index.json` and `styles/<slug>/BRIEF.md`; never edit those by hand. Then tell the user the slug, the components created, and anything you couldn't capture faithfully.
