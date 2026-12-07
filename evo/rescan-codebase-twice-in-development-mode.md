# Rescan Codebase Twice in Development Mode and Keep `.gitignore` Clean

## Problem Statement
When the agent performs meta-changes to the main governance repository in Development Mode (editing `AGENTS.md`, `GUARDRAILS.md`, `.agents/`, templates, docs), stale references can persist: old file paths, old behavior descriptions, old file names, or outdated cross-references in docs, skills, and templates that were not updated alongside the edit. Additionally, `.gitignore` can accumulate entries for files the user is expected to redefine (e.g., `stack.just`, `.env`, `compose.stack.yml`), polluting the template repo. A systematic rescan and a codified `.gitignore` hygiene rule prevent both.

## Current Behavior
- No directive requires a full codebase rescan after Development Mode edits; stale references are only caught if the agent happens to search for them.
- The archived spec `EVO-001` (`specs/history/EVO-001-remove-transient-files-from-gitignore.md`) removed specific `.gitignore` entries (`stack.just`, `compose.stack.yml`, `.env`) and added an explicit "files to delete if created" list to `TEMP.md.dist`, but did not codify a general principle against gitignoring user-redefined files.
- `.agents/TEMP.md.dist` Development Mode directives cover copying root `.dist` files, excluding them from file counts, never committing them, cleaning up after draft, and deleting evo files — but not rescanning for stale references.

## Desired Behavior
- In Development Mode (i.e., when modifying files in the main governance repo), after completing edits the agent rescans the entire codebase at least twice in search of stale references (old paths, old behavior descriptions, old file names, outdated cross-references).
- This rescan requirement applies only in Development Mode; normal (non-governance) work is unaffected.
- Files the user is expected to redefine are never listed in `.gitignore`: doing so pollutes the template repo. The cleanup mechanism (`TEMP.md` "files to delete if created" + "never commit") is the designed protection, not `.gitignore` entries.

## Proposed Solution
1. Add a directive to `.agents/TEMP.md.dist` (and consequently to the session-local `.agents/TEMP.md`, which is not versioned): "Rescan codebase twice: in Development Mode, after completing edits to the main governance repo, rescan the entire codebase at least twice in search of stale references. Also verify that no files the user is expected to redefine are listed in `.gitignore`."
2. Optionally codify the `.gitignore` hygiene principle as a general rule (e.g., in `GUARDRAILS.md` or `.agents/rules/`): "Never add to `.gitignore` files the user is expected to redefine; rely on the TEMP.md cleanup mechanism instead."

## Alternatives Considered
1. **Single rescan instead of two** — Rejected. The operator explicitly requires at least two passes to catch references missed on the first sweep.
2. **Rescan in all modes, not just Development Mode** — Rejected. The operator scoped it: "this only if we're in development mode." Normal work has its own verification (spec lifecycle, harness).
3. **Keep `.gitignore` entries for user-redefined files** — Rejected. It pollutes the template repo (the rule established by `EVO-001` and the operator's "the repo is a template, do not pollute it" principle).

## Acceptance Criteria
- [ ] `.agents/TEMP.md.dist` contains a Development Mode directive requiring at least two full-codebase rescans for stale references after governance edits.
- [ ] The directive explicitly states it applies only in Development Mode.
- [ ] The directive (or a related rule) states that files the user is expected to redefine must not be listed in `.gitignore`.
- [ ] The session-local `.agents/TEMP.md` reflects the new directive (it is not versioned).

## Implementation Notes
- `TEMP.md` is session-local and git-ignored; the persistent change belongs in `TEMP.md.dist`, which propagates to `TEMP.md` when the template is copied.
- "Rescan the entire codebase" means a repository-wide search (e.g., grep for old paths/names/behaviors), not just the edited files.
- The `.gitignore` hygiene principle generalizes `EVO-001`: it is not enough to remove specific entries; the rule must prevent re-introduction.

## Impact
- **Files affected:** `.agents/TEMP.md.dist` (primary), `.agents/TEMP.md` (session-local copy), possibly `GUARDRAILS.md` or `.agents/rules/` for the `.gitignore` principle.
- **Dependencies:** None.
- **Backward compatibility:** Yes — additive directive; no existing behavior changes.

## Priority
Medium — Improves the robustness of Development Mode meta-changes by catching stale references systematically, and codifies the template-cleanliness principle established by `EVO-001`. Not a functional bug, but reduces drift risk in the governance repo.