# EVO-002: Treat User Modifications and Deletions of Evo Files as Intentional

- **Task ID:** `EVO-002`
- **Slug:** `user-evo-file-changes-are-intentional`
- **Status:** `archived`

## Goal

Add a governance rule to `GUARDRAILS.md` stating that user modifications or deletions of evo files during agent work are intentional operator interventions ("blocks"): the agent must not restore, revert, or treat them as errors, must exclude user-modified evo files from its main commit (committing them separately with the message "Evo files notes"), and must re-read and adapt if the evo file currently being implemented is modified.

## Context & Constraints

- **Affected Modules:** `GUARDRAILS.md`
- **Architectural Constraints:** `GUARDRAILS.md` is the hard-boundaries document referenced by `AGENTS.md` (Section 3) and read by agents before work; the rule must be additive and must not change existing behavior. It complements the existing `.agents/TEMP.md` "Delete evo files" directive (which covers deleting the evo being implemented) by covering the broader case of user-initiated evo changes.
- **System Dependencies:** None
- **Sandbox Considerations:** None (file edits only)

### Current Behavior

- No governance rule addresses how agents should react to user modifications/deletions of evo files during a session.
- In practice (during `EVO-001`), two evo files (`evo/gitignore-file-counting.md`, `evo/slug-definition-in-draft.md`) were deleted by the operator while the agent was working; the agent correctly excluded them from its commit and flagged them, but had no rule to rely on.

### Desired Behavior

- If the operator modifies or deletes evo files while the agent is developing something else, the agent does not worry and does not restore them: these are the operator's intentional interventions ("blocks"), to be considered as if the operator already knew the evo files needed modification.
- The agent excludes user-modified evo files from its main commit and commits them separately with the message "Evo files notes".
- Exception: if the operator modifies the evo file currently being used for implementation, the agent notices the change, re-reads the evo, and adapts the implementation accordingly.

## Proposed Solution

Add one rule to `GUARDRAILS.md` (placement confirmed by the operator: `GUARDRAILS.md`, not `.agents/rules/human-communication.md`, which covers communication style only) stating:

1. User modifications or deletions of evo files during agent work are intentional operator interventions. The agent must not restore, revert, or treat them as errors to fix.
2. The agent must not include user-modified evo files in its main commit; it commits them separately with the message "Evo files notes".
3. If the evo file currently being implemented is modified by the operator, the agent re-reads it and adapts before proceeding.

## Acceptance Criteria

- [x] A governance rule in `GUARDRAILS.md` states that user modifications/deletions of evo files during agent work are intentional operator interventions and must not be restored, reverted, or treated as errors by the agent.
- [x] The rule states that user-modified evo files are excluded from the agent's main commit and committed separately with the message "Evo files notes".
- [x] The rule states the exception: if the evo currently being implemented is modified, the agent re-reads and adapts.
- [x] The rule is placed in `GUARDRAILS.md`, where agents read it before work (per `AGENTS.md` Section 3).
- [x] The verification harness passes (`just check` exits 0); note that `lint`/`test` are template stubs in this repository (verification gap, reported not counted as coverage).

## Out of Scope

- Restoring or reverting user-modified/deleted evo files (explicitly rejected by the operator).
- Placing the rule in `.agents/rules/human-communication.md` (placement decided: `GUARDRAILS.md`).
- Modifying the `.agents/TEMP.md` "Delete evo files" directive (complementary, unchanged).
- The second evo `evo/rescan-codebase-twice-in-development-mode.md` (separate spec `EVO-003`, must not be conflated).

## Implementation Notes

- The rule was clarified by the operator: "non preoccuparti" means trusting the operator's evo modifications as intentional, and committing user-modified evo files separately with "Evo files notes".
- The operator already practices the "Evo files notes" commit pattern (see git history, commit `8c3359f`).
- Per the active `.agents/TEMP.md` Development Mode directive, the original evo file `evo/user-evo-file-changes-are-intentional.md` is deleted as part of implementing this evolution.
- This is a meta-change to governance files, executed as a draft under Development Mode (transient `stack.just` created from `stack.just.dist`, never committed, cleaned up afterwards).

## Impact

- **Files affected:** `GUARDRAILS.md` (plus deletion of `evo/user-evo-file-changes-are-intentional.md` per the TEMP.md directive).
- **Dependencies:** None.
- **Backward compatibility:** Yes — additive rule; no existing behavior changes.

## Priority

Medium — Prevents agents from second-guessing intentional operator interventions on evo files, reducing noise and potential conflicts. Clarifies a real scenario observed during `EVO-001`.
