# allow-ci-workflows-quick-path: Allow Trivial CI Workflow Fixes in Quick Path

- **Task ID:** `allow-ci-workflows-quick-path`
- **Slug:** `allow-ci-workflows-in-quick-path`
- **Status:** `archived`

## Goal
Remove `CI workflows` from the excluded paths list in `AGENTS.md` §2 (**Quick Path for Trivial Requests**) so trivial, single-file CI workflow fixes (≤ 20 changed lines, self-contained and reversible) can use the Quick Path.

## Context & Constraints
- **Affected Modules:** `AGENTS.md` (§2 Quick Path for Trivial Requests).
- **Architectural Constraints:** Governance meta-change executed under `.agents/TEMP.md` Development Mode (copy root `.dist` files if needed for `just check`, exclude from file count, never commit them, clean them up afterwards, rescan codebase twice for stale references). All other excluded paths and Quick Path safeguards remain intact.
- **System Dependencies:** Existing verification harness (`just check`).
- **Sandbox Considerations:** None.

## Acceptance Criteria
- [x] `AGENTS.md` §2 (**Quick Path for Trivial Requests**) no longer lists `CI workflows` among the excluded paths.
- [x] All other Quick Path criteria and excluded paths (`AGENTS.md`, `GUARDRAILS.md`, `.agents/**`, `specs/**`, `evo/**` except new `evo/*.md` creation, `justfile`, `stack.just*`, `.githooks/**`, linter/formatter configurations) remain unchanged.
- [x] Codebase is rescanned twice for stale references per `.agents/TEMP.md` Development Mode.
- [x] `just check` passes.

## Out of Scope
- Modifying `.github/workflows/sync-repo-metadata.yml` in this spec (can be done via Quick Path right after this spec completes).
