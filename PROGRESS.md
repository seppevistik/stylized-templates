# Style Library — Progress

Plan: `docs/superpowers/plans/2026-12-28-style-library.md`
Spec: `docs/superpowers/specs/2026-12-28-style-library-design.md`

## Status (survey 2026-12-28)

Repo has only the spec + plan commits. No code yet. Node v22.23.4, npm 10.9.9 available.

| Task | State |
|---|---|
| 1. Project scaffold + frontmatter parser | done (6/6 tests pass) |
| 2. Component header parser | done (3/3 tests pass) |
| 3. Token helpers | done (4/4 tests pass) |
| 4. Style validator | done (19/19 tests pass, 32 total) |
| 5. Catalog builder CLI | **NEXT** |
| 6. Style template | todo |
| 7. Static file server | todo |
| 8. Screenshot script | todo |
| 9. Gallery | todo |
| 10. Agent guide, README, `/add-style` skill | todo |
| 11. CI workflow | todo |
| 12. Publish to GitHub | todo |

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

## Next: Task 5 — Catalog builder CLI (plan lines 826–1029)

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
