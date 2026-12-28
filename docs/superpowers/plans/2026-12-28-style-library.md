# Style Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a repository that stores web styles (tokens, written rules, standalone HTML/CSS components) with a generated catalog, a validator, a screenshot tool, a static gallery, and an `/add-style` skill, so AI agents can find and reuse styles quickly.

**Architecture:** Each style lives in `styles/<slug>/`, and its `STYLE.md` frontmatter is the only hand-edited metadata. A Node script with no dependencies (`scripts/build-catalog.mjs`) validates every style and generates `catalog.json`, using small focused modules in `scripts/lib/`. A tiny static server (`scripts/serve.mjs`) serves both the gallery (`index.html` + `gallery/`) and Playwright screenshots (`scripts/screenshot.mjs`).

**Tech Stack:** Node 22 (ES modules, `node:test`), plain HTML/CSS/JS, Playwright (only dev dependency), GitHub Actions + GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-28-style-library-design.md`

## Global Constraints

- Runtime code must not depend on anything beyond Node built-ins. Playwright is the only dev dependency, and only `scripts/screenshot.mjs` uses it.
- `npm test` must pass without Playwright installed (tests never import Playwright).
- All files are ES modules (`"type": "module"`); file extension `.mjs` for scripts and tests.
- Tests live in `tests/*.test.mjs` and run with `node --test` (auto-discovery). Helpers live in `tests/helpers/` (not matched by discovery).
- Style slugs and component names: lowercase kebab-case, regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`.
- Allowed `color_scheme`: `light | dark | both`. Allowed `source.type`: `url | screenshot | description | manual`.
- Required `STYLE.md` body headings, in order: `Intent`, `Rules`, `Do`, `Don't`, `Typography`, `Color usage`, `Layout & spacing`, `Motion`, `Components` (each as `## <heading>`).
- CSS custom property for a token at path `[group, ...names]` is `--` + path joined by `-` (e.g. `--color-primary`, `--space-4`).
- All paths stored in `catalog.json` are relative to the repo root and use `/`.
- `catalog.json` is generated — never edited by hand.
- Gallery and catalog URLs are relative (no leading `/`) so the gallery works under any base path (GitHub Pages subpath, preview proxy).
- Default dev server port: `8021`.
- Every commit message ends with a blank line followed by `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## File Map

| File | Responsibility |
|---|---|
| `package.json` | npm scripts, `"type": "module"`, Playwright dev dependency |
| `.gitignore` | ignore `node_modules/` |
| `scripts/lib/frontmatter.mjs` | parse `---` frontmatter (fixed YAML subset) + body |
| `scripts/lib/component-header.mjs` | parse a component file's `<!-- ... -->` header |
| `scripts/lib/tokens.mjs` | flatten DTCG tokens, derive CSS var names, find missing vars |
| `scripts/lib/validate-style.mjs` | validate one style folder; return errors + catalog entry |
| `scripts/build-catalog.mjs` | CLI: validate all styles, write or check `catalog.json` |
| `scripts/serve.mjs` | static file server (module + CLI) |
| `scripts/screenshot.mjs` | CLI: render `preview.png` per style with Playwright |
| `catalog.json` | generated index |
| `templates/style/**` | skeleton for new styles |
| `index.html`, `gallery/gallery.js`, `gallery/gallery.css` | static gallery |
| `.claude/skills/add-style/SKILL.md` | the `/add-style` workflow |
| `CLAUDE.md`, `README.md` | agent guide, human guide |
| `.github/workflows/ci.yml` | test + check on push/PR, deploy Pages on `main` |
| `tests/helpers/fixtures.mjs` | temporary repo + valid style fixture builders |

---

### Task 1: Project scaffold + frontmatter parser

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `scripts/lib/frontmatter.mjs`
- Test: `tests/frontmatter.test.mjs`

**Interfaces:**
- Produces: `parseFrontmatter(text: string): { data: object, body: string }` (throws `Error` with a descriptive message if there's no frontmatter block or a line can't be parsed); `parseYamlSubset(src: string): object`.
- Supported YAML subset: `key: scalar`, `key: [a, b]` (inline list of scalars), `key:` followed by indented `child: scalar` lines (one-level map), quoted strings (`"…"` / `'…'`), comments starting with `#` preceded by whitespace or at line start (`#` inside URLs like `https://x.com/#a` is kept because it isn't preceded by whitespace). All scalars stay strings.

- [ ] **Step 1: Create `package.json` and `.gitignore`**

`package.json`:
```json
{
  "name": "stylized-templates",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "node scripts/build-catalog.mjs",
    "check": "node scripts/build-catalog.mjs --check",
    "test": "node --test",
    "screenshot": "node scripts/screenshot.mjs",
    "serve": "node scripts/serve.mjs"
  }
}
```

`.gitignore`:
```
node_modules/
```

- [ ] **Step 2: Write the failing test**

`tests/frontmatter.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFrontmatter, parseYamlSubset } from '../scripts/lib/frontmatter.mjs';

test('parses scalars, lists, nested map, and body', () => {
  const text = `---
name: Neo Brutalist
slug: neo-brutalist   # trailing comment
tags: [brutalist, bold, "with space"]
empty_list: []
source:
  type: url
  ref: https://example.com/page#section
  captured: 2026-12-28
quoted: 'a: b'
---

## Intent
Loud.
`;
  const { data, body } = parseFrontmatter(text);
  assert.deepEqual(data, {
    name: 'Neo Brutalist',
    slug: 'neo-brutalist',
    tags: ['brutalist', 'bold', 'with space'],
    empty_list: [],
    source: { type: 'url', ref: 'https://example.com/page#section', captured: '2026-12-28' },
    quoted: 'a: b',
  });
  assert.equal(body, '\n## Intent\nLoud.\n');
});

test('empty nested value becomes empty string', () => {
  assert.deepEqual(parseYamlSubset('source:\n  type: manual\n  ref:\n'), { source: { type: 'manual', ref: '' } });
});

test('handles CRLF line endings', () => {
  const { data } = parseFrontmatter('---\r\nname: X\r\n---\r\nbody');
  assert.deepEqual(data, { name: 'X' });
});

test('throws when frontmatter block is missing', () => {
  assert.throws(() => parseFrontmatter('# no frontmatter'), /missing frontmatter/);
});

test('throws on unparseable line with line number', () => {
  assert.throws(() => parseYamlSubset('name: ok\n- not a key'), /line 2/);
});

test('throws on indented line without parent map', () => {
  assert.throws(() => parseYamlSubset('name: ok\n  child: x'), /unexpected indentation/);
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test`
Expected: FAIL with `Cannot find module '.../scripts/lib/frontmatter.mjs'`

- [ ] **Step 4: Write the implementation**

`scripts/lib/frontmatter.mjs`:
```js
// Minimal frontmatter parser for the fixed STYLE.md schema.
// Supports: key: scalar | key: [a, b] | key: (newline) indented child: scalar.

export function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!m) throw new Error('missing frontmatter block (file must start with ---)');
  return { data: parseYamlSubset(m[1]), body: m[2].replace(/\r\n/g, '\n') };
}

function stripComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
  }
  return line;
}

function parseScalar(raw) {
  const v = raw.trim();
  if (v.length >= 2 && ((v[0] === '"' && v.at(-1) === '"') || (v[0] === "'" && v.at(-1) === "'"))) {
    return v.slice(1, -1);
  }
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    return inner === '' ? [] : inner.split(',').map((s) => parseScalar(s));
  }
  return v;
}

export function parseYamlSubset(src) {
  const result = {};
  let currentMap = null;
  src.split(/\r?\n/).forEach((rawLine, idx) => {
    const line = stripComment(rawLine).replace(/\s+$/, '');
    if (line.trim() === '') return;
    const indent = line.match(/^ */)[0].length;
    const m = line.trim().match(/^([A-Za-z_][\w-]*):(?:\s+(.*))?$/);
    if (!m) throw new Error(`frontmatter line ${idx + 1}: cannot parse "${rawLine.trim()}"`);
    const key = m[1];
    const value = m[2] ?? '';
    if (indent === 0) {
      if (value === '') {
        currentMap = {};
        result[key] = currentMap;
      } else {
        result[key] = parseScalar(value);
        currentMap = null;
      }
    } else {
      if (!currentMap) throw new Error(`frontmatter line ${idx + 1}: unexpected indentation`);
      currentMap[key] = parseScalar(value);
    }
  });
  return result;
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test`
Expected: PASS, 6 tests, 0 failures.

- [ ] **Step 6: Commit**

```bash
git add package.json .gitignore scripts/lib/frontmatter.mjs tests/frontmatter.test.mjs
git commit -m "feat: add project scaffold and frontmatter parser" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Component header parser

