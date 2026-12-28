# Style Library — Design

Date: 2026-12-28
Status: Approved (pending spec review)

## Purpose

A repository of web styles and UI components, stored so AI agents working in
other projects can find a style quickly, understand its rules, and reproduce it
in any tech stack. Humans browse it through a static gallery.

## Decisions

| Topic | Decision |
|---|---|
| Consumption | Reference only. Agents read styles and port them to the target stack. No npm package. |
| Component format | Framework-agnostic, standalone HTML + CSS files. |
| Component set | Free-form per style. No mandatory core set. The catalog lists what exists. |
| Adding styles | One `/add-style` skill accepting a URL, a screenshot, or a text description. Manual additions also allowed. |
| Access from other projects | Public GitHub repo `seppevistik/stylized-templates`; agents read via raw URLs (or `gh` / local clone). |
| Gallery | Static `index.html` reading `catalog.json`, no build step, deployed to GitHub Pages. |

## Repository layout

```
/
  CLAUDE.md                  # agent guide: find, use, add styles
  README.md                  # human guide + style list
  catalog.json               # GENERATED — never edit by hand
  index.html                 # gallery entry
  gallery/
    gallery.js
    gallery.css
  styles/<slug>/
    STYLE.md                 # frontmatter metadata + written rules
    tokens.json              # W3C DTCG design tokens
    tokens.css               # same tokens as CSS custom properties
    preview.png              # screenshot of representative components
    components/<name>.html   # one standalone component per file
  templates/style/           # skeleton copied when creating a style
  scripts/
    build-catalog.mjs        # validate all styles + generate catalog.json
    screenshot.mjs           # Playwright: render preview.png per style
  .claude/skills/add-style/SKILL.md
  .github/workflows/ci.yml   # validate on push/PR; deploy gallery to Pages on main
  package.json               # scripts + Playwright dev dependency
```

Naming: style slugs and component names are lowercase kebab-case
(`neo-brutalist`, `pricing-table`). Paths are stable so raw URLs stay valid.

## Single source of truth: `STYLE.md`

Frontmatter (YAML) is the only hand-edited metadata:

```yaml
name: Neo Brutalist
slug: neo-brutalist            # must equal folder name
description: Bold black borders, flat saturated colors, hard offset shadows.
tags: [brutalist, bold, playful]
mood: [loud, raw]
use_cases: [landing page, portfolio]
color_scheme: light            # light | dark | both
fonts: [Space Grotesk]         # font families; loading noted in body
source:
  type: url                    # url | screenshot | description | manual
  ref: https://example.com     # URL, image filename, or prompt text; optional for manual
  captured: 2026-12-28         # ISO date
```

Body uses these headings, in order (sections may be short, none omitted):

1. Intent — what the style feels like and when to choose it
2. Rules — hard constraints, written so they transfer to any framework
3. Do
4. Don't
5. Typography
6. Color usage
7. Layout & spacing
8. Motion
9. Components — one line per component file describing it

## Tokens

- `tokens.json` follows the W3C Design Tokens (DTCG) format with groups:
  `color`, `font`, `space`, `radius`, `shadow`, `border`, `motion`.
  Groups not relevant to a style may be omitted.
- `tokens.css` declares the same tokens as custom properties on `:root`,
  named `--<group>-<name>` (e.g. `--color-primary`, `--space-4`).
  For `color_scheme: both`, dark values go under `[data-theme="dark"]`.
- Keeping `tokens.css` in sync with `tokens.json` is the author's (or skill's)
  job. Validation checks that every token in `tokens.json` has a matching
  custom property in `tokens.css`.

## Component files

Each `components/<name>.html`:

- Is a complete HTML document that renders correctly when opened directly.
- Links `../tokens.css` and any web fonts; holds its own `<style>` block.
- Uses tokens via `var(--…)` rather than hard-coded values where a token exists.
- Uses no JavaScript unless the component is inherently interactive; any JS is
  inline and dependency-free.
- Starts with a comment header:

```html
<!--
component: button
purpose: Primary and secondary actions.
variants: primary, secondary, ghost, disabled
notes: Shadow shifts on :active to simulate a press.
-->
```

