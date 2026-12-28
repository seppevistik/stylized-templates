import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from './frontmatter.mjs';
import { parseComponentHeader } from './component-header.mjs';
import { missingCssVars } from './tokens.mjs';
import { listedComponents } from './brief.mjs';

export const REQUIRED_FIELDS = ['name', 'slug', 'description', 'tags', 'mood', 'use_cases', 'color_scheme', 'fonts', 'source'];
const LIST_FIELDS = ['tags', 'mood', 'use_cases', 'fonts'];
export const COLOR_SCHEMES = ['light', 'dark', 'both'];
export const SOURCE_TYPES = ['url', 'screenshot', 'description', 'manual'];
export const BODY_HEADINGS = ['Intent', 'Rules', 'Do', "Don't", 'Typography', 'Color usage', 'Layout & spacing', 'Motion', 'Components'];
export const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// A blank `key:` line parses as an empty map, so treat {} like an absent value.
const isBlank = (v) =>
  v === undefined || v === '' || (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0);

function checkFrontmatter(data, slug, errors) {
  for (const f of REQUIRED_FIELDS) {
    if (isBlank(data[f])) errors.push(`frontmatter: "${f}" missing`);
  }
  for (const f of LIST_FIELDS) {
    if (data[f] !== undefined && !Array.isArray(data[f])) errors.push(`frontmatter: "${f}" must be a list like [a, b]`);
  }
  if (data.slug !== undefined && data.slug !== slug) {
    errors.push(`frontmatter: slug "${data.slug}" does not match folder "${slug}"`);
  }
  if (data.color_scheme !== undefined && !COLOR_SCHEMES.includes(data.color_scheme)) {
    errors.push(`frontmatter: color_scheme must be one of ${COLOR_SCHEMES.join(', ')}`);
  }
  const s = data.source;
  if (s === undefined) return;
  if (typeof s !== 'object' || Array.isArray(s)) {
    errors.push('frontmatter: "source" must be a map with type, ref, captured');
    return;
  }
  if (!SOURCE_TYPES.includes(s.type)) errors.push(`frontmatter: source.type must be one of ${SOURCE_TYPES.join(', ')}`);
  if (s.type !== 'manual' && !s.ref) errors.push('frontmatter: source.ref required unless source.type is manual');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.captured ?? '')) errors.push('frontmatter: source.captured must be an ISO date (YYYY-MM-DD)');
}

function checkHeadings(body, errors) {
  const found = [...body.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]).filter((h) => BODY_HEADINGS.includes(h));
  const missing = BODY_HEADINGS.filter((h) => !found.includes(h));
  for (const h of missing) errors.push(`body: heading "## ${h}" missing`);
  if (missing.length === 0 && found.join('|') !== BODY_HEADINGS.join('|')) {
    errors.push(`body: headings must appear in this order: ${BODY_HEADINGS.join(', ')}`);
  }
}

function checkTokens(dir, errors) {
  const jsonPath = join(dir, 'tokens.json');
  const cssPath = join(dir, 'tokens.css');
  let tokens = null;
  if (!existsSync(jsonPath)) errors.push('tokens.json missing');
  else {
    let parsed = false;
    try {
      tokens = JSON.parse(readFileSync(jsonPath, 'utf8'));
      parsed = true;
    } catch (e) {
      errors.push(`tokens.json: invalid JSON (${e.message})`);
    }
    if (parsed && (tokens === null || typeof tokens !== 'object' || Array.isArray(tokens))) {
      errors.push('tokens.json: must be a JSON object of token groups');
      tokens = null;
    }
  }
  if (!existsSync(cssPath)) errors.push('tokens.css missing');
  else if (tokens) {
    for (const name of missingCssVars(tokens, readFileSync(cssPath, 'utf8'))) {
      errors.push(`tokens.css: missing custom property ${name} (declared in tokens.json)`);
    }
  }
}

function collectComponents(dir, rel, errors) {
  const compDir = join(dir, 'components');
  const files = existsSync(compDir) ? readdirSync(compDir).filter((f) => f.endsWith('.html')).sort() : [];
  if (files.length === 0) errors.push('no components (add at least one components/<name>.html)');
  const components = [];
  for (const file of files) {
    const name = file.slice(0, -'.html'.length);
    const label = `components/${file}`;
    if (!KEBAB_CASE.test(name)) errors.push(`${label}: name "${name}" is not kebab-case`);
    const header = parseComponentHeader(readFileSync(join(compDir, file), 'utf8'));
    if (!header) {
      errors.push(`${label}: missing comment header (<!-- component: …, purpose: … -->)`);
      continue;
    }
    if (header.component !== name) errors.push(`${label}: header says "${header.component}", expected "${name}"`);
    if (!header.purpose) errors.push(`${label}: header field "purpose" missing`);
    const preview = `${rel}/previews/${name}.png`;
    if (!existsSync(join(dir, 'previews', `${name}.png`))) errors.push(`previews/${name}.png missing (run: npm run screenshot -- ${rel.split('/')[1]})`);
    components.push({ name, purpose: header.purpose ?? '', variants: header.variants, path: `${rel}/components/${file}`, preview });
  }
  return components;
}

// STYLE.md → Components must list exactly the files in components/.
function checkComponentList(body, components, errors) {
  const listed = listedComponents(body);
  const files = components.map((c) => c.name);
  for (const n of listed) if (!files.includes(n)) errors.push(`STYLE.md lists component "${n}" but components/${n}.html is missing`);
  for (const n of files) if (!listed.includes(n)) errors.push(`components/${n}.html is not listed under STYLE.md → Components`);
}

export function validateStyle(rootDir, slug) {
  const errors = [];
  const rel = `styles/${slug}`;
  const dir = join(rootDir, rel);
  if (!KEBAB_CASE.test(slug)) errors.push(`folder name "${slug}" is not kebab-case`);

  let data = {};
  let body = null;
  const stylePath = join(dir, 'STYLE.md');
  if (!existsSync(stylePath)) errors.push('STYLE.md missing');
  else {
    try {
      const parsed = parseFrontmatter(readFileSync(stylePath, 'utf8'));
      data = parsed.data;
      checkFrontmatter(data, slug, errors);
      checkHeadings(parsed.body, errors);
      body = parsed.body;
    } catch (e) {
      errors.push(`STYLE.md: ${e.message}`);
    }
  }

  checkTokens(dir, errors);
  const components = collectComponents(dir, rel, errors);
  if (body !== null) checkComponentList(body, components, errors);
  if (!existsSync(join(dir, 'preview.png'))) errors.push('preview.png missing (run: npm run screenshot -- ' + slug + ')');

  const entry = {
    slug,
    name: data.name,
    description: data.description,
    tags: data.tags,
    mood: data.mood,
    use_cases: data.use_cases,
    color_scheme: data.color_scheme,
    fonts: data.fonts,
    source: data.source,
    paths: {
      style: `${rel}/STYLE.md`,
      tokens: `${rel}/tokens.json`,
      tokens_css: `${rel}/tokens.css`,
      preview: `${rel}/preview.png`,
      brief: `${rel}/BRIEF.md`,
    },
    components,
  };
  return { errors, entry };
}