**Files:**
- Create: `scripts/lib/component-header.mjs`
- Test: `tests/component-header.test.mjs`

**Interfaces:**
- Produces: `parseComponentHeader(html: string): { component: string|undefined, purpose: string|undefined, variants: string[], notes: string } | null`. Returns `null` when the file has no leading comment. The header comment must be the first thing in the file, optionally after `<!doctype html>`.

- [ ] **Step 1: Write the failing test**

`tests/component-header.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseComponentHeader } from '../scripts/lib/component-header.mjs';

test('parses header after doctype', () => {
  const html = `<!doctype html>
<!--
component: button
purpose: Primary and secondary actions.
variants: primary, secondary , ghost
notes: Shadow shifts on :active.
-->
<html></html>`;
  assert.deepEqual(parseComponentHeader(html), {
    component: 'button',
    purpose: 'Primary and secondary actions.',
    variants: ['primary', 'secondary', 'ghost'],
    notes: 'Shadow shifts on :active.',
  });
});

test('parses header as very first content and defaults optional fields', () => {
  assert.deepEqual(parseComponentHeader('<!--\ncomponent: card\npurpose: Content box.\n-->\n<!doctype html>'), {
    component: 'card',
    purpose: 'Content box.',
    variants: [],
    notes: '',
  });
});

test('returns null without leading comment', () => {
  assert.equal(parseComponentHeader('<!doctype html><html><!-- component: x --></html>'), null);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/component-header.test.mjs`
Expected: FAIL with `Cannot find module`

- [ ] **Step 3: Write the implementation**

`scripts/lib/component-header.mjs`:
```js
// Parses the leading <!-- key: value --> header of a component HTML file.

export function parseComponentHeader(html) {
  const m = html.match(/^\s*(?:<!doctype[^>]*>\s*)?<!--([\s\S]*?)-->/i);
  if (!m) return null;
  const fields = {};
  for (const line of m[1].split(/\r?\n/)) {
    const f = line.match(/^\s*([a-z_]+):\s*(.*?)\s*$/);
    if (f) fields[f[1]] = f[2];
  }
  return {
    component: fields.component,
    purpose: fields.purpose,
    variants: fields.variants ? fields.variants.split(',').map((s) => s.trim()).filter(Boolean) : [],
    notes: fields.notes ?? '',
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/component-header.mjs tests/component-header.test.mjs
git commit -m "feat: add component header parser" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Token helpers

**Files:**
- Create: `scripts/lib/tokens.mjs`
- Test: `tests/tokens.test.mjs`

**Interfaces:**
- Produces:
  - `flattenTokens(obj: object, path?: string[]): Array<{ path: string[], value: unknown }>`: a token is any object with a `$value` key; keys starting with `$` are skipped.
  - `cssVarName(path: string[]): string`, which returns `'--' + path.join('-')`.
  - `cssCustomProperties(css: string): Set<string>`: names declared as `--name:` (usages like `var(--x)` aren't counted).
  - `missingCssVars(tokens: object, css: string): string[]`: CSS var names that the tokens need but that aren't declared, in token order.

- [ ] **Step 1: Write the failing test**

`tests/tokens.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flattenTokens, cssVarName, cssCustomProperties, missingCssVars } from '../scripts/lib/tokens.mjs';

const tokens = {
  color: {
    $type: 'color',
    primary: { $value: '#000' },
    brand: { light: { $value: '#fff' } },
  },
  space: { 4: { $type: 'dimension', $value: '16px' } },
};

test('flattens nested DTCG tokens, skipping $ keys', () => {
  assert.deepEqual(flattenTokens(tokens), [
    { path: ['color', 'primary'], value: '#000' },
    { path: ['color', 'brand', 'light'], value: '#fff' },
    { path: ['space', '4'], value: '16px' },
  ]);
});

test('cssVarName joins path with dashes', () => {
  assert.equal(cssVarName(['color', 'brand', 'light']), '--color-brand-light');
});

test('cssCustomProperties finds declarations only', () => {
  const names = cssCustomProperties(':root { --a: 1; --b-c :2; }\n.x { color: var(--d); }');
  assert.deepEqual([...names].sort(), ['--a', '--b-c']);
});

test('missingCssVars lists undeclared tokens', () => {
  const css = ':root { --color-primary: #000; --space-4: 16px; }';
  assert.deepEqual(missingCssVars(tokens, css), ['--color-brand-light']);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/tokens.test.mjs`
Expected: FAIL with `Cannot find module`

- [ ] **Step 3: Write the implementation**

`scripts/lib/tokens.mjs`:
```js
// Helpers for W3C DTCG token files and their CSS custom property mirror.

export function flattenTokens(obj, path = []) {
  const out = [];
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || val === null || typeof val !== 'object') continue;
    if ('$value' in val) out.push({ path: [...path, key], value: val.$value });
    else out.push(...flattenTokens(val, [...path, key]));
  }
  return out;
}

export function cssVarName(path) {
  return '--' + path.join('-');
}

export function cssCustomProperties(css) {
  const names = new Set();
  for (const m of css.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) names.add(m[1]);
  return names;
}

export function missingCssVars(tokens, css) {
  const declared = cssCustomProperties(css);
  return flattenTokens(tokens)
    .map((t) => cssVarName(t.path))
    .filter((name) => !declared.has(name));
}
```

Note: `Object.entries` lists integer-like keys (`"4"`) first. That ordering is acceptable; the test fixture is built so the expected order matches (`space.4` is in a separate group after `color`).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/lib/tokens.mjs tests/tokens.test.mjs
git commit -m "feat: add DTCG token helpers" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Style validator

**Files:**
- Create: `scripts/lib/validate-style.mjs`
- Create: `tests/helpers/fixtures.mjs`
- Test: `tests/validate-style.test.mjs`

**Interfaces:**
- Consumes: `parseFrontmatter` (Task 1), `parseComponentHeader` (Task 2), `missingCssVars` (Task 3).
- Produces:
  - `validateStyle(rootDir: string, slug: string): { errors: string[], entry: CatalogEntry }`
  - `CatalogEntry` = `{ slug, name, description, tags, mood, use_cases, color_scheme, fonts, source, paths: { style, tokens, tokens_css, preview }, components: Array<{ name, purpose, variants, path }> }`; components are sorted by file name.
  - Exported constants: `REQUIRED_FIELDS`, `BODY_HEADINGS`, `COLOR_SCHEMES`, `SOURCE_TYPES`, `KEBAB_CASE`.
  - Test helpers (in `tests/helpers/fixtures.mjs`): `makeRepo(): string` (new temp dir), `makeStyle(root, slug = 'test-style', overrides = {}): string` (style dir). Overrides: `styleMd`, `tokensJson`, `tokensCss`, `preview` (string content, or `null` to omit the file), and `components` (an object `{ name: html }`).

- [ ] **Step 1: Write the fixtures helper**

`tests/helpers/fixtures.mjs`:
```js
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const VALID_STYLE_MD = `---
name: Test Style
slug: test-style
description: A style used in tests.
tags: [test, minimal]
mood: [calm]
use_cases: [landing page]
color_scheme: light
fonts: [Inter]
source:
  type: url
  ref: https://example.com
  captured: 2026-12-28
---

## Intent
Calm and quiet.

## Rules
- Borders 1px solid var(--color-primary).

## Do
- Use generous whitespace.

## Don't
- Use gradients.

## Typography
Inter for everything.

## Color usage
Black on white.

## Layout & spacing
8px grid.

## Motion
None.

## Components
- button: primary action.
`;

