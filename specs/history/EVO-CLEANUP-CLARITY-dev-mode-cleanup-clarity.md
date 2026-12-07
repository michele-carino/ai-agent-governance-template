# EVO-CLEANUP-CLARITY: Clarify Development Mode Cleanup Instructions for Transient Files

- **Task ID:** `EVO-CLEANUP-CLARITY`
- **Slug:** `dev-mode-cleanup-clarity`
- **Status:** `archived`

## Goal
The Development Mode cleanup instructions are inconsistent: the active `TEMP.md` is less explicit than the `TEMP.md.dist` template, and `stack.just.dist` lacks a transience note, which caused a real cleanup miss (`.env` left behind). This spec syncs the active `TEMP.md` with the clearer template, clarifies that cleanup applies to command-created files, and adds a transience note to `stack.just.dist`.

## Context & Constraints
- **Affected Modules:** `.agents/TEMP.md`, `.agents/TEMP.md.dist`, `stack.just.dist`.
- **Architectural Constraints:** All affected files are governance or harness templates; changes are documentation-only with no behavioral change to the harness. `TEMP.md` overrides `AGENTS.md` when present, so its wording must remain unambiguous.
- **System Dependencies:** None (documentation only).
- **Sandbox Considerations:** `.env.dist` is protected by the global `private_files` setting; the agent cannot read or edit it, so its transience note requires operator action and is out of scope here.

## Acceptance Criteria
- [x] Active `TEMP.md` directive #4 explicitly lists the transient files (`.env`, `compose.stack.yml`, `stack.just`) and states that command-created files are included.
- [x] Active `TEMP.md` directive #1 matches the `TEMP.md.dist` scope clarification (project-root `.dist` files only; nested `.agents/rules/` templates are not disposable).
- [x] `TEMP.md.dist` directive #4 states that command-created files are included.
- [x] `stack.just.dist` contains a transience/cleanup note consistent with `compose.stack.yml.dist`.

## Out of Scope
- Modifying `.env.dist` (requires operator action due to the `private_files` setting).
- Adding the optional cleanup checklist to `TEMP.md`.
- Changing the cleanup mechanism itself (only clarifying the instructions).