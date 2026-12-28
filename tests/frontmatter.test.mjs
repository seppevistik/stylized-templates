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