export const VALID_TOKENS_JSON = {
  color: { primary: { $type: 'color', $value: '#000000' } },
  space: { 4: { $type: 'dimension', $value: '16px' } },
};

export const VALID_TOKENS_CSS = ':root {\n  --color-primary: #000000;\n  --space-4: 16px;\n}\n';

export const VALID_BUTTON_HTML = `<!doctype html>
<!--
component: button
purpose: Primary action.
variants: primary, secondary
notes: none
-->
<html lang="en">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../tokens.css">
<style>button { border: 1px solid var(--color-primary); padding: var(--space-4); }</style>
</head>
<body><button>Go</button></body>
</html>
`;

export function makeRepo() {
  return mkdtempSync(join(tmpdir(), 'style-lib-'));
}

export function makeStyle(root, slug = 'test-style', overrides = {}) {
  const dir = join(root, 'styles', slug);
  mkdirSync(join(dir, 'components'), { recursive: true });
  const pick = (key, fallback) => (overrides[key] !== undefined ? overrides[key] : fallback);
  const files = {
    'STYLE.md': pick('styleMd', VALID_STYLE_MD.replace('slug: test-style', `slug: ${slug}`)),
    'tokens.json': pick('tokensJson', JSON.stringify(VALID_TOKENS_JSON, null, 2)),
    'tokens.css': pick('tokensCss', VALID_TOKENS_CSS),
    'preview.png': pick('preview', 'fake-png'),
  };
  for (const [name, content] of Object.entries(files)) {
    if (content !== null) writeFileSync(join(dir, name), content);
  }
  const components = pick('components', { button: VALID_BUTTON_HTML });
  for (const [name, html] of Object.entries(components)) {
    writeFileSync(join(dir, 'components', `${name}.html`), html);
  }
  return dir;
}
```

- [ ] **Step 2: Write the failing test**

`tests/validate-style.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateStyle } from '../scripts/lib/validate-style.mjs';
import { makeRepo, makeStyle, VALID_STYLE_MD, VALID_BUTTON_HTML } from './helpers/fixtures.mjs';

function errorsFor(overrides, slug = 'test-style') {
  const root = makeRepo();
  makeStyle(root, slug, overrides);
  return validateStyle(root, slug).errors;
}

function assertHasError(errors, pattern) {
  assert.ok(errors.some((e) => pattern.test(e)), `expected an error matching ${pattern}, got:\n${errors.join('\n')}`);
}

test('valid style has no errors and a full catalog entry', () => {
  const root = makeRepo();
  makeStyle(root);
  const { errors, entry } = validateStyle(root, 'test-style');
  assert.deepEqual(errors, []);
  assert.deepEqual(entry, {
    slug: 'test-style',
    name: 'Test Style',
    description: 'A style used in tests.',
    tags: ['test', 'minimal'],
    mood: ['calm'],
    use_cases: ['landing page'],
    color_scheme: 'light',
    fonts: ['Inter'],
    source: { type: 'url', ref: 'https://example.com', captured: '2026-12-28' },
    paths: {
      style: 'styles/test-style/STYLE.md',
      tokens: 'styles/test-style/tokens.json',
      tokens_css: 'styles/test-style/tokens.css',
      preview: 'styles/test-style/preview.png',
    },
    components: [
      { name: 'button', purpose: 'Primary action.', variants: ['primary', 'secondary'], path: 'styles/test-style/components/button.html' },
    ],
  });
});

test('folder name must be kebab-case', () => {
  assertHasError(errorsFor({}, 'Bad_Name'), /kebab-case/);
});

test('missing STYLE.md', () => {
  assertHasError(errorsFor({ styleMd: null }), /STYLE\.md missing/);
});

test('missing required field', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('mood: [calm]\n', '') }), /"mood" missing/);
});

test('list field must be a list', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('tags: [test, minimal]', 'tags: test') }), /"tags" must be a list/);
});

test('slug must match folder', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('slug: test-style', 'slug: other') }), /does not match folder/);
});

test('color_scheme must be allowed value', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('color_scheme: light', 'color_scheme: neon') }), /color_scheme/);
});

test('source.type must be allowed value', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('type: url', 'type: magic') }), /source\.type/);
});

test('source.ref required unless manual', () => {
  const noRef = VALID_STYLE_MD.replace('  ref: https://example.com\n', '');
  assertHasError(errorsFor({ styleMd: noRef }), /source\.ref/);
  assert.deepEqual(errorsFor({ styleMd: noRef.replace('type: url', 'type: manual') }), []);
});

test('source.captured must be ISO date', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('2026-12-28', 'yesterday') }), /source\.captured/);
});

test('missing body heading', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace("## Don't\n", '') }), /heading "## Don't" missing/);
});

test('body headings out of order', () => {
  const swapped = VALID_STYLE_MD.replace('## Intent', '## TMP').replace('## Rules', '## Intent').replace('## TMP', '## Rules');
  assertHasError(errorsFor({ styleMd: swapped }), /order/);
});

test('malformed frontmatter reported, not thrown', () => {
  assertHasError(errorsFor({ styleMd: 'no frontmatter here' }), /STYLE\.md: missing frontmatter/);
});

test('tokens.json missing or invalid', () => {
  assertHasError(errorsFor({ tokensJson: null }), /tokens\.json missing/);
  assertHasError(errorsFor({ tokensJson: '{ nope' }), /tokens\.json: invalid JSON/);
});

test('tokens.css missing or incomplete', () => {
  assertHasError(errorsFor({ tokensCss: null }), /tokens\.css missing/);
  assertHasError(errorsFor({ tokensCss: ':root { --color-primary: #000; }' }), /--space-4/);
});

test('needs at least one component', () => {
  assertHasError(errorsFor({ components: {} }), /no components/);
});

test('component name must be kebab-case', () => {
  assertHasError(errorsFor({ components: { Big_Button: VALID_BUTTON_HTML.replace('component: button', 'component: Big_Button') } }), /kebab-case/);
});

test('component header required and must match file name', () => {
  assertHasError(errorsFor({ components: { button: '<!doctype html><html></html>' } }), /missing comment header/);
  assertHasError(errorsFor({ components: { card: VALID_BUTTON_HTML } }), /header says "button"/);
  assertHasError(errorsFor({ components: { button: VALID_BUTTON_HTML.replace('purpose: Primary action.\n', '') } }), /purpose/);
});

