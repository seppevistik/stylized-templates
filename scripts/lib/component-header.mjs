// Parses the leading <!-- key: value --> header of a component HTML file.

export function parseComponentHeader(html) {
  const m = html.match(/^\s*(?:<!doctype[^>]*>\s*)?<!--([\s\S]*?)-->/i);
  if (!m) return null;
  const fields = {};
  for (const line of m[1].split(/\r?\n/)) {
    const f = line.match(/^\s*([a-z_]+):\s*(.*?)\s*$/);
    if (f) fields[f[1]] = f[2];
  }
  return {
    component: fields.component,
    purpose: fields.purpose,
    variants: fields.variants ? fields.variants.split(',').map((s) => s.trim()).filter(Boolean) : [],
    notes: fields.notes ?? '',
  };
}
