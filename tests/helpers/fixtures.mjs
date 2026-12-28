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
  if (overrides.componentPreviews !== false) mkdirSync(join(dir, 'previews'), { recursive: true });
  for (const [name, html] of Object.entries(components)) {
    writeFileSync(join(dir, 'components', `${name}.html`), html);
    if (overrides.componentPreviews !== false) writeFileSync(join(dir, 'previews', `${name}.png`), 'fake-png');
  }
  return dir;
}
