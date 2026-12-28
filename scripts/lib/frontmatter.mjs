// Minimal frontmatter parser for the fixed STYLE.md schema.
// Supports: key: scalar | key: [a, b] | key: (newline) indented child: scalar.

export function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!m) throw new Error('missing frontmatter block (file must start with ---)');
  return { data: parseYamlSubset(m[1]), body: m[2].replace(/\r\n/g, '\n') };
}

function stripComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === '#' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
  }
  return line;
}

function parseScalar(raw) {
  const v = raw.trim();
  if (v.length >= 2 && ((v[0] === '"' && v.at(-1) === '"') || (v[0] === "'" && v.at(-1) === "'"))) {
    return v.slice(1, -1);
  }
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    return inner === '' ? [] : inner.split(',').map((s) => parseScalar(s));
  }
  return v;
}

export function parseYamlSubset(src) {
  const result = {};
  let currentMap = null;
  src.split(/\r?\n/).forEach((rawLine, idx) => {
    const line = stripComment(rawLine).replace(/\s+$/, '');
    if (line.trim() === '') return;
    const indent = line.match(/^ */)[0].length;
    const m = line.trim().match(/^([A-Za-z_][\w-]*):(?:\s+(.*))?$/);
    if (!m) throw new Error(`frontmatter line ${idx + 1}: cannot parse "${rawLine.trim()}"`);
    const key = m[1];
    const value = m[2] ?? '';
    if (indent === 0) {
      if (value === '') {
        currentMap = {};
        result[key] = currentMap;
      } else {
        result[key] = parseScalar(value);
        currentMap = null;
      }
    } else {
      if (!currentMap) throw new Error(`frontmatter line ${idx + 1}: unexpected indentation`);
      currentMap[key] = parseScalar(value);
    }
  });
  return result;
}
