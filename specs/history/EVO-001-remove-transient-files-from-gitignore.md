# EVO-001: Remove Transient Working Files from `.gitignore` (Rely on TEMP.md Cleanup)

- **Task ID:** `EVO-001`
- **Slug:** `remove-transient-files-from-gitignore`
- **Status:** `archived`

## Goal

Remove `stack.just`, `compose.stack.yml`, and `.env` from the template's `.gitignore` so the template stays clean and generic ("the repo is a template, do not pollute it"). These are transient working files created from their `.dist` templates during agent "Development Mode" sessions and are meant to be deleted afterwards; protection against committing them shifts from a passive ignore rule to the explicit `.agents/TEMP.md` cleanup mechanism, and documentation must describe them accordingly.

## Context & Constraints

- **Affected Modules:** `.gitignore`, `.agents/TEMP.md.dist`, `.github/README.md`, `.agents/skills/verify-change/SKILL.md`, `compose.stack.yml.dist` (plus any other doc found by the repository-wide search)
- **Architectural Constraints:** `justfile` contains `import 'stack.just'`, so `stack.just` must exist whenever the harness runs; the workflow (Development Mode copy, or a manual `cp stack.just.dist stack.just`) must create it from the template before harness use. `TEMP.md` is session-local; the persistent change belongs in `TEMP.md.dist`, which propagates to `TEMP.md` when the template is copied.
- **System Dependencies:** None
- **Sandbox Considerations:** None (file edits only)

### Current Behavior

- `.gitignore` contains four entries: `.agents/TEMP.md`, `stack.just`, `compose.stack.yml`, `.env`.
- `stack.just`, `compose.stack.yml`, and `.env` are untracked working copies produced from `stack.just.dist`, `compose.stack.yml.dist`, and `.env.dist`. None of them is committed.
- `stack.just` is currently present on disk (untracked), illustrating the transient-file state.
- Documentation describes these files as "git-ignored":
  - `.github/README.md` (Core Structure / Docker Compose sections) calls `stack.just` and `compose.stack.yml` "git-ignored, created from `<x>.dist` template".
  - `.agents/skills/verify-change/SKILL.md` says to copy `stack.just.dist` to `stack.just` "(git-ignored)".
  - `compose.stack.yml.dist` says "Copy this file to `compose.stack.yml` (git-ignored)".
- `.agents/TEMP.md` / `.agents/TEMP.md.dist` already create these files from `.dist` and delete them after the draft, but only implicitly via the "copy every `.dist` file in the root directory" rule — there is no explicit "files to delete if created" list.

### Desired Behavior

- `.gitignore` no longer lists `stack.just`, `compose.stack.yml`, or `.env`. It keeps `.agents/TEMP.md`.
- These three files are explicitly listed in `.agents/TEMP.md.dist` (the persistent template) as "files to delete if created", making the cleanup mechanism explicit rather than implicit.
- Documentation no longer claims these files are "git-ignored"; it describes them as transient working files created from `<x>.dist` and removed by the Development Mode cleanup.
- The template repo stays clean: only `.dist` templates and tracked governance files are committed; transient working files never persist as a normalized state.

## Proposed Solution

1. Edit `.gitignore`: remove the lines `stack.just`, `compose.stack.yml`, and `.env`. Keep `.agents/TEMP.md`.
2. Edit `.agents/TEMP.md.dist` (persistent template; `TEMP.md` is session-local): add an explicit "Files to delete if created" list naming `stack.just`, `compose.stack.yml`, and `.env`, wired into the existing Development Mode "Clean up after draft" directive.
3. Update `.github/README.md`: replace the "git-ignored" descriptions with "transient working file, created from `<x>.dist` and removed by Development Mode cleanup".
4. Update `.agents/skills/verify-change/SKILL.md`: change the "(git-ignored)" note to reflect the cleanup mechanism instead of git-ignore.
5. Update `compose.stack.yml.dist`: replace its "(git-ignored)" usage note with the transient-working-file description.
6. Run a repository-wide search for any remaining "git-ignored" / "gitignore" claims about these three files and correct them.
7. Decide the fate of the currently-present untracked `stack.just` on disk: once the `.gitignore` entry is removed it will appear in `git status`; keep it while the harness needs it (it is managed through the Development Mode workflow) or delete it when it is not an active working file.

## Acceptance Criteria

- [x] `.gitignore` no longer contains `stack.just`, `compose.stack.yml`, or `.env` (only `.agents/TEMP.md` remains among the previously listed entries).
- [x] `.agents/TEMP.md.dist` explicitly lists `stack.just`, `compose.stack.yml`, and `.env` as "files to delete if created".
- [x] `.github/README.md` and `.agents/skills/verify-change/SKILL.md` no longer describe these files as "git-ignored".
- [x] A repository-wide search finds no remaining documentation claiming these three files are git-ignored.
- [x] The verification harness still works: `justfile` imports `stack.just`, so the workflow must ensure `stack.just` is created from `stack.just.dist` before running `just lint` / `just test`.
- [x] No transient working file is committed to version control.

## Out of Scope

- Keeping the entries in `.gitignore` (rejected: it pollutes the template with agent-workflow-specific rules and duplicates the TEMP.md cleanup mechanism).
- Relying only on the implicit "copy every `.dist`" rule, without an explicit list (rejected: the operator wants an explicit "files to delete if created" list for clarity).
- Tracking these files in the template repository (rejected: they are project-specific working files, not template artifacts).
- Moving the cleanup logic entirely out of TEMP.md into a script (rejected as out of scope; the existing TEMP.md Development Mode is the designed mechanism).
- The separate evo `evo/gitignore-file-counting.md` (about excluding `.gitignore` from modified-file counting): different concern, must not be conflated.

## Implementation Notes

- `justfile` contains `import 'stack.just'`, so `stack.just` must exist whenever the harness runs. Removing it from `.gitignore` does not change this requirement, but the workflow (Development Mode copy, or a manual `cp stack.just.dist stack.just`) must create it from the template before harness use.
- `TEMP.md` is session-local; the persistent change belongs in `TEMP.md.dist`, which propagates to `TEMP.md` when the template is copied.
- The current on-disk `stack.just` is untracked. After removing the `.gitignore` entry it will show up in `git status`; the operator should decide whether to keep or delete it.
- This is a meta-change to governance/template files. Per the TEMP.md Development Mode, it is executed as a draft (copy the root `.dist` files, never commit them, clean up afterwards).

## Impact

- **Files affected:** `.gitignore`, `.agents/TEMP.md.dist`, `.github/README.md`, `.agents/skills/verify-change/SKILL.md`, `compose.stack.yml.dist` (plus any other doc found by the repository-wide search).
- **Dependencies:** None.
- **Backward compatibility:** Partial. The protection against committing these files shifts from a passive rule (`.gitignore`) to an active, self-managing workflow step (TEMP.md "never commit" + "clean up after draft"). Agents and operators must follow the Development Mode cleanup; derived projects that relied on these entries being git-ignored may need to adjust.

## Priority

High — The operator frames template cleanliness as a non-negotiable rule ("the repo is a template, do not pollute it"). While not a functional bug, keeping the template's `.gitignore` free of workflow-specific rules and aligning the documentation with the actual cleanup mechanism is core to the template's integrity.
