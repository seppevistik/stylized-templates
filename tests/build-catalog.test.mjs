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