test('preview.png required', () => {
  assertHasError(errorsFor({ preview: null }), /preview\.png missing/);
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `node --test tests/validate-style.test.mjs`
Expected: FAIL with `Cannot find module '.../scripts/lib/validate-style.mjs'`

- [ ] **Step 4: Write the implementation**

`scripts/lib/validate-style.mjs`:
```js
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from './frontmatter.mjs';
import { parseComponentHeader } from './component-header.mjs';
import { missingCssVars } from './tokens.mjs';

export const REQUIRED_FIELDS = ['name', 'slug', 'description', 'tags', 'mood', 'use_cases', 'color_scheme', 'fonts', 'source'];
const LIST_FIELDS = ['tags', 'mood', 'use_cases', 'fonts'];
export const COLOR_SCHEMES = ['light', 'dark', 'both'];
export const SOURCE_TYPES = ['url', 'screenshot', 'description', 'manual'];
export const BODY_HEADINGS = ['Intent', 'Rules', 'Do', "Don't", 'Typography', 'Color usage', 'Layout & spacing', 'Motion', 'Components'];
export const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function checkFrontmatter(data, slug, errors) {
  for (const f of REQUIRED_FIELDS) {
    if (data[f] === undefined || data[f] === '') errors.push(`frontmatter: "${f}" missing`);
  }
  for (const f of LIST_FIELDS) {
    if (data[f] !== undefined && !Array.isArray(data[f])) errors.push(`frontmatter: "${f}" must be a list like [a, b]`);
  }
  if (data.slug !== undefined && data.slug !== slug) {
    errors.push(`frontmatter: slug "${data.slug}" does not match folder "${slug}"`);
  }
  if (data.color_scheme !== undefined && !COLOR_SCHEMES.includes(data.color_scheme)) {
    errors.push(`frontmatter: color_scheme must be one of ${COLOR_SCHEMES.join(', ')}`);
  }
  const s = data.source;
  if (s === undefined) return;
  if (typeof s !== 'object' || Array.isArray(s)) {
    errors.push('frontmatter: "source" must be a map with type, ref, captured');
    return;
  }
  if (!SOURCE_TYPES.includes(s.type)) errors.push(`frontmatter: source.type must be one of ${SOURCE_TYPES.join(', ')}`);
  if (s.type !== 'manual' && !s.ref) errors.push('frontmatter: source.ref required unless source.type is manual');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.captured ?? '')) errors.push('frontmatter: source.captured must be an ISO date (YYYY-MM-DD)');
}

function checkHeadings(body, errors) {
  const found = [...body.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]).filter((h) => BODY_HEADINGS.includes(h));
  const missing = BODY_HEADINGS.filter((h) => !found.includes(h));
  for (const h of missing) errors.push(`body: heading "## ${h}" missing`);
  if (missing.length === 0 && found.join('|') !== BODY_HEADINGS.join('|')) {
    errors.push(`body: headings must appear in this order: ${BODY_HEADINGS.join(', ')}`);
  }
}

function checkTokens(dir, errors) {
  const jsonPath = join(dir, 'tokens.json');
  const cssPath = join(dir, 'tokens.css');
  let tokens = null;
  if (!existsSync(jsonPath)) errors.push('tokens.json missing');
  else {
    try {
      tokens = JSON.parse(readFileSync(jsonPath, 'utf8'));
    } catch (e) {
      errors.push(`tokens.json: invalid JSON (${e.message})`);
    }
  }
  if (!existsSync(cssPath)) errors.push('tokens.css missing');
  else if (tokens) {
    for (const name of missingCssVars(tokens, readFileSync(cssPath, 'utf8'))) {
      errors.push(`tokens.css: missing custom property ${name} (declared in tokens.json)`);
    }
  }
}

function collectComponents(dir, rel, errors) {
  const compDir = join(dir, 'components');
  const files = existsSync(compDir) ? readdirSync(compDir).filter((f) => f.endsWith('.html')).sort() : [];
  if (files.length === 0) errors.push('no components (add at least one components/<name>.html)');
  const components = [];
  for (const file of files) {
    const name = file.slice(0, -'.html'.length);
    const label = `components/${file}`;
    if (!KEBAB_CASE.test(name)) errors.push(`${label}: name "${name}" is not kebab-case`);
    const header = parseComponentHeader(readFileSync(join(compDir, file), 'utf8'));
    if (!header) {
      errors.push(`${label}: missing comment header (<!-- component: …, purpose: … -->)`);
      continue;
    }
    if (header.component !== name) errors.push(`${label}: header says "${header.component}", expected "${name}"`);
    if (!header.purpose) errors.push(`${label}: header field "purpose" missing`);
    components.push({ name, purpose: header.purpose ?? '', variants: header.variants, path: `${rel}/components/${file}` });
  }
  return components;
}

export function validateStyle(rootDir, slug) {
  const errors = [];
  const rel = `styles/${slug}`;
  const dir = join(rootDir, rel);
  if (!KEBAB_CASE.test(slug)) errors.push(`folder name "${slug}" is not kebab-case`);

  let data = {};
  const stylePath = join(dir, 'STYLE.md');
  if (!existsSync(stylePath)) errors.push('STYLE.md missing');
  else {
    try {
      const parsed = parseFrontmatter(readFileSync(stylePath, 'utf8'));
      data = parsed.data;
      checkFrontmatter(data, slug, errors);
      checkHeadings(parsed.body, errors);
    } catch (e) {
      errors.push(`STYLE.md: ${e.message}`);
    }
  }

  checkTokens(dir, errors);
  const components = collectComponents(dir, rel, errors);
  if (!existsSync(join(dir, 'preview.png'))) errors.push('preview.png missing (run: npm run screenshot -- ' + slug + ')');

  const entry = {
    slug,
    name: data.name,
    description: data.description,
    tags: data.tags,
    mood: data.mood,
    use_cases: data.use_cases,
    color_scheme: data.color_scheme,
    fonts: data.fonts,
    source: data.source,
    paths: {
      style: `${rel}/STYLE.md`,
      tokens: `${rel}/tokens.json`,
      tokens_css: `${rel}/tokens.css`,
      preview: `${rel}/preview.png`,
    },
    components,
  };
  return { errors, entry };
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 6: Commit**

```bash
git add scripts/lib/validate-style.mjs tests/helpers/fixtures.mjs tests/validate-style.test.mjs
git commit -m "feat: add style folder validator" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Catalog builder CLI

**Files:**
- Create: `scripts/build-catalog.mjs`
- Create: `catalog.json` (generated by running the script)
- Test: `tests/build-catalog.test.mjs`

**Interfaces:**
- Consumes: `validateStyle(rootDir, slug)` (Task 4).
- Produces:
  - The CLI, run from the repo root (it uses `process.cwd()`): `node scripts/build-catalog.mjs [--check]`.
    - Build mode: if every style is valid, it writes `catalog.json`; when the styles are unchanged it keeps the existing `generated` timestamp. Exit 0. If any style has errors it prints them and doesn't write anything. Exit 1.
    - Check mode: exit 1 if any style has errors or `catalog.json` is missing or stale (its `styles` differ from the freshly built ones). It never writes.
  - Module exports: `buildCatalog(rootDir): { styles: CatalogEntry[], problems: Record<slug, string[]> }`, `listStyleSlugs(rootDir): string[]` (sorted directory names under `styles/`).
  - `catalog.json` shape: `{ "generated": ISO string, "styles": CatalogEntry[] }`, pretty-printed with 2 spaces and a trailing newline.

- [ ] **Step 1: Write the failing test**

`tests/build-catalog.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeRepo, makeStyle, VALID_BUTTON_HTML } from './helpers/fixtures.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'build-catalog.mjs');

function run(root, ...args) {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { cwd: root, encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}

const readCatalog = (root) => JSON.parse(readFileSync(join(root, 'catalog.json'), 'utf8'));

test('build writes sorted catalog for valid styles', () => {
  const root = makeRepo();
  makeStyle(root, 'zeta');
  makeStyle(root, 'alpha');
  const { code } = run(root);
  assert.equal(code, 0);
  const catalog = readCatalog(root);
  assert.match(catalog.generated, /^\d{4}-\d{2}-\d{2}T/);
  assert.deepEqual(catalog.styles.map((s) => s.slug), ['alpha', 'zeta']);
  assert.ok(readFileSync(join(root, 'catalog.json'), 'utf8').endsWith('\n'));
});

test('build with no styles dir writes empty catalog', () => {
  const root = makeRepo();
  assert.equal(run(root).code, 0);
  assert.deepEqual(readCatalog(root).styles, []);
});

test('build fails on invalid style, reports it, writes nothing', () => {
  const root = makeRepo();
  makeStyle(root, 'good');
  makeStyle(root, 'broken', { preview: null });
  const { code, out } = run(root);
  assert.equal(code, 1);
  assert.match(out, /broken/);
  assert.match(out, /preview\.png missing/);
  assert.equal(existsSync(join(root, 'catalog.json')), false);
});

test('rebuild keeps generated timestamp when nothing changed', () => {
  const root = makeRepo();
  makeStyle(root);
  run(root);
  const first = readCatalog(root).generated;
  const catalogPath = join(root, 'catalog.json');
  const pinned = readFileSync(catalogPath, 'utf8').replace(first, '2000-01-01T00:00:00.000Z');
  writeFileSync(catalogPath, pinned);
  run(root);
  assert.equal(readCatalog(root).generated, '2000-01-01T00:00:00.000Z');
});

test('check passes when fresh, fails when stale or missing', () => {
  const root = makeRepo();
  makeStyle(root);
  assert.equal(run(root, '--check').code, 1, 'missing catalog must fail');
  run(root);
  assert.equal(run(root, '--check').code, 0);
  writeFileSync(join(root, 'styles', 'test-style', 'components', 'card.html'), VALID_BUTTON_HTML.replace('component: button', 'component: card'));
  const stale = run(root, '--check');
  assert.equal(stale.code, 1);
  assert.match(stale.out, /stale/);
});

test('check fails on invalid style', () => {
  const root = makeRepo();
  makeStyle(root);
  run(root);
  writeFileSync(join(root, 'styles', 'test-style', 'tokens.json'), '{ nope');
  assert.equal(run(root, '--check').code, 1);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/build-catalog.test.mjs`
Expected: FAIL (the script file doesn't exist, so the exit code isn't 0).

- [ ] **Step 3: Write the implementation**

`scripts/build-catalog.mjs`:
```js
#!/usr/bin/env node
// Validates every style in styles/ and generates catalog.json.
// Usage: node scripts/build-catalog.mjs          (build)
//        node scripts/build-catalog.mjs --check  (validate + fail if catalog.json stale)
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateStyle } from './lib/validate-style.mjs';

export function listStyleSlugs(rootDir) {
  const stylesDir = join(rootDir, 'styles');
  if (!existsSync(stylesDir)) return [];
  return readdirSync(stylesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

export function buildCatalog(rootDir) {
  const styles = [];
  const problems = {};
  for (const slug of listStyleSlugs(rootDir)) {
    const { errors, entry } = validateStyle(rootDir, slug);
    if (errors.length) problems[slug] = errors;
    styles.push(entry);
  }
  return { styles, problems };
}

function readExisting(catalogPath) {
  if (!existsSync(catalogPath)) return null;
  try {
    return JSON.parse(readFileSync(catalogPath, 'utf8'));
  } catch {
    return null;
  }
}

function reportProblems(problems) {
  for (const [slug, errors] of Object.entries(problems)) {
    console.error(`\n✗ styles/${slug}`);
    for (const e of errors) console.error(`  - ${e}`);
  }
  console.error(`\n${Object.keys(problems).length} style(s) invalid.`);
}

export function main(argv, rootDir = process.cwd()) {
  const check = argv.includes('--check');
  const { styles, problems } = buildCatalog(rootDir);
  if (Object.keys(problems).length) {
    reportProblems(problems);
    return 1;
  }
  const catalogPath = join(rootDir, 'catalog.json');
  const existing = readExisting(catalogPath);
  const unchanged = existing !== null && JSON.stringify(existing.styles) === JSON.stringify(styles);

  if (check) {
    if (!unchanged) {
      console.error('catalog.json is stale or missing. Run: npm run build');
      return 1;
    }
    console.log(`✓ ${styles.length} style(s) valid, catalog.json up to date.`);
    return 0;
  }

  const generated = unchanged && existing.generated ? existing.generated : new Date().toISOString();
  writeFileSync(catalogPath, JSON.stringify({ generated, styles }, null, 2) + '\n');
  console.log(`✓ catalog.json written with ${styles.length} style(s).`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Generate the real (empty) catalog**

Run: `npm run build`
Expected: `✓ catalog.json written with 0 style(s).` and `catalog.json` contains `"styles": []`.

Run: `npm run check`
Expected: `✓ 0 style(s) valid, catalog.json up to date.`

- [ ] **Step 6: Commit**

```bash
git add scripts/build-catalog.mjs tests/build-catalog.test.mjs catalog.json
git commit -m "feat: add catalog builder with check mode" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Style template

**Files:**
- Create: `templates/style/STYLE.md`
- Create: `templates/style/tokens.json`
- Create: `templates/style/tokens.css`
- Create: `templates/style/components/button.html`
- Test: `tests/template.test.mjs`

**Interfaces:**
- Consumes: `validateStyle` (Task 4), `makeRepo` (Task 4 fixtures).
- Produces: a skeleton that passes validation once it's copied to `styles/style-slug/` and given a `preview.png`. The placeholder slug is `style-slug`. Task 10's `/add-style` skill copies this folder.

- [ ] **Step 1: Write the failing test**

`tests/template.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateStyle } from '../scripts/lib/validate-style.mjs';
import { makeRepo } from './helpers/fixtures.mjs';

const TEMPLATE = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates', 'style');

test('template copied as style-slug passes validation (given a preview)', () => {
  const root = makeRepo();
  const dest = join(root, 'styles', 'style-slug');
  cpSync(TEMPLATE, dest, { recursive: true });
  writeFileSync(join(dest, 'preview.png'), 'fake-png');
  const { errors, entry } = validateStyle(root, 'style-slug');
  assert.deepEqual(errors, []);
  assert.deepEqual(entry.components.map((c) => c.name), ['button']);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/template.test.mjs`
Expected: FAIL with `ENOENT` (the template folder doesn't exist yet).

- [ ] **Step 3: Create the template files**

`templates/style/STYLE.md`:
```markdown
---
name: Style Name
slug: style-slug
description: One sentence describing the look and feel.
tags: [tag-one, tag-two]
mood: [mood-one]
use_cases: [landing page]
color_scheme: light
fonts: [system-ui]
source:
  type: manual
  ref:
  captured: 2026-01-01
---

<!-- Replace every placeholder. Keep all headings below, in this order. -->

## Intent
<!-- 2-4 sentences: what the style feels like and when to choose it. -->
Describe the feeling and the projects this style suits.

## Rules
<!-- Hard, checkable constraints that transfer to any framework. Concrete values, not adjectives. -->
- Borders: 1px solid `--color-border`.
- Corners: `--radius-md` everywhere; no pill shapes.

## Do
- Use the spacing scale only (`--space-*`).

## Don't
- Don't introduce colors outside the tokens.

## Typography
<!-- Families, weights, sizes, letter-spacing, how fonts are loaded (e.g. Google Fonts link). -->
Body and headings use `--font-body` / `--font-heading`.

## Color usage
<!-- Which token is used where; ratios; contrast notes. -->
Background `--color-background`, text `--color-text`, actions `--color-primary`.

## Layout & spacing
<!-- Grid, max widths, density, section rhythm. -->
4px base grid via `--space-*`.

## Motion
<!-- Durations, easing, what animates. "None" is a valid answer. -->
Hover transitions use `--motion-duration-fast`.

## Components
<!-- One line per file in components/. -->
- button: primary and secondary actions.
```

`templates/style/tokens.json`:
```json
{
  "color": {
    "$type": "color",
    "background": { "$value": "#ffffff" },
    "surface": { "$value": "#f5f5f5" },
    "text": { "$value": "#111111" },
    "muted": { "$value": "#666666" },
    "border": { "$value": "#dddddd" },
    "primary": { "$value": "#2255ff" },
    "on-primary": { "$value": "#ffffff" }
  },
  "font": {
    "$type": "fontFamily",
    "body": { "$value": ["system-ui", "sans-serif"] },
    "heading": { "$value": ["system-ui", "sans-serif"] }
  },
  "space": {
    "$type": "dimension",
    "1": { "$value": "4px" },
    "2": { "$value": "8px" },
    "4": { "$value": "16px" },
    "8": { "$value": "32px" }
  },
  "radius": {
    "$type": "dimension",
    "md": { "$value": "8px" }
  },
  "shadow": {
    "md": {
      "$type": "shadow",
      "$value": { "color": "#00000026", "offsetX": "0px", "offsetY": "2px", "blur": "8px", "spread": "0px" }
    }
  },
  "motion": {
    "duration-fast": { "$type": "duration", "$value": "150ms" }
  }
}
```

`templates/style/tokens.css`:
```css
/* Mirror of tokens.json. Every token needs a matching custom property: --<group>-<name>. */
:root {
  --color-background: #ffffff;
  --color-surface: #f5f5f5;
  --color-text: #111111;
  --color-muted: #666666;
  --color-border: #dddddd;
  --color-primary: #2255ff;
  --color-on-primary: #ffffff;

  --font-body: system-ui, sans-serif;
  --font-heading: system-ui, sans-serif;

  --space-1: 4px;
  --space-2: 8px;
  --space-4: 16px;
  --space-8: 32px;

  --radius-md: 8px;

  --shadow-md: 0 2px 8px #00000026;

  --motion-duration-fast: 150ms;
}
```

`templates/style/components/button.html`:
```html
<!doctype html>
<!--
component: button
purpose: Primary and secondary actions.
variants: primary, secondary, disabled
notes: Replace with the style's real button. Keep this header format.
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>button</title>
<link rel="stylesheet" href="../tokens.css">
<style>
  body {
    margin: 0;
    padding: var(--space-8);
    background: var(--color-background);
    color: var(--color-text);
    font-family: var(--font-body);
    display: flex;
    gap: var(--space-4);
    flex-wrap: wrap;
  }
  .btn {
    font: inherit;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    cursor: pointer;
    transition: opacity var(--motion-duration-fast);
  }
  .btn:hover { opacity: 0.85; }
  .btn-primary { background: var(--color-primary); color: var(--color-on-primary); border-color: var(--color-primary); }
  .btn-secondary { background: var(--color-surface); color: var(--color-text); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
</style>
</head>
<body>
  <button class="btn btn-primary">Primary</button>
  <button class="btn btn-secondary">Secondary</button>
  <button class="btn btn-primary" disabled>Disabled</button>
</body>
</html>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add templates tests/template.test.mjs
git commit -m "feat: add style template skeleton" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Static file server

**Files:**
- Create: `scripts/serve.mjs`
- Test: `tests/serve.test.mjs`

**Interfaces:**
- Produces:
  - `createStaticServer(rootDir: string): http.Server` (not yet listening). It serves files under `rootDir`; a directory maps to its `index.html`; unknown paths return 404; paths escaping the root return 403; every response sends `cache-control: no-store`.
  - CLI: `node scripts/serve.mjs [--port N]`, which serves `process.cwd()`. The port comes from `--port`, then the `PORT` env var, then the default `8021`. It prints `Serving <root> at http://localhost:<port>/`.
  - Task 8 (screenshots) imports `createStaticServer`.

- [ ] **Step 1: Write the failing test**

`tests/serve.test.mjs`:
```js
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createStaticServer } from '../scripts/serve.mjs';
import { makeRepo } from './helpers/fixtures.mjs';

let server;
let base;

before(async () => {
  const root = makeRepo();
  writeFileSync(join(root, 'index.html'), '<h1>home</h1>');
  writeFileSync(join(root, 'catalog.json'), '{"styles":[]}');
  mkdirSync(join(root, 'gallery'));
  writeFileSync(join(root, 'gallery', 'gallery.css'), 'body{}');
  server = createStaticServer(root);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('serves index.html for directory', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  assert.equal(await res.text(), '<h1>home</h1>');
});

test('serves files with content types', async () => {
  const json = await fetch(`${base}/catalog.json`);
  assert.match(json.headers.get('content-type'), /application\/json/);
  const css = await fetch(`${base}/gallery/gallery.css`);
  assert.match(css.headers.get('content-type'), /text\/css/);
});

test('404 for missing file', async () => {
  assert.equal((await fetch(`${base}/nope.html`)).status, 404);
});

test('403 for path traversal', async () => {
  assert.equal((await fetch(`${base}/..%2F..%2Fetc%2Fpasswd`)).status, 403);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/serve.test.mjs`
Expected: FAIL with `Cannot find module`

- [ ] **Step 3: Write the implementation**

`scripts/serve.mjs`:
```js
#!/usr/bin/env node
// Tiny static server for the gallery and screenshots.
// Usage: node scripts/serve.mjs [--port 8021]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

export function createStaticServer(rootDir) {
  const root = resolve(rootDir);
  return createServer(async (req, res) => {
    const send = (status, body, type = 'text/plain; charset=utf-8') => {
      res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
      res.end(body);
    };
    let file;
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      file = resolve(root, '.' + pathname);
    } catch {
      return send(400, 'Bad request');
    }
    if (file !== root && !file.startsWith(root + sep)) return send(403, 'Forbidden');
    try {
      const info = await stat(file);
      if (info.isDirectory()) file = join(file, 'index.html');
      const body = await readFile(file);
      send(200, body, TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream');
    } catch {
      send(404, 'Not found');
    }
  });
}

function parsePort(argv) {
  const i = argv.indexOf('--port');
  if (i !== -1 && argv[i + 1]) return Number(argv[i + 1]);
  if (process.env.PORT) return Number(process.env.PORT);
  return 8021;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = parsePort(process.argv.slice(2));
  const root = process.cwd();
  createStaticServer(root).listen(port, () => {
    console.log(`Serving ${root} at http://localhost:${port}/`);
  });
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add scripts/serve.mjs tests/serve.test.mjs
git commit -m "feat: add static file server" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Screenshot script

**Files:**
- Modify: `package.json` (add the Playwright dev dependency through npm)
- Create: `scripts/screenshot.mjs`

**Interfaces:**
- Consumes: `createStaticServer(rootDir)` (Task 7).
- Produces: the CLI `node scripts/screenshot.mjs [slug]`, run from the repo root. It renders every `styles/<slug>/components/*.html` file stacked vertically in a 1280px-wide page and writes a full-page `styles/<slug>/preview.png`. With no slug it shoots every style. It exits 1 with a message if the slug doesn't exist. Styles without components are skipped with a warning.

This needs a real browser, so it's verified by hand rather than in `npm test` (see Global Constraints).

- [ ] **Step 1: Install Playwright and Chromium**

Run: `npm install --save-dev playwright && npx playwright install chromium`
Expected: `package.json` gains `"devDependencies": { "playwright": "^…" }`, `package-lock.json` is created, and Chromium downloads.
If the browser launch later fails with missing system libraries, run `npx playwright install-deps chromium` (needs root) and retry.

- [ ] **Step 2: Write the script**

`scripts/screenshot.mjs`:
```js
#!/usr/bin/env node
// Renders each style's components into one page and saves styles/<slug>/preview.png.
// Usage: node scripts/screenshot.mjs [slug]
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createStaticServer } from './serve.mjs';

const root = process.cwd();
const stylesDir = join(root, 'styles');

function stylesToShoot(slug) {
  if (slug) {
    if (!existsSync(join(stylesDir, slug))) throw new Error(`style "${slug}" not found in styles/`);
    return [slug];
  }
  if (!existsSync(stylesDir)) return [];
  return readdirSync(stylesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function componentFiles(slug) {
  const dir = join(stylesDir, slug, 'components');
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.html')).sort() : [];
}

async function shoot(page, base, slug) {
  const files = componentFiles(slug);
  if (files.length === 0) {
    console.warn(`skip ${slug}: no components`);
    return;
  }
  const frames = files
    .map((f) => `<iframe src="${base}/styles/${slug}/components/${f}" style="display:block;width:100%;height:100px;border:0"></iframe>`)
    .join('');
  await page.setContent(`<!doctype html><html><body style="margin:0">${frames}</body></html>`, { waitUntil: 'load' });
  for (const handle of await page.$$('iframe')) {
    const frame = await handle.contentFrame();
    await frame.evaluate(() => document.fonts.ready.then(() => true));
    const height = await frame.evaluate(() => document.documentElement.scrollHeight);
    await handle.evaluate((node, px) => {
      node.style.height = `${px}px`;
    }, height);
  }
  await page.screenshot({ path: join(stylesDir, slug, 'preview.png'), fullPage: true });
  console.log(`✓ styles/${slug}/preview.png`);
}

async function main() {
  const slugs = stylesToShoot(process.argv[2]);
  if (slugs.length === 0) {
    console.log('No styles to screenshot.');
    return;
  }
  const server = createStaticServer(root);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    for (const slug of slugs) await shoot(page, base, slug);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
```

- [ ] **Step 3: Verify by hand against the template**

Run:
```bash
cp -r templates/style styles/style-slug
npm run screenshot -- style-slug
```
Expected: `✓ styles/style-slug/preview.png`. Open `styles/style-slug/preview.png` with the Read tool: it should show three buttons (Primary, Secondary, Disabled) on white.

Run: `npm run screenshot -- does-not-exist`
Expected: `style "does-not-exist" not found in styles/`, exit code 1.

Keep `styles/style-slug/` for Task 9's check, and delete it at the end of Task 9.

- [ ] **Step 4: Confirm tests still pass without importing Playwright**

Run: `npm test`
Expected: PASS, all tests.

- [ ] **Step 5: Commit (excluding the temporary style)**

```bash
git add package.json package-lock.json scripts/screenshot.mjs
git commit -m "feat: add Playwright preview screenshot script" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Gallery

**Files:**
- Create: `index.html`
- Create: `gallery/gallery.js`
- Create: `gallery/gallery.css`

**Interfaces:**
- Consumes: `catalog.json` shape (Task 5), served by `npm run serve` (Task 7).
- Produces:
  - Routes: `#/` (or no hash) shows the style list with a filter; `#/style/<slug>` shows the style detail with component iframes.
  - Every URL is relative, so the gallery works under any base path.

The gallery is plain DOM code with no build step, so it's checked in a real browser via Playwright (Step 4).

- [ ] **Step 1: Create `index.html`**

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Style Library</title>
<link rel="stylesheet" href="gallery/gallery.css">
</head>
<body>
<main id="app"><p>Loading…</p></main>
<script type="module" src="gallery/gallery.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create `gallery/gallery.js`**

```js
// Static gallery: reads catalog.json, lists styles, shows components in iframes.
const app = document.getElementById('app');
let catalog = { styles: [] };

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  for (const child of children.flat()) if (child !== null && child !== undefined) node.append(child);
  return node;
}

function matches(style, query) {
  if (!query) return true;
  const haystack = [style.name, style.slug, style.description, ...style.tags, ...style.mood, ...style.use_cases]
    .join(' ')
    .toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
}

function card(style) {
  return el(
    'a',
    { class: 'card', href: `#/style/${style.slug}` },
    el('img', { src: style.paths.preview, alt: `${style.name} preview`, loading: 'lazy' }),
    el('h2', {}, style.name),
    el('p', {}, style.description),
    el('ul', { class: 'tags' }, style.tags.map((tag) => el('li', {}, tag))),
  );
}

