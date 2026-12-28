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
