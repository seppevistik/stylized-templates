#!/usr/bin/env node
// Validates every style in styles/ and generates catalog.json, index.json and styles/<slug>/BRIEF.md.
// Usage: node scripts/build-catalog.mjs          (build)
//        node scripts/build-catalog.mjs --check  (validate + fail if any generated file is stale)
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateStyle } from './lib/validate-style.mjs';
import { buildIndex, renderBrief } from './lib/brief.mjs';

export function listStyleSlugs(rootDir) {
  const stylesDir = join(rootDir, 'styles');
  if (!existsSync(stylesDir)) return [];
  return readdirSync(stylesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

export function buildCatalog(rootDir) {
  const styles = [];
  const problems = {};
  for (const slug of listStyleSlugs(rootDir)) {
    const { errors, entry } = validateStyle(rootDir, slug);
    if (errors.length) problems[slug] = errors;
    styles.push(entry);
  }
  return { styles, problems };
}

function readExisting(catalogPath) {
  if (!existsSync(catalogPath)) return null;
  try {
    return JSON.parse(readFileSync(catalogPath, 'utf8'));
  } catch {
    return null;
  }
}

function reportProblems(problems) {
  for (const [slug, errors] of Object.entries(problems)) {
    console.error(`\n✗ styles/${slug}`);
    for (const e of errors) console.error(`  - ${e}`);
  }
  console.error(`\n${Object.keys(problems).length} style(s) invalid.`);
}

export function main(argv, rootDir = process.cwd()) {
  const check = argv.includes('--check');
  const { styles, problems } = buildCatalog(rootDir);
  if (Object.keys(problems).length) {
    reportProblems(problems);
    return 1;
  }
  const catalogPath = join(rootDir, 'catalog.json');
  const existing = readExisting(catalogPath);
  const unchanged = existing !== null && JSON.stringify(existing.styles) === JSON.stringify(styles);

  // Derived files: compared byte-for-byte, so they never drift from their sources.
  const derived = [
    { path: join(rootDir, 'index.json'), label: 'index.json', content: JSON.stringify(buildIndex(styles), null, 2) + '\n' },
    ...styles.map((s) => ({ path: join(rootDir, s.paths.brief), label: s.paths.brief, content: renderBrief(rootDir, s) })),
  ];
  const staleDerived = derived.filter((d) => !existsSync(d.path) || readFileSync(d.path, 'utf8') !== d.content);

  if (check) {
    const stale = [...(unchanged ? [] : ['catalog.json']), ...staleDerived.map((d) => d.label)];
    if (stale.length) {
      console.error(`Generated files are stale or missing: ${stale.join(', ')}. Run: npm run build`);
      return 1;
    }
    console.log(`✓ ${styles.length} style(s) valid, catalog.json, index.json and briefs up to date.`);
    return 0;
  }

  const generated = unchanged && existing.generated ? existing.generated : new Date().toISOString();
  writeFileSync(catalogPath, JSON.stringify({ generated, styles }, null, 2) + '\n');
  for (const d of staleDerived) writeFileSync(d.path, d.content);
  console.log(`✓ catalog.json, index.json and ${styles.length} brief(s) written.`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
