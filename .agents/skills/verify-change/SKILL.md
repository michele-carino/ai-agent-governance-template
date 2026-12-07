---
name: verify-change
description: Run the repository verification gates during an implementation slice. Use before marking acceptance criteria complete, staging, or archiving a spec.
---

# Verify a change

The verification harness separates concerns to remain stack-agnostic:

- **Public contract:** `justfile` defines available commands (`setup`, `check`, `lint`, `test`, `spec-lint`) and imports `stack.just` via `import 'stack.just'`.
- **Stack implementation:** `stack.just` implements the recipes referenced in `justfile` that are not already defined there (primarily `lint` and `test`), plus any stack-specific recipes.
- **Template:** `stack.just.dist` provides stub implementations; copy to `stack.just` (transient working file, removed by Development Mode cleanup) and customize for your stack.

## Procedure

1. Read `.agents/rules/stack.md` to understand the current implementation. If it is missing, ask the operator to populate it from `.agents/rules/stack.md.dist`.
2. Use the public recipes in `justfile`. Inspect the imported `stack.just` to identify what `lint` and `test` actually verify. Report placeholder recipes as a verification gap, not as evidence of coverage.
3. Run `just lint` during implementation and `just test` at the behavioral gate. On test failure, follow the numbered retry and stop rules in `.agents/skills/execute-spec/SKILL.md`. Never revert automatically.
4. Run `just check` before marking criteria complete. Record the commands, results, and any criteria that still require operator verification.
5. If a dependency is unavailable (e.g., Docker socket restricted), report the blocker and offer manual execution or an explicitly agreed limited check. Do not bypass hooks or substitute another runner for the harness.

## Git hooks integration

- `pre-commit`: runs `just lint` (fast static analysis).
- `pre-push`: runs `just check` (lint + test, full behavioral gate).
- Hooks are versioned in `.githooks/` for deterministic execution.