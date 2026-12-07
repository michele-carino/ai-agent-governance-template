# EVO-003: Rescan Codebase Twice in Development Mode and Keep `.gitignore` Clean

- **Task ID:** `EVO-003`
- **Slug:** `rescan-codebase-twice-in-development-mode`
- **Status:** `archived`

## Goal

Add a Development Mode directive to `.agents/TEMP.md.dist` (and reflect it in the session-local `.agents/TEMP.md`) requiring that, after completing edits to the main governance repo, the agent rescans the entire codebase at least twice in search of stale references (old paths, old behavior descriptions, old file names, outdated cross-references), and codify the `.gitignore` hygiene principle: files the user is expected to redefine must never be listed in `.gitignore`.

## Context & Constraints

- **Affected Modules:** `.agents/TEMP.md.dist` (persistent template, committed), `.agents/TEMP.md` (session-local copy, git-ignored, not committed)
- **Architectural Constraints:** `TEMP.md` is session-local and git-ignored; the persistent change belongs in `TEMP.md.dist`, which propagates to `TEMP.md` when the template is copied. The directive must be additive; no existing behavior changes. The `.gitignore` hygiene principle generalizes `EVO-001`: it is not enough to remove specific entries; the rule must prevent re-introduction.
- **System Dependencies:** None
- **Sandbox Considerations:** None (file edits only)

### Current Behavior

- No directive requires a full codebase rescan after Development Mode edits; stale references are only caught if the agent happens to search for them.
- The archived spec `EVO-001` (`specs/history/EVO-001-remove-transient-files-from-gitignore.md`) removed specific `.gitignore` entries (`stack.just`, `compose.stack.yml`, `.env`) and added an explicit "files to delete if created" list to `TEMP.md.dist`, but did not codify a general principle against gitignoring user-redefined files.
- `.agents/TEMP.md.dist` Development Mode directives cover copying root `.dist` files, excluding them from file counts, never committing them, cleaning up after draft, and deleting evo files — but not rescanning for stale references.

### Desired Behavior

- In Development Mode (i.e., when modifying files in the main governance repo), after completing edits the agent rescans the entire codebase at least twice in search of stale references (old file paths, old behavior descriptions, old file names, outdated cross-references).
- This rescan requirement applies only in Development Mode; normal (non-governance) work is unaffected.
- Files the user is expected to redefine are never listed in `.gitignore`: doing so pollutes the template repo. The cleanup mechanism (`TEMP.md` "files to delete if created" + "never commit") is the designed protection, not `.gitignore` entries.

## Proposed Solution

Add one directive bullet to the "Development Mode Directives" section of `.agents/TEMP.md.dist` (and the same bullet to the session-local `.agents/TEMP.md`):

- **Rescan codebase twice:** only in Development Mode, after completing edits to the main governance repo, rescan the entire codebase at least twice in search of stale references (old paths, old behavior descriptions, old file names, outdated cross-references); normal (non-governance) work is unaffected. Also verify that no files the user is expected to redefine (e.g., `stack.just`, `compose.stack.yml`, `.env`) are listed in `.gitignore` — never add them, as that pollutes the template repo; the cleanup mechanism ("files to delete if created" + "never commit") is the designed protection.

The evo's optional item 2 (a separate general rule in `GUARDRAILS.md` or `.agents/rules/`) is deliberately not implemented: acceptance criterion 3 is satisfied by the directive itself, keeping the change minimal and focused.

## Acceptance Criteria

- [x] `.agents/TEMP.md.dist` contains a Development Mode directive requiring at least two full-codebase rescans for stale references after governance edits.
- [x] The directive explicitly states it applies only in Development Mode.
- [x] The directive states that files the user is expected to redefine must not be listed in `.gitignore` (the TEMP.md cleanup mechanism is the designed protection).
- [x] The session-local `.agents/TEMP.md` reflects the new directive (it is not versioned).
- [x] The verification harness passes (`just check` exits 0); note that `lint`/`test` are template stubs in this repository (verification gap, reported not counted as coverage).

## Out of Scope

- Rescanning in all modes, not just Development Mode (rejected by the operator: "this only if we're in development mode").
- A single rescan instead of two (rejected: the operator explicitly requires at least two passes).
- Re-introducing `.gitignore` entries for user-redefined files (rejected: pollutes the template repo, per `EVO-001`).
- A separate general `.gitignore` rule in `GUARDRAILS.md` or `.agents/rules/` (the evo marks it optional; the directive satisfies the acceptance criteria — kept out to minimize scope).
- The first evo `evo/user-evo-file-changes-are-intentional.md` (implemented as `EVO-002`, must not be conflated).

## Implementation Notes

- `TEMP.md` is session-local and git-ignored; the persistent change belongs in `TEMP.md.dist`, which propagates to `TEMP.md` when the template is copied.
- "Rescan the entire codebase" means a repository-wide search (e.g., grep for old paths/names/behaviors), not just the edited files.
- The directive applies to this session's Development Mode work: after the edits for `EVO-002` and `EVO-003`, two full-codebase rescans for stale references are performed as part of this implementation.
- Per the active `.agents/TEMP.md` Development Mode directive, the original evo file `evo/rescan-codebase-twice-in-development-mode.md` is deleted as part of implementing this evolution.

## Impact

- **Files affected:** `.agents/TEMP.md.dist` (committed), `.agents/TEMP.md` (session-local, not committed), plus deletion of `evo/rescan-codebase-twice-in-development-mode.md` per the TEMP.md directive.
- **Dependencies:** None.
- **Backward compatibility:** Yes — additive directive; no existing behavior changes.

## Priority

Medium — Improves the robustness of Development Mode meta-changes by catching stale references systematically, and codifies the template-cleanliness principle established by `EVO-001`. Not a functional bug, but reduces drift risk in the governance repo.