function renderList() {
  const input = el('input', { type: 'search', placeholder: 'Filter by name, tag, mood, use case…', 'aria-label': 'Filter styles' });
  const grid = el('div', { class: 'grid' });
  const draw = () => {
    const items = catalog.styles.filter((style) => matches(style, input.value.trim()));
    const emptyText = catalog.styles.length ? 'No styles match.' : 'No styles yet. Add one with /add-style.';
    grid.replaceChildren(...(items.length ? items.map(card) : [el('p', { class: 'empty' }, emptyText)]));
  };
  input.addEventListener('input', draw);
  app.replaceChildren(el('header', {}, el('h1', {}, 'Style Library'), input), grid);
  draw();
}

function componentBlock(component) {
  const frame = el('iframe', { src: component.path, title: component.name });
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    if (doc) frame.style.height = `${doc.documentElement.scrollHeight}px`;
  });
  const copy = el('button', { type: 'button' }, 'Copy HTML');
  copy.addEventListener('click', async () => {
    try {
      const html = await (await fetch(component.path)).text();
      await navigator.clipboard.writeText(html);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy failed';
    }
    setTimeout(() => (copy.textContent = 'Copy HTML'), 1500);
  });
  return el(
    'section',
    { class: 'component' },
    el(
      'div',
      { class: 'component-head' },
      el('h2', {}, component.name),
      el('p', {}, component.purpose),
      component.variants.length ? el('p', { class: 'variants' }, `Variants: ${component.variants.join(', ')}`) : null,
      el('a', { href: component.path, target: '_blank', rel: 'noopener' }, 'Open'),
      copy,
    ),
    frame,
  );
}

