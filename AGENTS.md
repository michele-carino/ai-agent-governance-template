# Agent Operational Contract

## 0. Overrides

If `.agents/TEMP.md` exists, read it first and apply its rules throughout the session; they take precedence over any conflicting instruction in this contract, including `GUARDRAILS.md` and `.agents/rules/human-communication.md`.

## 1. Verification Harness

Use the harness for all verification tasks (linting, testing, formatting): `just setup`, `just lint`, `just test`, `just check`, `just spec-lint`. Do not bypass the harness or substitute alternative tools for problems it is designed to solve. See `.agents/skills/verify-change/SKILL.md` for the procedure and `.agents/rules/stack.md` for the current stack implementation. If a required system dependency (e.g., Docker) is unavailable in the sandbox, detect it immediately, report it, and present concrete options instead of stalling.

## 2. Specification Lifecycle Gate (Mandatory Entrypoint)

All specifications live under `specs/` (ignoring `specs/TEMPLATE.md`); completed specifications archive to `specs/history/<TASK-ID>-<slug>.md`. When deriving `<TASK-ID>`, sanitize the raw `Task ID` by stripping leading `#` symbols and replacing any non-alphanumeric character (other than `-` and `_`) with `-` (e.g., `JIRA-123`, `feat/42` → `feat-42`, `#42` → `42`). Before any implementation work, inspect the state of `specs/`:

1. **Both `specs/draft.md` and `specs/active.md` exist (Conflict State):** **Stop immediately.** Warn the user that an unarchived `specs/active.md` and `specs/draft.md` coexist, and ask which one to discard before proceeding. Do not modify any files.
2. **Only `specs/draft.md` exists (Refinement Mode):** If `specs/draft.md` is empty, treat it as non-existent (see rule 4). Otherwise, do NOT touch source or test files. Open `.agents/skills/refine-spec/SKILL.md` and follow it.
3. **Only `specs/active.md` exists (Execution Mode):** Open `.agents/skills/execute-spec/SKILL.md` and follow it before writing any code.
4. **Neither exists (or `specs/draft.md` is empty with no `specs/active.md`):** **Stop immediately.** Do not create or modify any files. Instruct the user to populate `specs/draft.md` with their raw requirement.

## 3. Hard Boundaries (Non-Negotiable)

See `GUARDRAILS.md` for the complete list of non-negotiable rules. These are never bypassed.

## 4. Human-Operator Communication

When interacting with human operators, follow the rules in `.agents/rules/human-communication.md` (language detection, conversation continuity, technical-content boundaries, and iterative questions). Operators may communicate in any language they prefer; agents must adapt while preserving English for all repository-written content.