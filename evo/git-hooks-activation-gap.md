# Activate Versioned Git Hooks During Setup

## Problem Statement
The repository ships versioned git hooks (`.githooks/pre-commit` runs `just lint`, `.githooks/pre-push` runs `just check`) that are meant to mechanically enforce the quality gates, but nothing activates them in a fresh clone. `core.hooksPath` is unset and `.git/hooks/` contains only sample files, so commits and pushes silently bypass every gate. This undermines the framework's core promise of deterministic, mechanically verified governance: the enforcement layer exists on paper but never runs.

## Current Behavior
- `.githooks/pre-commit` (`exec just lint`) and `.githooks/pre-push` (`exec just check`) exist, are versioned, and are executable.
- `git config core.hooksPath` is unset; `.git/hooks/` contains only `*.sample` files.
- The `just setup` recipe is commented "# Activate git hooks", but its body only bootstraps `.env` from `.env.dist` and prints Docker/UID info — it never activates the hooks.
- Result: `git commit` and `git push` succeed without running any gate. Observed during QUICK-PATH execution (commit `a8eead0`), where hooks were found inactive despite the versioned files being present.
- Related documentation drift: `.agents/skills/verify-change/SKILL.md` states "pre-push: runs `just test`", while the actual hook runs `just check` (lint + test).

## Desired Behavior
- After running `just setup` (or an equivalent documented step), the versioned hooks are active: `git config core.hooksPath` returns `.githooks`.
- `git commit` triggers `pre-commit` (`just lint`) and `git push` triggers `pre-push` (`just check`).
- If hook activation is skipped or fails, the harness warns loudly instead of failing silently.

## Proposed Solution
1. Extend the `setup` recipe in `justfile` to run `git config core.hooksPath .githooks` (idempotent, local config only), keeping the existing `.env` bootstrap.
2. Optionally add a dedicated `hooks` recipe (`just hooks`) for explicit activation, invoked by `setup`.
3. Update `.github/README.md` (Quick Start step 2, "Activate Verification Harness") to state that setup also activates the versioned hooks.
4. Optional lightweight guard: have `lint`/`test` print a warning when `core.hooksPath` differs from `.githooks` — keep this minimal and non-blocking.
5. While touching hook documentation, align the `verify-change` skill description with the actual `pre-push` command (`just check`).

## Alternatives Considered
1. **Document manual activation only** (`git config core.hooksPath .githooks` in the README) — Rejected as the primary fix: relies on operator memory and leaves silent bypass possible; can complement automation.
2. **Copy or symlink hooks into `.git/hooks/`** — Rejected: not portable across clones/worktrees, breaks the "versioned in `.githooks/`" design, and symlinks behave inconsistently on Windows.
3. **Enforce via CI instead of local hooks** — Rejected: there is no lint/test CI workflow today; adding one would duplicate the harness and lose fast local feedback. Local hooks remain the intended mechanism.
4. **Fail hard in `just lint`/`just test` when hooks are inactive** — Rejected as too aggressive: would block legitimate workflows (e.g., sandboxed environments without git-config write access); a warning is proportionate.

## Acceptance Criteria
- [ ] After `just setup`, `git config core.hooksPath` outputs `.githooks`.
- [ ] A test commit visibly runs `pre-commit` (`just lint`) and a test push visibly runs `pre-push` (`just check`).
- [ ] `just setup` remains idempotent (safe to re-run; never overwrites an existing customized `.env`).
- [ ] `.github/README.md` Quick Start mentions hook activation as part of setup.
- [ ] Implementation goes through the full spec-driven flow (`justfile` is a harness file and an excluded path for the quick path).

## Implementation Notes
- `justfile` and `.githooks/**` are harness files: `GUARDRAILS.md` forbids weakening them; this change strengthens enforcement and must follow the full spec lifecycle (draft → refine → execute), never the quick path.
- `git config core.hooksPath .githooks` writes to local config only (`.git/config`), never global — safe and per-clone.
- Verify end-to-end activation on a fresh clone of the template (including the `sample` branch workflow).
- Suggested by the operator during QUICK-PATH execution, after the inactive-hooks gap was reported.

## Impact
- **Files affected:** `justfile` (setup recipe), `.github/README.md` (docs), optionally `.agents/skills/verify-change/SKILL.md` (description alignment).
- **Dependencies:** None beyond git and just (already required).
- **Backward compatibility:** Yes — purely additive enforcement; existing workflows keep working, they just start running the gates they were designed to run.

## Priority
High - Silent bypass of the quality gates defeats the framework's central guarantee ("mechanical verification gates"). Low implementation effort, high trust value.
