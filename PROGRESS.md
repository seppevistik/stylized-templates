# Style Library — Progress

Plan: `docs/superpowers/plans/2026-12-28-style-library.md`
Spec: `docs/superpowers/specs/2026-12-28-style-library-design.md`

## Status (last survey 2026-12-28, after commit 69b770f)

Repo has only the spec + plan commits. No code yet. Node v22.23.4, npm 10.9.9 available.

| Task | State |
|---|---|
| 1. Project scaffold + frontmatter parser | done (6/6 tests pass) |
| 2. Component header parser | done (3/3 tests pass) |
| 3. Token helpers | done (4/4 tests pass) |
| 4. Style validator | done (19/19 tests pass, 32 total) |
| 5. Catalog builder CLI | done (6/6 tests pass, 40 total; build + check OK) |
| 6. Style template | done (1/1 test pass, 41 total) |
| 7. Static file server | done (4/4 tests pass, 45 total; CLI smoke test OK on 8021) |
| 8. Screenshot script | done (manual check OK; 45 tests pass without Playwright) |
| 9. Gallery | done (browser check OK, 0 page errors) |
| 10. Agent guide, README, `/add-style` skill | done (docs checked against package.json + BODY_HEADINGS) |
| 11. CI workflow | done (YAML parses; clean-clone CI sim 45/45 + check OK) |
| 12. Publish to GitHub | **BLOCKED: needs explicit user confirmation (public repo)** |

## Verification log

- 2026-12-28 (after Task 2): `npm test` passes 9/9. `node --check` is clean on `scripts/lib/*.mjs`. Committed
  files match the plan's code blocks byte-for-byte (`package.json`, frontmatter + component-header modules and tests).
  No lint is configured (the plan defines none). `npm run build` fails as expected until Task 5 adds
  `scripts/build-catalog.mjs`. No defects found.
- 2026-12-28 (after Task 4): `npm test` passes 34/34. `node --check` is clean on every script and test.
  Task 3 and 4 files matched the plan. Two validator defects were found and fixed, with regression tests
  (this deviates from the plan code on purpose):
  1. A blank scalar like `description:` parsed as `{}` and passed the "missing" check, which put
     `description: {}` into the catalog. `isBlank()` now treats an empty map as missing.
  2. A `tokens.json` of `null` or `[]` passed silently. It now reports "tokens.json: must be a JSON object of token groups".
  `npm run build` still waits on Task 5.
- 2026-12-28 (after Task 6): `npm test` passes 41/41. `node --check` is clean. `npm run build` writes 0 styles,
  `npm run check` passes, and the tree stays clean afterwards (timestamp kept). The Task 5 files match the plan byte-for-byte.
  Template check: every `var(--…)` in `button.html` and every `` `--…` `` named in `STYLE.md` is declared in `tokens.css`.
  All `tokens.json` values match `tokens.css` (the shadow leaves out a 0 spread, which is equivalent). The template
  validates when copied as `style-slug`. No defects found.

- 2026-12-28 (after Task 8): `npm test` passes 45/45 with Playwright installed (no test imports it). `node --check` is clean.
  With the temporary `styles/` moved aside, `npm run build` and `check` pass and the tree stays clean. `serve.mjs`, its test,
  and `screenshot.mjs` matched the plan byte-for-byte. One defect was found and fixed (an intentional deviation from the plan):
  the screenshot viewport was 1280x800, and a full-page shot is never shorter than the viewport, so the template preview was
  800px tall with about 700px blank. That goes against the spec's "full height" and wastes the preview. The viewport height is now 100.
  Checked: the template preview is 1280x103, and a 2-component stack (button + 400px block) is 1280x567 with nothing cut off.

- 2026-12-28 (after Task 10): `npm test` passes 45/45, `npm run check` passes with 0 styles, and `node --check` is clean
  (including `gallery.js`). `index.html`, `gallery.js`, `CLAUDE.md`, `README.md` and `SKILL.md` match the plan byte-for-byte.
  `gallery.css` differs only by the intended `object-position: left top`. Browser checks against the real (empty) catalog:
  it shows "No styles yet. Add one with /add-style.", `#/style/nope` shows "Unknown style" with a back link, and there are 0 page errors.
  The skill's `npx playwright screenshot --full-page` exists in Playwright 1.66. The docs' commands and headings match the tooling.
  No defects found.

## Next: Task 11 — CI workflow (plan lines 2033–2106)