function renderStyle(slug) {
  const style = catalog.styles.find((s) => s.slug === slug);
  if (!style) {
    app.replaceChildren(el('p', {}, `Unknown style "${slug}". `, el('a', { href: '#/' }, 'Back to all styles')));
    return;
  }
  app.replaceChildren(
    el(
      'header',
      {},
      el('a', { href: '#/' }, '← All styles'),
      el('h1', {}, style.name),
      el('p', {}, style.description),
      el(
        'p',
        { class: 'links' },
        el('a', { href: style.paths.style }, 'STYLE.md'),
        ' · ',
        el('a', { href: style.paths.tokens }, 'tokens.json'),
        ' · ',
        el('a', { href: style.paths.tokens_css }, 'tokens.css'),
      ),
    ),
    ...style.components.map(componentBlock),
  );
}

function route() {
  const m = location.hash.match(/^#\/style\/([a-z0-9-]+)$/);
  if (m) renderStyle(m[1]);
  else renderList();
  window.scrollTo(0, 0);
}

async function init() {
  try {
    const res = await fetch('catalog.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (e) {
    app.replaceChildren(el('p', { class: 'error' }, `Could not load catalog.json (${e.message}). Serve the repo over HTTP: npm run serve`));
    return;
  }
  window.addEventListener('hashchange', route);
  route();
}

init();
```

- [ ] **Step 3: Create `gallery/gallery.css`**

```css
:root {
  --bg: #fafafa;
  --fg: #1a1a1a;
  --muted: #6b6b6b;
  --line: #e2e2e2;
  --accent: #2255ff;
  font-family: system-ui, sans-serif;
  color: var(--fg);
  background: var(--bg);
}
body { margin: 0; }
main { max-width: 1200px; margin: 0 auto; padding: 32px 24px 64px; }
header { margin-bottom: 24px; }
h1 { margin: 8px 0; }
a { color: var(--accent); }
input[type="search"] {
  width: 100%;
  max-width: 480px;
  padding: 10px 12px;
  font: inherit;
  border: 1px solid var(--line);
  border-radius: 8px;
}
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
.card {
  display: block;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}
.card:hover { border-color: var(--accent); }
.card img { display: block; width: 100%; height: 180px; object-fit: cover; object-position: top; background: var(--line); }
.card h2 { font-size: 1.1rem; margin: 12px 14px 4px; }
.card p { margin: 0 14px 10px; color: var(--muted); font-size: 0.9rem; }
.tags { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 0 14px 14px; padding: 0; }
.tags li { font-size: 0.75rem; padding: 2px 8px; border-radius: 999px; background: var(--line); }
.links { color: var(--muted); }
.component { margin: 32px 0; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: #fff; }
.component-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--line); }
.component-head h2 { font-size: 1rem; margin: 0; }
.component-head p { margin: 0; color: var(--muted); font-size: 0.9rem; }
.component-head button { margin-left: auto; font: inherit; padding: 4px 10px; border: 1px solid var(--line); border-radius: 6px; background: #fff; cursor: pointer; }
.component iframe { display: block; width: 100%; height: 200px; border: 0; }
.empty, .error { color: var(--muted); }
```

- [ ] **Step 4: Verify in a real browser**

The temporary `styles/style-slug/` from Task 8 is still present. Run:
```bash
npm run build
npm run serve &
SERVER_PID=$!
sleep 1
node -e "
import('playwright').then(async ({ chromium }) => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('http://localhost:8021/');
  await p.waitForSelector('.card');
  await p.screenshot({ path: '/tmp/gallery-list.png' });
  await p.fill('input[type=search]', 'zzz-no-match');
  console.log('empty text:', await p.textContent('.empty'));
  await p.goto('http://localhost:8021/#/style/style-slug');
  await p.waitForSelector('.component iframe');
  await p.waitForTimeout(500);
  await p.screenshot({ path: '/tmp/gallery-detail.png', fullPage: true });
  console.log('page errors:', errors.length);
  await b.close();
});
"
kill $SERVER_PID
```
Expected output: `empty text: No styles match.` and `page errors: 0`. Open `/tmp/gallery-list.png` and `/tmp/gallery-detail.png` with the Read tool. The list should show one "Style Name" card with its preview image. The detail page should show the "button" section with a working iframe that has three buttons and isn't clipped.

- [ ] **Step 5: Remove the temporary style and restore the empty catalog**

```bash
rm -rf styles/style-slug
git checkout -- catalog.json
npm run check
```
Expected: `✓ 0 style(s) valid, catalog.json up to date.` Then `git status` should show no changes to `catalog.json`, and no `styles/` directory. (Restore from git rather than rebuilding, because a rebuild would produce a new `generated` timestamp.)

- [ ] **Step 6: Commit**

```bash
git add index.html gallery
git commit -m "feat: add static gallery" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Agent guide, README, and `/add-style` skill

**Files:**
- Create: `CLAUDE.md`
- Create: `README.md`
- Create: `.claude/skills/add-style/SKILL.md`

**Interfaces:**
- Consumes: npm scripts (`build`, `check`, `test`, `screenshot`, `serve`), `templates/style/` (Task 6), the schema (Task 4).
- Produces: the documentation that agents and humans read first.

- [ ] **Step 1: Create `CLAUDE.md`**

````markdown
# Style Library: Agent Guide

This repo stores web styles for reuse. Each style has design tokens, written rules, and standalone HTML/CSS components. Other projects read it to recreate a style in any stack.

## Using a style (from any project)

1. Read `catalog.json`. It lists every style with tags, mood, use cases, and the paths to every file. Don't scan the folders.
2. Pick a style by `tags`, `mood`, `use_cases`, and `description`.
3. Read `styles/<slug>/STYLE.md`, starting with **Rules**. Rules are hard constraints; follow them exactly.
4. Read `styles/<slug>/tokens.json` (or `tokens.css`) for every value. Map the tokens onto the target project's theming system (CSS variables, Tailwind config, theme object).
5. Fetch only the components you need from `styles/<slug>/components/`. They're reference implementations: port the markup and CSS to the target stack, and keep the visual result identical.
6. Check your result against `styles/<slug>/preview.png`.

Remote access: `https://raw.githubusercontent.com/seppevistik/stylized-templates/main/<path>` (with paths from `catalog.json`).

## Adding a style

Use the `/add-style` skill (`.claude/skills/add-style/SKILL.md`). It accepts a URL, a screenshot, or a text description.

## Layout

```
styles/<slug>/STYLE.md          frontmatter metadata + rules (single source of truth)
styles/<slug>/tokens.json       W3C DTCG tokens
styles/<slug>/tokens.css        same tokens as --<group>-<name> custom properties
styles/<slug>/preview.png       screenshot (npm run screenshot -- <slug>)
styles/<slug>/components/*.html standalone component files with a comment header
templates/style/                skeleton for new styles
catalog.json                    GENERATED by npm run build
```

## Invariants

- Never edit `catalog.json` by hand. Run `npm run build`.
- Slugs and component names are lowercase kebab-case.
- `STYLE.md` keeps all headings in order: Intent, Rules, Do, Don't, Typography, Color usage, Layout & spacing, Motion, Components.
- Every token in `tokens.json` needs a matching custom property in `tokens.css`.
- Each component file is a complete HTML document that links `../tokens.css` and starts with (after `<!doctype html>`):
  ```html
  <!--
  component: <file-name>
  purpose: <one line>
  variants: <comma list>
  notes: <optional>
  -->
  ```
- Before committing, run `npm test` and `npm run build`; `npm run check` must pass (CI enforces it).

## Commands

| Command | Does |
|---|---|
| `npm run build` | validate all styles, regenerate `catalog.json` |
| `npm run check` | validate + fail if `catalog.json` is stale |
| `npm test` | unit tests for the tooling |
| `npm run screenshot -- <slug>` | render `preview.png` (needs `npx playwright install chromium` once) |
| `npm run serve` | gallery at http://localhost:8021/ |
````

- [ ] **Step 2: Create `README.md`**

````markdown
# Stylized Templates

A library of web styles and UI components, built for AI agents to reference when building other projects.

Each style in `styles/<slug>/` contains:

- `STYLE.md`: metadata, plus the style's rules in plain words (intent, do/don't, typography, color, layout, motion)
- `tokens.json` / `tokens.css`: design tokens (W3C DTCG format and CSS custom properties)
- `components/*.html`: standalone HTML/CSS components
- `preview.png`: a screenshot

