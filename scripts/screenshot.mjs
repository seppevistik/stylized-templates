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
  // Offscreen iframes aren't painted at the small viewport; grow it to the full page height first.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 1280, height: total });
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(stylesDir, slug, 'preview.png'), fullPage: true });
  await page.setViewportSize({ width: 1280, height: 100 });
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
    // Small viewport height: a fullPage shot is never shorter than the viewport, so a tall one adds blank space.
    // Components render inside their own iframes, so this doesn't affect their layout.
    const page = await browser.newPage({ viewport: { width: 1280, height: 100 } });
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