File: `.github/workflows/ci.yml` (plan lines 2046–2091, verbatim).
Acceptance criteria: on push to `main`, PRs, and manual dispatch, the `check` job runs `npm test` and `npm run check`
on Node 22 with no `npm install` (built-ins only). The `deploy` job runs only on `main` (not PRs), needs `check`, and uploads the
repo root as the Pages artifact (`node_modules` is not checked out, and `.git` is excluded by upload-pages-artifact).
Test steps:
1. Write the file (no `.github/` exists yet, and there's no git remote).
2. Run the plan's `node -e` regex check and expect `ok`.
3. Survey 4 notes: PyYAML, ruby, yq and actionlint are not available, but `playwright-core` includes a YAML parser.
   For a real parse (verification only, nothing ships that depends on it), run:
   `node -e "const {yaml}=require('./node_modules/playwright-core/lib/utilsBundle.js'); const w=yaml.parse(require('fs').readFileSync('.github/workflows/ci.yml','utf8')); console.log(Object.keys(w.jobs), w.jobs.deploy.needs, w.on)"`
   It should show jobs `check` and `deploy`, deploy needs `check`, and the triggers push[main], pull_request and workflow_dispatch.
   Watch for a YAML gotcha: unquoted `on:` must stay a string key here (that parser follows YAML 1.2, so it isn't a boolean).
4. Simulate the CI steps locally from a clean clone without `node_modules`: `git clone . /tmp/ci-sim && cd /tmp/ci-sim && npm test && npm run check`.
   This proves CI needs no `npm install`.
5. Commit `ci: add test, check, and Pages deploy workflow`. Full validation happens only on the first push (Task 12, gated).

## Task 12 — BLOCKED ON EXPLICIT USER CONFIRMATION

Task 12 creates a **public** GitHub repo `seppevistik/stylized-templates`, pushes, and enables Pages. The plan requires
asking the user first. Autonomous turns must **not** run any Task 12 command. Finish Tasks 1–11 locally, then stop
and report, asking the user to confirm publishing.

Read-only preflight (2026-12-28, after b785e40): `gh` is authenticated as `seppevistik` (via GH_TOKEN).
`seppevistik/stylized-templates` does **not** exist yet. Local branch is `main`, with no remote. Tasks 1–11 are committed and the tree is clean.
Once confirmed, run plan Steps 2–5 (plan lines 2120–2148): `gh repo create --public --source . --remote origin --push`,
enable Pages (`build_type=workflow`), re-run CI with `workflow_dispatch` and watch it, then curl the raw `catalog.json` and report the Pages URL.
Open question for the user: this `PROGRESS.md` (internal build notes) would be published too. Keep it, or delete it before pushing?

## Done: Task 7 — Static file server (plan lines 1264–1415)

Files: `scripts/serve.mjs`, `tests/serve.test.mjs`. Task 8 (screenshots) imports `createStaticServer`.
Acceptance criteria: `createStaticServer(root)` returns an unstarted `http.Server`. A directory maps to its `index.html`.
Content types by extension. 404 for a missing file, 403 for traversal. Every response sends `cache-control: no-store`.
CLI port comes from `--port`, then `PORT`, then 8021.
Test steps: 4 tests fail with `Cannot find module`, then implement, then `npm test` expects 45/45, then commit `feat: add static file server`.
Survey 3 notes: copy plan lines 1280–1324 into the test and plan lines 1336–1400 into `serve.mjs` (verbatim).
The tests listen on port 0, so they don't clash with the preview port. Extra manual check:
`node scripts/serve.mjs --port 8021`, then `curl -I /catalog.json` should return 200 with `no-store`.
Nothing to fetch for the gallery yet (Task 9).

## Done: Task 5 — Catalog builder CLI (plan lines 826–1029)

Files: `scripts/build-catalog.mjs`, `tests/build-catalog.test.mjs`, and a generated `catalog.json`.
Depends on `validateStyle` (Task 4, done). Tasks 6, 8, 9 and 11 need this.

Acceptance criteria:
- Exports `listStyleSlugs(root)` (sorted directory names under `styles/`, `[]` when `styles/` is missing),
  `buildCatalog(root)` returning `{ styles, problems }`, and `main(argv, root)`.
- Build mode: all styles valid, so it writes `{ generated, styles }` with 2-space indent and a trailing newline,
  then exits 0. When the styles are unchanged it keeps the existing `generated` timestamp.
- Any invalid style: it prints the errors grouped by slug, writes nothing, and exits 1.
- `--check`: it never writes. It exits 1 on any invalid style or a missing/stale catalog (message contains "stale"),
  otherwise it prints `✓ N style(s) valid, catalog.json up to date.` and exits 0.
- It runs from the repo root via `process.cwd()`.

Test steps:
1. Copy `tests/build-catalog.test.mjs` from the plan (6 tests, which spawn the CLI in temp repos).
   Run `node --test tests/build-catalog.test.mjs` and expect FAIL.
2. Copy the implementation from the plan, then run `npm test` and expect 40/40 (34 + 6).
3. `npm run build` should print `✓ catalog.json written with 0 style(s).`, and `npm run check` should print
   `✓ 0 style(s) valid, catalog.json up to date.`
4. Commit `feat: add catalog builder with check mode` with `catalog.json`.

## Done: Task 3 — Token helpers

Files: `scripts/lib/tokens.mjs`, `tests/tokens.test.mjs` (plan lines 321–425).
Acceptance criteria: `flattenTokens` (skips `$` keys, a token is an object with `$value`), `cssVarName` (`--` + path joined by `-`),
`cssCustomProperties` (declarations only, usages are ignored), `missingCssVars` (in token order).
Test steps: test fails with `Cannot find module`, then implement, `npm test` passes, then commit `feat: add DTCG token helpers`.
Notes (survey 2): 4 new tests, so expect 13/13 total. Task 4 (validator) consumes `missingCssVars`, so this blocks Tasks 4–6.
`Object.entries` puts integer-like keys first. The plan accepts that, and its fixture keeps `space.4` in a separate group.

## Done: Task 1 — Project scaffold + frontmatter parser

Files: `package.json`, `.gitignore`, `scripts/lib/frontmatter.mjs`, `tests/frontmatter.test.mjs`
(exact contents in plan, lines 52–227).

Acceptance criteria:
- `package.json`: `"type": "module"`, private, scripts `build`, `check`, `test` (`node --test`), `screenshot`, `serve`.
- `.gitignore` ignores `node_modules/`.
- `parseFrontmatter(text)` returns `{ data, body }`; throws `missing frontmatter` when no `---` block; handles CRLF.
- `parseYamlSubset(src)` supports `key: scalar`, inline lists `[a, b]` / `[]`, one-level indented maps,
  quoted strings, `#` comments only when preceded by whitespace/line start (URL fragments kept);
  empty nested value -> `''`; errors mention `line N` and `unexpected indentation`.
- No dependencies beyond Node built-ins.

Test steps:
1. Write `tests/frontmatter.test.mjs` (6 tests), run `npm test` and expect FAIL (`Cannot find module`).
2. Write `scripts/lib/frontmatter.mjs`, run `npm test` and expect PASS: 6 tests, 0 failures.
3. Commit: `feat: add project scaffold and frontmatter parser` + Co-Authored-By trailer.

## Task 8 notes

- Playwright ^1.66.1 and Chromium headless shell are installed, with no missing system libraries.
- `npm run screenshot -- style-slug` writes a preview showing three buttons on white (checked by eye).
  `node scripts/screenshot.mjs does-not-exist` exits 1 with `style "does-not-exist" not found in styles/`.
- The temporary `styles/style-slug/` (copied from the template, with a preview) is kept **uncommitted** for Task 9's check.
  It must be deleted at the end of Task 9. `npm run check` fails while it exists because the catalog is stale. That is expected.
- ~~`preview.png` was 1280x800 for about 100px of content~~. Fixed in verify (see log): viewport height is now 100.

## Task 9 notes

- `index.html` and `gallery/*` were copied verbatim from the plan, except for 1 CSS change (an intentional deviation):
  `.card img` uses `object-position: left top` instead of `top`. After the Task 8 screenshot fix, previews are short and wide
  (1280x103). `cover` scales them to fill the 180px card height, and the plan's `top` centres them horizontally, so the card
  showed the blank middle and the buttons at the left were cropped off. With `left top` the buttons show (checked visually).
- Browser check (Playwright against `node scripts/serve.mjs --port 8021`): `empty text: No styles match.` and `page errors: 0`.
  Filtering by tag works, and clicking a card routes to `#/style/style-slug`. All 4 source links are relative and return 200.
  "Copy HTML" copies the full file (1337 chars) and the button shows "Copied". The detail iframe shows 3 buttons, not clipped.
  All URLs are relative (`catalog.json`, `gallery/gallery.js`, component paths).
- Cleanup done: `styles/` was removed and `catalog.json` restored via `git checkout`. `npm run check` passes with 0 styles,
  and 45/45 tests pass.
