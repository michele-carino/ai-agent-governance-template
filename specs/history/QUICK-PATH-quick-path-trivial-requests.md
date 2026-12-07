# QUICK-PATH: Quick Path for Trivial Requests

- **Task ID:** `QUICK-PATH`
- **Slug:** `quick-path-trivial-requests`
- **Status:** `archived`

## Goal

Add a confirmation-gated "Quick Path" subsection to `AGENTS.md` §2 (Specification Lifecycle Gate) so genuinely trivial requests can bypass the full draft → refine → execute ceremony without weakening the spec-driven process for substantive work. Derived from evolution proposal `evo/quick-path-trivial-requests.md`; the quick path applies only when the request is reasonably not a long task, requires explicit operator confirmation, and escalates to the full spec flow on any doubt or mid-execution non-triviality.

## Context & Constraints

- **Affected Modules:** `AGENTS.md` (§2 Specification Lifecycle Gate) — sole implementation target; no skill or harness file changes.
- **Architectural Constraints:** Governance meta-change, backward compatible: the full spec flow remains the default entry point. Gate rules 1–3 unchanged; rule 4 behavior preserved whenever the quick path does not apply. The quick path never bypasses `GUARDRAILS.md`, the verification harness, git hooks, or `.agents/rules/human-communication.md`. Mechanism: an `AGENTS.md` subsection only, with no supporting skill (operator-confirmed).
- **System Dependencies:** None for the documentation change itself; verification uses the existing harness (`just lint`, `just test`, `just check`, `just spec-lint`), where `spec-lint` runs via Docker Compose.
- **Sandbox Considerations:** Docker may be unavailable in the sandbox — per `AGENTS.md` §1, detect immediately, report, and present concrete options instead of stalling. Development Mode (`.agents/TEMP.md`) is active: working copies `stack.just` and `compose.stack.yml` (created from root `.dist` files) are excluded from the changed-file count, never committed, and deleted at the end of the draft; the source evo file is deleted after implementation; two stale-reference rescans are required after edits.

## Acceptance Criteria

- [x] `AGENTS.md` §2 contains a "Quick Path for Trivial Requests" subsection whose triviality criteria require ALL of: exactly one file modified; total diff ≤ 20 changed lines; no new dependencies; no files created or deleted; no architectural, interface, or behavioral change beyond the trivial correction; no changes to excluded paths (`AGENTS.md`, `GUARDRAILS.md`, `.agents/**`, `specs/**`, `evo/**`, `justfile`, `stack.just*`, `.githooks/**`, linter/formatter configurations, CI workflows); change self-contained and reversible.
- [x] The subsection requires explicit operator confirmation before bypassing the spec flow: the agent states why the request qualifies and lists the exact target files; silence or ambiguity is not confirmation; operator-initiated quick-path requests are still validated against the criteria.
- [x] The subsection mandates stopping and escalating to the full spec flow (populate `specs/draft.md`) when the request is implementative/onerous or becomes non-trivial mid-execution.
- [x] The subsection states the quick path is considered only in the neutral `specs/` state (neither `specs/draft.md` nor `specs/active.md` exists), and that gate rules 1–3 are unchanged.
- [x] The subsection states that `GUARDRAILS.md` hard boundaries, the verification harness (`just lint` / `just test` / `just check`), git hooks, and human-communication rules are not bypassed, and that the operator-confirmed file list serves as the scope reference in place of `specs/active.md`.
- [x] The subsection documents the mechanism rationale (AGENTS.md rule only; no supporting skill).
- [x] No file other than `AGENTS.md` is modified by the implementation step (skills, harness, and other governance files untouched), verified via `git status --short`.

## Out of Scope

- Creating or modifying skills (`refine-spec`, `execute-spec`, `verify-change`) or adding a new supporting skill.
- Changing gate rules 1–3, `GUARDRAILS.md`, or any harness/configuration file.
- Auto-detecting trivial requests and bypassing the gate without explicit operator confirmation.
- Introducing a separate lightweight "trivial" spec type.
