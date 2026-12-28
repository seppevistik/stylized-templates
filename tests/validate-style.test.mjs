import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateStyle } from '../scripts/lib/validate-style.mjs';
import { makeRepo, makeStyle, VALID_STYLE_MD, VALID_BUTTON_HTML } from './helpers/fixtures.mjs';

function errorsFor(overrides, slug = 'test-style') {
  const root = makeRepo();
  makeStyle(root, slug, overrides);
  return validateStyle(root, slug).errors;
}

function assertHasError(errors, pattern) {
  assert.ok(errors.some((e) => pattern.test(e)), `expected an error matching ${pattern}, got:\n${errors.join('\n')}`);
}

test('valid style has no errors and a full catalog entry', () => {
  const root = makeRepo();
  makeStyle(root);
  const { errors, entry } = validateStyle(root, 'test-style');
  assert.deepEqual(errors, []);
  assert.deepEqual(entry, {
    slug: 'test-style',
    name: 'Test Style',
    description: 'A style used in tests.',
    tags: ['test', 'minimal'],
    mood: ['calm'],
    use_cases: ['landing page'],
    color_scheme: 'light',
    fonts: ['Inter'],
    source: { type: 'url', ref: 'https://example.com', captured: '2026-12-28' },
    paths: {
      style: 'styles/test-style/STYLE.md',
      tokens: 'styles/test-style/tokens.json',
      tokens_css: 'styles/test-style/tokens.css',
      preview: 'styles/test-style/preview.png',
      brief: 'styles/test-style/BRIEF.md',
    },
    components: [
      { name: 'button', purpose: 'Primary action.', variants: ['primary', 'secondary'], path: 'styles/test-style/components/button.html', preview: 'styles/test-style/previews/button.png' },
    ],
  });
});

test('folder name must be kebab-case', () => {
  assertHasError(errorsFor({}, 'Bad_Name'), /kebab-case/);
});

test('missing STYLE.md', () => {
  assertHasError(errorsFor({ styleMd: null }), /STYLE\.md missing/);
});

test('missing required field', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('mood: [calm]\n', '') }), /"mood" missing/);
});

test('list field must be a list', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('tags: [test, minimal]', 'tags: test') }), /"tags" must be a list/);
});

test('slug must match folder', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('slug: test-style', 'slug: other') }), /does not match folder/);
});

test('color_scheme must be allowed value', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('color_scheme: light', 'color_scheme: neon') }), /color_scheme/);
});

test('source.type must be allowed value', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('type: url', 'type: magic') }), /source\.type/);
});

test('source.ref required unless manual', () => {
  const noRef = VALID_STYLE_MD.replace('  ref: https://example.com\n', '');
  assertHasError(errorsFor({ styleMd: noRef }), /source\.ref/);
  assert.deepEqual(errorsFor({ styleMd: noRef.replace('type: url', 'type: manual') }), []);
});

test('source.captured must be ISO date', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('2026-12-28', 'yesterday') }), /source\.captured/);
});

test('missing body heading', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace("## Don't\n", '') }), /heading "## Don't" missing/);
});

test('body headings out of order', () => {
  const swapped = VALID_STYLE_MD.replace('## Intent', '## TMP').replace('## Rules', '## Intent').replace('## TMP', '## Rules');
  assertHasError(errorsFor({ styleMd: swapped }), /order/);
});

test('malformed frontmatter reported, not thrown', () => {
  assertHasError(errorsFor({ styleMd: 'no frontmatter here' }), /STYLE\.md: missing frontmatter/);
});

test('tokens.json missing or invalid', () => {
  assertHasError(errorsFor({ tokensJson: null }), /tokens\.json missing/);
  assertHasError(errorsFor({ tokensJson: '{ nope' }), /tokens\.json: invalid JSON/);
});

test('tokens.css missing or incomplete', () => {
  assertHasError(errorsFor({ tokensCss: null }), /tokens\.css missing/);
  assertHasError(errorsFor({ tokensCss: ':root { --color-primary: #000; }' }), /--space-4/);
});

test('needs at least one component', () => {
  assertHasError(errorsFor({ components: {} }), /no components/);
});

test('component name must be kebab-case', () => {
  assertHasError(errorsFor({ components: { Big_Button: VALID_BUTTON_HTML.replace('component: button', 'component: Big_Button') } }), /kebab-case/);
});

test('component header required and must match file name', () => {
  assertHasError(errorsFor({ components: { button: '<!doctype html><html></html>' } }), /missing comment header/);
  assertHasError(errorsFor({ components: { card: VALID_BUTTON_HTML } }), /header says "button"/);
  assertHasError(errorsFor({ components: { button: VALID_BUTTON_HTML.replace('purpose: Primary action.\n', '') } }), /purpose/);
});

test('preview.png required', () => {
  assertHasError(errorsFor({ preview: null }), /preview\.png missing/);
});

test('component previews required', () => {
  assertHasError(errorsFor({ componentPreviews: false }), /previews\/button\.png missing/);
});

test('STYLE.md component list must match component files', () => {
  const card = VALID_BUTTON_HTML.replace('component: button', 'component: card');
  assertHasError(errorsFor({ components: { button: VALID_BUTTON_HTML, card } }), /card\.html is not listed/);
  const listsModal = VALID_STYLE_MD.replace('- button: primary action.', '- button: primary action.\n- modal: dialog.');
  assertHasError(errorsFor({ styleMd: listsModal }), /lists component "modal"/);
});

test('blank scalar field is reported as missing', () => {
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('description: A style used in tests.', 'description:') }), /"description" missing/);
  assertHasError(errorsFor({ styleMd: VALID_STYLE_MD.replace('name: Test Style', 'name:') }), /"name" missing/);
});

test('tokens.json must be a JSON object', () => {
  assertHasError(errorsFor({ tokensJson: 'null' }), /tokens\.json: must be a JSON object/);
  assertHasError(errorsFor({ tokensJson: '[]' }), /tokens\.json: must be a JSON object/);
});
