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
