# Stylized Templates

A library of web styles and UI components, built for AI agents to reference when building other projects.

Each style in `styles/<slug>/` contains:

- `STYLE.md`: metadata, plus the style's rules in plain words (intent, do/don't, typography, color, layout, motion)
- `tokens.json` / `tokens.css`: design tokens (W3C DTCG format and CSS custom properties)
- `components/*.html`: standalone HTML/CSS components
- `previews/*.png`: one screenshot per component, and `preview.png`: a contact sheet of all of them
- `BRIEF.md`: generated one-fetch summary for agents (rules, tokens, component list)

`index.json` is a slim chooser for agents; `catalog.json` indexes everything (used by the gallery). Both are generated, so don't edit them.

## Browse

- Online: the GitHub Pages gallery for this repo
- Locally: `npm run serve`, then open http://localhost:8021/

## Use from another project

Paste this into the other project's `CLAUDE.md`:

```markdown
## Style library
Styles live at https://github.com/seppevistik/stylized-templates.
Read https://raw.githubusercontent.com/seppevistik/stylized-templates/main/index.json,
choose a style, then read its BRIEF.md (rules + tokens + component list) and fetch
only the components you need (raw URLs: https://raw.githubusercontent.com/seppevistik/stylized-templates/main/<path>).
Port them to this project's stack, following the style's Rules exactly, and compare
each result with its previews/<component>.png.
```

## Add a style

In Claude Code, inside this repo: `/add-style <url | screenshot path | description>`.

By hand: copy `templates/style/` to `styles/<slug>/`, fill it in, then run:

```bash
npm install && npx playwright install chromium   # once
npm run screenshot -- <slug>
npm run build
```

## Development

```bash
npm test        # tooling tests
npm run check   # validate styles + catalog freshness (CI runs this)
```
