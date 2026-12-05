# Agent Operational Contract

## 0. Overrides

**Temporary override file (`TEMP.md`):** If a file named `TEMP.md` exists in the project root, it serves as a temporary override mechanism for the agent's operational contract.

- **Purpose:** Allows the user to temporarily modify or suspend specific rules from this contract (e.g., for debugging, experimentation, or urgent workarounds).
- **Priority:** Rules defined in `TEMP.md` take precedence over any conflicting instructions elsewhere, including those in `AGENTS.md`. If a rule in `TEMP.md` contradicts a rule in `AGENTS.md`, the `TEMP.md` rule wins.
- **Duration:** The override remains active until the end of the current agent session (or until the file is removed). The agent must read `TEMP.md` at the start of each session and apply its rules throughout.
- **Action:** When `TEMP.md` exists:
  1. Read `TEMP.md` carefully before proceeding with any other steps.
  2. Treat its contents as mandatory instructions that override all other guidance.
  3. Continue to follow `TEMP.md` rules until the session ends (or the file is deleted).

## 1. Deterministic Verification Harness

This repository enforces code quality through a `justfile` contract and Git hooks.

**System Requirements:** See `HARNESS.md` for harness design and `STACK.md` for current implementation details.

**Documentation Maintenance:** The user must create and maintain `ARCHITECTURE.md` (domain invariants) and `STACK.md` (stack implementation). If missing, agents should prompt the user to create them from the `.dist` templates.

**Available commands:** `just setup`, `just check`, `just lint`, `just test`

**Harness Compliance:** Before implementation, agents must read `HARNESS.md` and `STACK.md`. For all verification tasks (linting, testing, formatting), use the harness tools (`just lint`, `just test`, `just check`). Do not bypass the harness or use alternative tools for problems the harness is designed to solve.

**Sandbox Constraints:** When system dependencies required by the verification harness (e.g., Docker containers, virtual machines, external scripts) are unavailable in the agent sandbox:
1. Detect the limitation immediately (failed command execution, permission errors)
2. Present clear options to the user with concrete next steps
3. Never stall without explicit user direction

**Example scenario:** If Docker is used (see current implementation in `STACK.md`) and socket access is restricted, ask: "Docker unavailable. Proceed with: a) Simplified validation (file checks), b) Manual execution needed, c) Adjust configuration?"

## 2. Specification Lifecycle Gate (Mandatory Entrypoint)
All specifications live under `specs/` (ignoring `specs/TEMPLATE.md`), with completed specifications archived in `specs/history/<TASK-ID>-<slug>.md`. When deriving `<TASK-ID>` for filenames, sanitize the raw `Task ID` to filesystem-safe characters by stripping leading `#` symbols and replacing any non-alphanumeric characters (other than `-` and `_`) with `-` (e.g., `JIRA-123`, `feat/42` → `feat-42`, `#42` → `42`). Before any implementation work, inspect the state of `specs/`:

1. **Both `specs/draft.md` and `specs/active.md` exist (Conflict State):** **Stop immediately.** Warn the user that an unarchived `specs/active.md` and `specs/draft.md` coexist, and ask which one to discard before proceeding. Do not modify any files.
2. **Only `specs/draft.md` exists (Refinement Mode):** If `specs/draft.md` is empty, treat it as non-existent (see rule 4). Otherwise, do NOT touch source or test files. Read `specs/draft.md`, `specs/TEMPLATE.md`, and `ARCHITECTURE.md` (if populated):
   - **Task ID check:** Check whether `specs/draft.md` begins with valid YAML frontmatter containing a non-empty `task_id` field (`---\ntask_id: <TASK-ID>\n---`). If missing or empty, **stop immediately**, ask the user for the `Task ID`, and once provided, prepend the YAML frontmatter block (`---\ntask_id: <TASK-ID>\n---`) to `specs/draft.md` before proceeding with refinement.
   - **Refinement & promotion:** Identify ambiguities, edge cases, missing acceptance criteria, or missing `Slug`, and collaborate with the user to refine the draft **in the user's language**. Upon explicit user approval, **atomically promote** the spec in a single turn:
     - Write `specs/active.md` **strictly in English**, conforming to the exact structure and sections of `specs/TEMPLATE.md` (populated with the `task_id` from `specs/draft.md`, `Status: active`, and all criteria unchecked `[ ]`).
     - Immediately remove `specs/draft.md`.
     - Stop and wait for execution confirmation.
3. **Only `specs/active.md` exists (Execution Mode):** Proceed to Section 3. Upon completion of all acceptance criteria, update `Status` to `archived` and move `specs/active.md` to `specs/history/<TASK-ID>-<slug>.md` using the sanitized `Task ID` and `Slug` defined in `specs/active.md`.
4. **Neither exists (or `specs/draft.md` is empty with no `specs/active.md`):** **Stop immediately.** Do not create or modify any files. Instruct the user to populate `specs/draft.md` with their raw requirement.