`catalog.json` indexes everything. It's generated, so don't edit it.

## Browse

- Online: the GitHub Pages gallery for this repo
- Locally: `npm run serve`, then open http://localhost:8021/

## Use from another project

Paste this into the other project's `CLAUDE.md`:

```markdown
## Style library
Styles live at https://github.com/seppevistik/stylized-templates.
Read https://raw.githubusercontent.com/seppevistik/stylized-templates/main/catalog.json,
choose a style, then fetch its STYLE.md, tokens.json, and only the components
you need (raw URLs: https://raw.githubusercontent.com/seppevistik/stylized-templates/main/<path>).
Port them to this project's stack, following the style's Rules exactly.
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
````

- [ ] **Step 3: Create `.claude/skills/add-style/SKILL.md`**

````markdown
---
name: add-style
description: Add a new web style to this library from a URL, a screenshot, or a text description. Produces styles/<slug>/ with tokens, rules, components, and a preview, then regenerates catalog.json.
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

List each component file under **Components**.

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

View `styles/<slug>/preview.png`. For a URL or screenshot source, compare it with the source image and fix any differences in color, type, spacing or shape. Repeat until they match.

## 7. Validate

```bash
npm run build
npm test
```

Fix every reported error and re-run until it passes. Then tell the user the slug, the components created, and anything you couldn't capture faithfully.
````

- [ ] **Step 4: Check the docs against the tooling**

Run: `npm test && npm run check`
Expected: both pass. Then confirm that every command named in `CLAUDE.md` exists in `package.json` `scripts` (`build`, `check`, `test`, `screenshot`, `serve`), and that the heading list in `CLAUDE.md` matches `BODY_HEADINGS` in `scripts/lib/validate-style.mjs`.

- [ ] **Step 5: Commit**

```bash
git add CLAUDE.md README.md .claude/skills/add-style/SKILL.md
git commit -m "docs: add agent guide, README, and add-style skill" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: CI workflow

