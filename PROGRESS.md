# Style Library — Progress

Plan: `docs/superpowers/plans/2026-12-28-style-library.md`
Spec: `docs/superpowers/specs/2026-12-28-style-library-design.md`

## Status (survey 2026-12-28)

Repo has only the spec + plan commits. No code yet. Node v22.23.4, npm 10.9.9 available.

| Task | State |
|---|---|
| 1. Project scaffold + frontmatter parser | done (6/6 tests pass) |
| 2. Component header parser | done (3/3 tests pass) |
| 3. Token helpers | **NEXT** |
| 4. Style validator | todo |
| 5. Catalog builder CLI | todo |
| 6. Style template | todo |
| 7. Static file server | todo |
| 8. Screenshot script | todo |
| 9. Gallery | todo |
| 10. Agent guide, README, `/add-style` skill | todo |
| 11. CI workflow | todo |
| 12. Publish to GitHub | todo |

## Current task: Task 1 — Project scaffold + frontmatter parser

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
