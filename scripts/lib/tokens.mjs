// Helpers for W3C DTCG token files and their CSS custom property mirror.

export function flattenTokens(obj, path = []) {
  const out = [];
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$') || val === null || typeof val !== 'object') continue;
    if ('$value' in val) out.push({ path: [...path, key], value: val.$value });
    else out.push(...flattenTokens(val, [...path, key]));
  }
  return out;
}

export function cssVarName(path) {
  return '--' + path.join('-');
}

export function cssCustomProperties(css) {
  const names = new Set();
  for (const m of css.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) names.add(m[1]);
  return names;
}

export function missingCssVars(tokens, css) {
  const declared = cssCustomProperties(css);
  return flattenTokens(tokens)
    .map((t) => cssVarName(t.path))
    .filter((name) => !declared.has(name));
}