## `catalog.json` (generated)

Produced by `scripts/build-catalog.mjs`. Shape:

```json
{
  "generated": "2026-12-28T12:00:00Z",
  "styles": [
    {
      "slug": "neo-brutalist",
      "name": "Neo Brutalist",
      "description": "…",
      "tags": [], "mood": [], "use_cases": [],
      "color_scheme": "light",
      "fonts": [],
      "source": { "type": "url", "ref": "…", "captured": "2026-12-28" },
      "paths": {
        "style": "styles/neo-brutalist/STYLE.md",
        "tokens": "styles/neo-brutalist/tokens.json",
        "tokens_css": "styles/neo-brutalist/tokens.css",
        "preview": "styles/neo-brutalist/preview.png"
      },
      "components": [
        { "name": "button", "purpose": "…", "variants": ["primary"],
          "path": "styles/neo-brutalist/components/button.html" }
      ]
    }
  ]
}
```

Component `purpose` and `variants` come from each file's comment header.
All paths are relative to the repo root.

## Validation (`build-catalog.mjs`)

Node, no dependencies (minimal built-in frontmatter parser for the fixed
schema). Run as `npm run build` (generate) or `npm run check` (validate and
fail if `catalog.json` is stale). Errors are collected per style and printed
together. Exit code is non-zero on any error.

Checks per style:

- `STYLE.md` exists; all required frontmatter fields present (`source.ref`
  optional when `source.type` is `manual`); `slug` equals folder name;
  `color_scheme` and `source.type` use allowed values.
- All body headings present.
- `tokens.json` parses; `tokens.css` exists and defines a custom property for
  every token in `tokens.json`.
- At least one component; each component has a valid comment header.
- `preview.png` exists.

## Screenshots (`screenshot.mjs`)

Uses Playwright (the repo's only dev dependency). For a given slug, or all
styles, it renders the style's components into one page and saves
`preview.png` (1280px wide, full height). Run with `npm run screenshot -- <slug>`.

## Gallery

- `index.html` fetches `catalog.json` and lists styles as cards (preview,
  name, description, tags), with a text filter on name and tags.
- Clicking a style shows its components in iframes, each with a link to the
  source file and a "copy HTML" button.
- Plain JS + CSS, no build. Deployed to GitHub Pages by CI from `main`.

## `/add-style` skill

`.claude/skills/add-style/SKILL.md`. Input: a URL, a screenshot path, or a
description. Steps:

1. Choose a slug; copy `templates/style/` to `styles/<slug>/`.
2. Extract the tokens (URL/screenshot) or design them (description); write
   `tokens.json` and `tokens.css`.
3. Write `STYLE.md` — frontmatter including `source`, plus every body section.
   Rules must be concrete and checkable ("borders 2px solid black"), not vague.
4. Build the components that best represent the style.
5. Run `npm run screenshot -- <slug>`, check the preview against the source,
   and fix any differences.
6. Run `npm run build`; fix every validation error.

## Root `CLAUDE.md`

This is an agent guide covering:

- **Using a style:** read `catalog.json`; pick a style by tags, mood or
  use case; read its `STYLE.md` (Rules first), its `tokens.json`, and only the
  components needed; port them to the target stack while keeping to the Rules.
- **Adding a style:** use `/add-style`.
- **Invariants:** never edit `catalog.json` by hand; follow the naming and
  layout rules; run `npm run build` before committing.

## Using the library from other projects

The README provides a snippet to paste into another project's `CLAUDE.md`:

> Style library: https://github.com/seppevistik/stylized-templates.
> Read https://raw.githubusercontent.com/seppevistik/stylized-templates/main/catalog.json,
> choose a style, then fetch its STYLE.md, tokens.json, and only the components
> you need. Port them to this project's stack, following the style's Rules.

## Out of scope (for now)

- npm packages and framework-specific component versions
- A mandatory core component set
- An MCP server or a global `/use-style` skill (possible later additions)
- Starter styles. The first style is created with `/add-style` to test the flow.
