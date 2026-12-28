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
