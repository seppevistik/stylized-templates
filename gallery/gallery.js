// Static gallery: reads catalog.json, lists styles, shows components in iframes.
const app = document.getElementById('app');
let catalog = { styles: [] };

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  for (const child of children.flat()) if (child !== null && child !== undefined) node.append(child);
  return node;
}

function matches(style, query) {
  if (!query) return true;
  const haystack = [style.name, style.slug, style.description, ...style.tags, ...style.mood, ...style.use_cases]
    .join(' ')
    .toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
}

function card(style) {
  return el(
    'a',
    { class: 'card', href: `#/style/${style.slug}` },
    el('img', { src: style.paths.preview, alt: `${style.name} preview`, loading: 'lazy' }),
    el('h2', {}, style.name),
    el('p', {}, style.description),
    el('ul', { class: 'tags' }, style.tags.map((tag) => el('li', {}, tag))),
  );
}

function renderList() {
  const input = el('input', { type: 'search', placeholder: 'Filter by name, tag, mood, use case…', 'aria-label': 'Filter styles' });
  const grid = el('div', { class: 'grid' });
  const draw = () => {
    const items = catalog.styles.filter((style) => matches(style, input.value.trim()));
    const emptyText = catalog.styles.length ? 'No styles match.' : 'No styles yet. Add one with /add-style.';
    grid.replaceChildren(...(items.length ? items.map(card) : [el('p', { class: 'empty' }, emptyText)]));
  };
  input.addEventListener('input', draw);
  app.replaceChildren(el('header', {}, el('h1', {}, 'Style Library'), input), grid);
  draw();
}

function componentBlock(component) {
  const frame = el('iframe', { src: component.path, title: component.name });
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    if (doc) frame.style.height = `${doc.documentElement.scrollHeight}px`;
  });
  const copy = el('button', { type: 'button' }, 'Copy HTML');
  copy.addEventListener('click', async () => {
    try {
      const html = await (await fetch(component.path)).text();
      await navigator.clipboard.writeText(html);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy failed';
    }
    setTimeout(() => (copy.textContent = 'Copy HTML'), 1500);
  });
  return el(
    'section',
    { class: 'component' },
    el(
      'div',
      { class: 'component-head' },
      el('h2', {}, component.name),
      el('p', {}, component.purpose),
      component.variants.length ? el('p', { class: 'variants' }, `Variants: ${component.variants.join(', ')}`) : null,
      el('a', { href: component.path, target: '_blank', rel: 'noopener' }, 'Open'),
      copy,
    ),
    frame,
  );
}

function renderStyle(slug) {
  const style = catalog.styles.find((s) => s.slug === slug);
  if (!style) {
    app.replaceChildren(el('p', {}, `Unknown style "${slug}". `, el('a', { href: '#/' }, 'Back to all styles')));
    return;
  }
  app.replaceChildren(
    el(
      'header',
      {},
      el('a', { href: '#/' }, '← All styles'),
      el('h1', {}, style.name),
      el('p', {}, style.description),
      el(
        'p',
        { class: 'links' },
        el('a', { href: style.paths.style }, 'STYLE.md'),
        ' · ',
        el('a', { href: style.paths.tokens }, 'tokens.json'),
        ' · ',
        el('a', { href: style.paths.tokens_css }, 'tokens.css'),
      ),
    ),
    ...style.components.map(componentBlock),
  );
}

function route() {
  const m = location.hash.match(/^#\/style\/([a-z0-9-]+)$/);
  if (m) renderStyle(m[1]);
  else renderList();
  window.scrollTo(0, 0);
}

async function init() {
  try {
    const res = await fetch('catalog.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (e) {
    app.replaceChildren(el('p', { class: 'error' }, `Could not load catalog.json (${e.message}). Serve the repo over HTTP: npm run serve`));
    return;
  }
  window.addEventListener('hashchange', route);
  route();
}

init();
