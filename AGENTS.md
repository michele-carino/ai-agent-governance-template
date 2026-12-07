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
4. **Neither exists (or `specs/draft.md` is empty with no `specs/active.md`):** **Stop immediately.** Do not create or modify any files. Instruct the user to populate `specs/draft.md` with their raw requirement — unless the Quick Path for Trivial Requests below applies.

### Quick Path for Trivial Requests

The quick path is an opt-in alternative for genuinely trivial requests, letting them bypass the draft → refine → execute ceremony. It must never conflict with the spec-driven process: consider it only when the request is reasonably not a long task that would be better defined with a specification. When in doubt, use the full flow.

**Eligibility — ALL criteria must hold** (or the **Evolution file creation** exception below applies):

- Exactly one file modified; no files created or deleted.
- Total diff of at most 20 changed lines (additions + deletions + modifications).
- No new dependencies; no lockfile or configuration-schema changes.
- No architectural, interface, or behavioral change beyond the trivial correction itself (e.g., typo fix, one-line bug fix, small documentation or config tweak).
- No changes to excluded paths: `AGENTS.md`, `GUARDRAILS.md`, `.agents/**`, `specs/**`, `evo/**`, `justfile`, `stack.just*`, `.githooks/**`, linter/formatter configurations, CI workflows. Governance and harness changes always require the full flow.
- The change is self-contained and reversible.

**Evolution file creation exception:** creating a single new `evo/<kebab-case-description>.md` file (conforming to `evo/TEMPLATE.md` per `GUARDRAILS.md`) is explicitly admitted as a Quick Path case, exempt from the "no files created", "at most 20 changed lines", and `evo/**` path exclusions. Modifying or deleting existing `evo/**` files, as well as all other excluded paths, remains excluded from the Quick Path.

**Procedure:**

1. **Neutral state only:** consider the quick path only when neither `specs/draft.md` nor `specs/active.md` exists (rule 4 state). Rules 1–3 are unaffected; whenever the quick path does not apply, rule 4 stands unchanged.
2. **Explicit confirmation:** state why the request qualifies under every criterion above (or under the evolution file creation exception) and name the exact target file to be modified or created. Proceed only on the operator's explicit confirmation; silence or ambiguity is not confirmation. An operator-initiated "use the quick path" request is still validated against the criteria before proceeding.
3. **Implement within confirmed scope:** the operator-confirmed file list replaces `specs/active.md` as the scope reference for `GUARDRAILS.md` scope-discipline purposes. The quick path never bypasses `GUARDRAILS.md`, the verification harness (`just lint` / `just test` / `just check` per §1), git hooks, or `.agents/rules/human-communication.md`.
4. **Escalate on doubt:** if the request is implementative or onerous, or becomes non-trivial mid-execution (scope grows, behavior changes, any criterion breaks), stop immediately and fall back to the full spec flow by populating `specs/draft.md`.

**Mechanism rationale:** the quick path is expressed purely as this rule, without a supporting skill — the simplest mechanism that enforces explicit confirmation and escalation. A skill would add ceremony and another artifact to maintain without adding safety.

## 3. Hard Boundaries (Non-Negotiable)

See `GUARDRAILS.md` for the complete list of non-negotiable rules. These are never bypassed.

## 4. Human-Operator Communication

When interacting with human operators, follow the rules in `.agents/rules/human-communication.md` (language detection, conversation continuity, technical-content boundaries, and iterative questions). Operators may communicate in any language they prefer; agents must adapt while preserving English for all repository-written content.