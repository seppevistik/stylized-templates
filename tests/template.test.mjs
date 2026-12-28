import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateStyle } from '../scripts/lib/validate-style.mjs';
import { makeRepo } from './helpers/fixtures.mjs';

const TEMPLATE = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates', 'style');

test('template copied as style-slug passes validation (given previews)', () => {
  const root = makeRepo();
  const dest = join(root, 'styles', 'style-slug');
  cpSync(TEMPLATE, dest, { recursive: true });
  writeFileSync(join(dest, 'preview.png'), 'fake-png');
  mkdirSync(join(dest, 'previews'));
  writeFileSync(join(dest, 'previews', 'button.png'), 'fake-png');
  const { errors, entry } = validateStyle(root, 'style-slug');
  assert.deepEqual(errors, []);
  assert.deepEqual(entry.components.map((c) => c.name), ['button']);
});
