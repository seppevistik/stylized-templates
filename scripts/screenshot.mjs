#!/usr/bin/env node
// Renders each style's components:
//   styles/<slug>/previews/<component>.png  one full-page shot per component (1280px wide)
//   styles/<slug>/preview.png               contact sheet of every component, sized for vision models
// Usage: node scripts/screenshot.mjs [slug]
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createStaticServer } from './serve.mjs';

const root = process.cwd();
const stylesDir = join(root, 'styles');

// Contact sheet: COLUMNS tiles per row, each showing the top TILE_CROP px of a 1280px-wide render.
const WIDTH = 1280;
const COLUMNS = 4;
const SHEET_WIDTH = 1600;
const TILE_CROP = 900;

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

function sheetHtml(base, slug, names) {
  const tiles = names
    .map(
      (n) => `<figure><figcaption>${n}</figcaption><div class="crop"><img src="${base}/styles/${slug}/previews/${n}.png"></div></figure>`,
    )
    .join('');
  return `<!doctype html><html><head><style>
    body { margin: 0; padding: 16px; width: ${SHEET_WIDTH}px; box-sizing: border-box; background: #e5e7eb; font: 600 15px/1.2 system-ui, sans-serif; color: #111827; }
    main { display: grid; grid-template-columns: repeat(${COLUMNS}, 1fr); gap: 12px; }
    figure { margin: 0; background: #fff; border-radius: 6px; overflow: hidden; box-shadow: 0 0 0 1px #d1d5db; }
    figcaption { padding: 6px 10px; border-bottom: 1px solid #d1d5db; }
    .crop { aspect-ratio: ${WIDTH} / ${TILE_CROP}; overflow: hidden; }
    img { display: block; width: 100%; }
  </style></head><body><main>${tiles}</main></body></html>`;
}

async function shoot(page, base, slug) {
  const files = componentFiles(slug);
  if (files.length === 0) {
    console.warn(`skip ${slug}: no components`);
    return;
  }
  const outDir = join(stylesDir, slug, 'previews');
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const names = [];
  for (const f of files) {
    const name = f.slice(0, -'.html'.length);
    await page.setViewportSize({ width: WIDTH, height: 800 });
    await page.goto(`${base}/styles/${slug}/components/${f}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForTimeout(150);
    // fullPage never goes below the viewport height, so crop short components to their content.
    const height = await page.evaluate(() => Math.ceil(Math.max(document.body.getBoundingClientRect().bottom, document.body.scrollHeight)));
    const shot = { path: join(outDir, `${name}.png`) };
    if (height < 800) shot.clip = { x: 0, y: 0, width: WIDTH, height };
    else shot.fullPage = true;
    await page.screenshot(shot);
    names.push(name);
  }
  await page.setViewportSize({ width: SHEET_WIDTH, height: 100 });
  await page.setContent(sheetHtml(base, slug, names), { waitUntil: 'load' });
  await page.screenshot({ path: join(stylesDir, slug, 'preview.png'), fullPage: true });
  console.log(`✓ styles/${slug}/preview.png + ${names.length} previews/*.png`);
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
    // Reduced motion: every component's guard collapses entrance animations to 1ms, so shots show the settled state.
    const page = await browser.newPage({ viewport: { width: WIDTH, height: 800 }, reducedMotion: 'reduce' });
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
