# GITHOOKS-FIX: Activate Versioned Git Hooks During Setup

- **Task ID:** `GITHOOKS-FIX`
- **Slug:** `git-hooks-activation`
- **Status:** `archived`

## Goal
The repository ships versioned git hooks (`.githooks/pre-commit` → `just lint`, `.githooks/pre-push` → `just check`) but nothing activates them in a fresh clone, so commits and pushes silently bypass every quality gate. This spec makes `just setup` activate the versioned hooks via `git config core.hooksPath .githooks`, documents the activation in the README Quick Start, and aligns the `verify-change` skill description with the actual `pre-push` command.

## Context & Constraints
- **Affected Modules:** `justfile` (`setup` recipe), `.github/README.md` (Quick Start step 2), `.agents/skills/verify-change/SKILL.md` (Git hooks integration section).
- **Architectural Constraints:** `justfile` is a harness file and `GUARDRAILS.md` forbids weakening it; this change strengthens enforcement. Activation must be idempotent and write only to local git config (`.git/config`), never global. The hook scripts `.githooks/pre-commit` and `.githooks/pre-push` must not be modified — they already run the correct commands.
- **System Dependencies:** git and just (already required). No new dependencies.
- **Sandbox Considerations:** `git config core.hooksPath` writes to local config only. In sandboxed environments without git-config write access, activation should warn rather than hard-fail.

## Acceptance Criteria
- [x] After `just setup`, `git config core.hooksPath` outputs `.githooks`.
- [x] A test commit visibly runs `pre-commit` (`just lint`) and a test push visibly runs `pre-push` (`just check`).
- [x] `just setup` remains idempotent (safe to re-run; never overwrites an existing customized `.env`).
- [x] `.github/README.md` Quick Start mentions hook activation as part of setup.
- [x] `.agents/skills/verify-change/SKILL.md` describes `pre-push` as running `just check`, matching the actual hook.

## Out of Scope
- Dedicated `just hooks` recipe for explicit activation (deferred to a separate spec).
- Warning guard that prints when `core.hooksPath` differs from `.githooks` (deferred to a separate spec).
- Modifications to the hook scripts `.githooks/pre-commit` and `.githooks/pre-push`.
- A CI workflow for lint/test (local hooks remain the intended enforcement mechanism).