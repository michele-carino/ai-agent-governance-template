# Clarify Development Mode Cleanup Instructions for Transient Files

## Problem Statement
The Development Mode cleanup instructions are inconsistent across the `.dist` template files and indirect in `TEMP.md`. `compose.stack.yml.dist` explicitly states that `compose.stack.yml` is a "transient working file, removed by Development Mode cleanup," but `stack.just.dist` contains no such note, and `.env.dist` could not be verified by the agent (protected by the global `private_files` setting). `TEMP.md` directive #4 says "delete these newly created files" without listing them or clarifying whether files created by a harness command (e.g., `.env` created by `just setup`) are also subject to cleanup. This ambiguity caused a real miss: an agent deleted `stack.just` but left `.env` behind.

## Current Behavior
- `compose.stack.yml.dist` (line 7): "Copy this file to `compose.stack.yml` (transient working file, removed by Development Mode cleanup)" — explicit and clear.
- `stack.just.dist`: no mention of transience or cleanup.
- `.env.dist`: not readable by the agent (matches the global `private_files` setting); likely lacks a cleanup note.
- `TEMP.md` directive #1: instructs creating a copy of every root `.dist` file.
- `TEMP.md` directive #4: "Clean up after draft: At the end of the draft implementation, delete these newly created files." — an indirect reference to directive #1; does not list the files and does not address command-created files.
- `TEMP.md` directive #6: mentions `.env` among files that must not be gitignored, referencing the "files to delete if created" mechanism, but does not explicitly instruct deletion.

## Desired Behavior
- Every `.dist` template consistently states that its copied counterpart is a transient working file removed by Development Mode cleanup.
- `TEMP.md`'s cleanup directive explicitly identifies the transient files and clarifies that command-created files (e.g., `.env` from `just setup`) are included.
- An agent can determine the full cleanup set unambiguously, without cross-referencing multiple directives.

## Proposed Solution
1. Add a consistent header note to `stack.just.dist` and `.env.dist` matching `compose.stack.yml.dist`'s wording: "Copy this file to `<target>` (transient working file, removed by Development Mode cleanup)."
2. Rewrite `TEMP.md` directive #4 to be explicit, e.g.: "Clean up after draft: At the end of the draft implementation, delete the transient files derived from `.dist` templates — `.env`, `compose.stack.yml`, `stack.just` — regardless of whether the agent or a harness command (e.g., `just setup`) created them."
3. Optionally add a short cleanup checklist to `TEMP.md` so the agent can verify completion before finishing.

## Alternatives Considered
1. **Rely on `TEMP.md` alone** — Rejected: the indirect reference to directive #1 caused the agent to miss `.env`.
2. **Add cleanup notes only to the `.dist` files** — Rejected: `TEMP.md` is the authoritative source for Development Mode behavior and should state the rule explicitly.
3. **Add the transient files to `.gitignore`** — Rejected: `TEMP.md` directive #6 explicitly forbids this ("never add them, as that pollutes the template repo"); the cleanup mechanism ("files to delete if created" + "never commit") is the designed protection.

## Acceptance Criteria
- [ ] `stack.just.dist` and `.env.dist` contain a transience/cleanup note consistent with `compose.stack.yml.dist`.
- [ ] `TEMP.md` directive #4 explicitly lists the transient files and states that command-created files are included.
- [ ] An agent following the updated instructions would delete `.env`, `compose.stack.yml`, and `stack.just` after a draft implementation.

## Implementation Notes
- `.env.dist` is protected by the global `private_files` setting; the agent cannot read or edit it, so this change may require operator action or a settings adjustment.
- `TEMP.md` is a governance override file; per `AGENTS.md`, permanent changes to governance files should go through the full spec lifecycle. This evo file is a suggestion only.
- `compose.stack.yml.dist` is already correct and needs no change.

## Impact
- **Files affected:** `stack.just.dist`, `.env.dist` (operator action required), `TEMP.md`.
- **Dependencies:** none.
- **Backward compatibility:** Yes — purely documentation clarification; no behavioral change to the harness.

## Priority
Medium - The current instructions are mostly inferable, but the inconsistency caused a real cleanup miss. Improving clarity reduces agent error in Development Mode.