## 3. Mandatory Execution Workflow
1. **Pre-flight & scope declaration:** Read `specs/active.md`, `specs/TEMPLATE.md`, `ARCHITECTURE.md` (if populated), `HARNESS.md`, and `STACK.md`. Verify that `specs/active.md` conforms to `specs/TEMPLATE.md` (including valid `Task ID`, `Slug`, and checkable `Acceptance Criteria`); if malformed or missing metadata, stop and ask the user to fix it before coding. Inspect relevant files in read-only mode, output the exact list of target files for the current minimal increment (`Target files: ...`), and verify via `git status --short` that none of the declared `Target files` have pre-existing uncommitted changes.
2. **Fast feedback:** Run `just lint` during implementation.
3. **Scope expansion rules:** Files under `specs/` and `evo/` are excluded from scope caps. If modifying files outside the initial `Target files` becomes strictly necessary:
   - **Mechanical & test files (unlimited):** Barrel exports (`__init__.py`, `index.ts`), lockfiles, auto-generated artifacts, or existing test files broken by the declared changes may be added after declaring `Scope expansion (mechanical/test): <file> — <reason>`.
   - **Adjacent source files (soft cap = 1):** You may add **at most 1 adjacent source file** per slice autonomously, declared via `Scope expansion (source): <file> — <reason>` before touching the file.
   - **Cap overflow checkpoint:** If a slice requires modifying **more than 1 adjacent source file**, **stop immediately before touching the extra file(s)** (do NOT revert existing valid work unless broken). Report to the user:
     1. The exact rule triggered (`Section 3.3 — Adjacent source file cap exceeded`).
     2. The full scope accounting (`Initial target files`, `Current expanded files`, and the `Proposed extra file(s)` with specific justification for each).
     3. Ask explicitly: *"Do you authorize expanding the scope to these files, or should I split/re-scope the slice?"*
     Wait for explicit user confirmation before proceeding.
4. **Behavioral gate & revert checkpoint (`just test`):** Run `just test`. If it fails, number your fix attempts (`Fix attempt 1/2`, `Fix attempt 2/2`). If `just test` still fails after 2 fix attempts, **do NOT revert automatically — stop immediately** and report to the user:
   - The exact rule triggered (`Section 3.4 — Behavioral gate failed after 2 fix attempts`).
   - Which test(s) are failing and a concise summary of the failure output / root cause.
   - The list of tracked and untracked files currently modified in this slice.
   - Ask explicitly: *"Should I revert these uncommitted changes (`git checkout -- <tracked_target_files>` and remove newly created untracked files) and retry from scratch with a smaller increment, or do you want to intervene/guide the fix?"*
     Wait for explicit user confirmation before reverting or modifying any further files.
5. **Spec tracking, explicit staging & commit:** Once `just check` exits `0`, mark all satisfied criteria `[x]` in `specs/active.md`:
   - **Intermediate slice (unchecked `[ ]` criteria remain):** Keep `specs/active.md` in place, stage only the declared target files plus `specs/active.md` by explicit path, verify with `git diff --cached --name-only`, commit, and proceed to the next slice.
   - **Final slice (all criteria `[x]`):** Update `Status` to `archived` in `specs/active.md`, create `specs/history/` if missing, move and stage the spec via `git mv specs/active.md specs/history/<TASK-ID>-<slug>.md` (using the sanitized `Task ID`), run `git status --short`, stage **only** the declared target files by explicit path (`git add <file1> <file2>` — never `git add .` or `git add -A`), verify with `git diff --cached --name-only`, and commit.

## 4. Hard Boundaries (Non-Negotiable)
- **Never bypass hooks:** Do NOT use `--no-verify` on `git commit` or `git push`.
- **Never weaken the harness:** Do NOT modify harness configuration files (`justfile`, `stack.just`, `.githooks/*`, or linter/typechecker configurations) to make a failing check pass, unless explicitly instructed by the user.
- **Never modify `specs/TEMPLATE.md`** unless explicitly instructed by the user.
- **Never delete or weaken tests** to make broken implementation code pass.
- **Domain naming:** Avoid generic names (`Manager`, `Helper`, `Utils`, `Processor`, `Data`) for public classes, modules, or functions. Use explicit domain terms.
- **Scope discipline:** Modify only files directly required by `specs/active.md`, respecting the Scope Expansion Rules above.
- **Out-of-scope request handling:** When declining a user request because it falls outside the current specification scope, offer to save it as an evolution suggestion: "This request is outside the current specification scope. Would you like me to save it as `evo/<kebab-case-description>.md` for future consideration?" If the user agrees, create the file in `evo/` with a brief English description.
- **Harness evolution awareness:** When performing operations that could be implemented in the harness (common tasks similar to existing `just` commands like linting, testing, building, formatting), pause and:
  1. Create a file in `evo/` with a normalized name (kebab-case, brief English description) documenting the suggestion
  2. Notify the user: "This operation could be added to the harness. Created `evo/<suggestion-name>.md` for future evolution."
  Do not implement ad-hoc solutions for problems the harness should solve.

## 5. Human‑Operator Communication
When interacting with human operators, agents should follow the language‑following rules defined in `HUMANS.md`. Those rules cover language detection, conversation continuity, technical‑content boundaries, and translation constraints.

Operators may communicate in any language they prefer; agents must adapt while preserving English for all repository‑written content.