**Files:**
- Create: `.github/workflows/ci.yml`

**Interfaces:**
- Consumes: `npm test`, `npm run check`.
- Produces: a CI job on push or PR, and a GitHub Pages deploy of the repo root on pushes to `main`.

- [ ] **Step 1: Create the workflow**

`.github/workflows/ci.yml`:
```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: Tooling tests
        run: npm test
      - name: Validate styles and catalog freshness
        run: npm run check

  deploy:
    if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'
    needs: check
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: .
      - id: deployment
        uses: actions/deploy-pages@v4
```

`npm test` and `npm run check` use only Node built-ins, so CI skips `npm install`.

- [ ] **Step 2: Check the workflow parses as YAML**

Run: `node -e "const t=require('fs').readFileSync('.github/workflows/ci.yml','utf8'); if(!/jobs:\n  check:/.test(t)||!/deploy-pages@v4/.test(t)) process.exit(1); console.log('ok')"`
Expected: `ok`. Full validation happens on the first push (Task 12).

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: add test, check, and Pages deploy workflow" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 12: Publish to GitHub

This step is outward-facing: it creates a **public** repository. **Ask the user for explicit confirmation before running any command in this task.**

**Files:** none

- [ ] **Step 1: Confirm with the user**

Ask: "Create public repo `seppevistik/stylized-templates`, push `main`, and enable GitHub Pages?" Stop if the user says no.

- [ ] **Step 2: Create the repo and push**

```bash
gh repo create seppevistik/stylized-templates --public --source . --remote origin --push
```
Expected: repo URL printed; `git log origin/main --oneline` matches local.

- [ ] **Step 3: Enable Pages with GitHub Actions as the source**

```bash
gh api -X POST repos/seppevistik/stylized-templates/pages -f build_type=workflow
```
Expected: JSON response containing `"build_type": "workflow"`. (If it reports Pages already exists, run the same command with `-X PUT`.)

- [ ] **Step 4: Re-run the workflow so the deploy picks up Pages, then watch it**

```bash
gh workflow run CI --ref main
gh run watch --exit-status $(gh run list --workflow CI --limit 1 --json databaseId -q '.[0].databaseId')
```
Expected: both the `check` and `deploy` jobs succeed. (The workflow has a `workflow_dispatch` trigger, and `deploy` runs on any non-PR event on `main`.) If `gh run list` picks up the older push run, wait a few seconds and list again.

- [ ] **Step 5: Verify the public URLs**

```bash
curl -fsS https://raw.githubusercontent.com/seppevistik/stylized-templates/main/catalog.json
gh api repos/seppevistik/stylized-templates/pages -q .html_url
```
Expected: the catalog JSON with `"styles": []`, and the Pages URL. Report both URLs to the user.
