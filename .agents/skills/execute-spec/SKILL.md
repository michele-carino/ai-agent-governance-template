---
name: execute-spec
description: Execute an approved specification in specs/active.md through minimal, verified slices with scope discipline and explicit staging. Use when only specs/active.md exists and execution is confirmed.
---

# Execute a Specification

Use this procedure when `specs/active.md` exists and the user has confirmed execution. Follow each slice in order.

## 1. Pre-flight & scope declaration

Read `specs/active.md`, `specs/TEMPLATE.md`, `.agents/rules/architecture.md` (if populated), `.agents/skills/verify-change/SKILL.md`, and `.agents/rules/stack.md`. Verify that `specs/active.md` conforms to `specs/TEMPLATE.md` (valid `Task ID`, `Slug`, checkable `Acceptance Criteria`); if malformed or missing metadata, stop and ask the user to fix it before coding. Inspect relevant files read-only, output the exact list of target files for the current minimal increment (`Target files: ...`), and verify via `git status --short` that none of the declared `Target files` have pre-existing uncommitted changes.

## 2. Fast feedback

Run `just lint` during implementation.

## 3. Scope expansion rules

Files under `specs/` and `evo/` are excluded from scope caps. If modifying files outside the initial `Target files` becomes strictly necessary:

- **Mechanical & test files (unlimited):** barrel exports (`__init__.py`, `index.ts`), lockfiles, auto-generated artifacts, or existing test files broken by the declared changes may be added after declaring `Scope expansion (mechanical/test): <file> — <reason>`.
- **Adjacent source files (soft cap = 1):** add at most 1 adjacent source file per slice autonomously, declared via `Scope expansion (source): <file> — <reason>` before touching it.
- **Cap overflow checkpoint:** if a slice requires more than 1 adjacent source file, stop before touching the extra files (do NOT revert existing valid work unless broken). Report the rule triggered (`Section 3.3 — Adjacent source file cap exceeded`), the full scope accounting, and ask: *"Do you authorize expanding the scope to these files, or should I split/re-scope the slice?"* Wait for explicit confirmation.

## 4. Behavioral gate & revert checkpoint (`just test`)

Run `just test`. If it fails, number your fix attempts (`Fix attempt 1/2`, `Fix attempt 2/2`). If `just test` still fails after 2 attempts, **do NOT revert automatically — stop immediately** and report the rule triggered (`Section 3.4 — Behavioral gate failed after 2 fix attempts`), which tests fail and a concise root cause, the list of tracked and untracked files modified in this slice, and ask: *"Should I revert these uncommitted changes and retry from scratch with a smaller increment, or do you want to intervene/guide the fix?"* Wait for explicit confirmation.

## 5. Spec tracking, explicit staging & commit

Once `just check` exits `0`, mark all satisfied criteria `[x]` in `specs/active.md`:

- **Intermediate slice (unchecked `[ ]` criteria remain):** keep `specs/active.md` in place, stage only the declared target files plus `specs/active.md` by explicit path, verify with `git diff --cached --name-only`, commit, and proceed to the next slice.
- **Final slice (all criteria `[x]`):** update `Status` to `archived` in `specs/active.md`, create `specs/history/` if missing, move and stage the spec via `git mv specs/active.md specs/history/<TASK-ID>-<slug>.md` (using the sanitized `Task ID`), run `git status --short`, stage **only** the declared target files by explicit path (`git add <file1> <file2>` — never `git add .` or `git add -A`), verify with `git diff --cached --name-only`, and commit.