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
  writeFileSync(join(root, 'styles', 'test-style', 'components', 'button.html'), VALID_BUTTON_HTML.replace('Primary action.', 'Main action.'));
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

test('build writes index.json and a BRIEF.md per style', () => {
  const root = makeRepo();
  makeStyle(root);
  assert.equal(run(root).code, 0);
  const index = JSON.parse(readFileSync(join(root, 'index.json'), 'utf8'));
  assert.deepEqual(index.styles.map((s) => [s.slug, s.brief]), [['test-style', 'styles/test-style/BRIEF.md']]);
  assert.equal(index.styles[0].components, undefined, 'index stays slim');
  const brief = readFileSync(join(root, 'styles', 'test-style', 'BRIEF.md'), 'utf8');
  assert.match(brief, /^# Test Style: agent brief/);
  assert.match(brief, /## Rules\n\n- Borders 1px solid var\(--color-primary\)\./);
  assert.match(brief, /--space-4: 16px;/);
  assert.match(brief, /\*\*button\*\*: Primary action\. File: `styles\/test-style\/components\/button\.html`\. Preview: `styles\/test-style\/previews\/button\.png`\./);
  assert.doesNotMatch(brief, /## Motion/);
});

test('check fails when a brief or index.json is stale', () => {
  const root = makeRepo();
  makeStyle(root);
  run(root);
  const briefPath = join(root, 'styles', 'test-style', 'BRIEF.md');
  writeFileSync(briefPath, 'edited by hand');
  const r = run(root, '--check');
  assert.equal(r.code, 1);
  assert.match(r.out, /BRIEF\.md/);
  run(root);
  assert.equal(run(root, '--check').code, 0);
  writeFileSync(join(root, 'styles', 'test-style', 'tokens.css'), ':root {\n  --color-primary: #111111;\n  --space-4: 16px;\n}\n');
  assert.match(run(root, '--check').out, /BRIEF\.md/, 'token edits must restale the brief');
});
