# Treat User Modifications and Deletions of Evo Files as Intentional

## Problem Statement
During agent work, the human operator may modify or delete evo files — including the evo file currently being implemented, or unrelated ones. Without explicit guidance, an agent may treat these as unexpected changes to investigate, restore, or accidentally include in commits, creating noise, conflicts, and potential loss of the operator's intent.

## Current Behavior
- No governance rule addresses how agents should react to user modifications/deletions of evo files during a session.
- In practice (during `EVO-001`), two evo files (`evo/gitignore-file-counting.md`, `evo/slug-definition-in-draft.md`) were deleted by the operator while the agent was working; the agent correctly excluded them from its commit and flagged them, but had no rule to rely on.

## Desired Behavior
- If the operator modifies or deletes evo files while the agent is developing something else, the agent does not worry and does not restore them: these are the operator's intentional interventions ("blocks"), to be considered as if the operator already knew the evo files needed modification.
- The agent excludes user-modified evo files from its main commit and commits them separately with the message "Evo files notes".
- Exception: if the operator modifies the evo file currently being used for implementation, the agent notices the change, re-reads the evo, and adapts the implementation accordingly.

## Proposed Solution
Add a rule (in `GUARDRAILS.md` or `.agents/rules/human-communication.md`) stating:
1. User modifications or deletions of evo files during agent work are intentional operator interventions. The agent must not restore, revert, or treat them as errors to fix.
2. The agent must not include user-modified evo files in its main commit; it commits them separately with the message "Evo files notes".
3. If the evo file currently being implemented is modified by the operator, the agent re-reads it and adapts before proceeding.

## Alternatives Considered
1. **Always restore deleted evo files** — Rejected. It would override the operator's intentional deletions and create conflicts.
2. **Ignore all evo changes, including the one being implemented** — Rejected. If the operator edits the evo being implemented, the agent must adapt; ignoring it would implement stale requirements.
3. **Ask the operator every time an evo file changes** — Rejected as excessive friction; the rule is to trust the operator's intervention by default.

## Acceptance Criteria
- [ ] A governance rule states that user modifications/deletions of evo files during agent work are intentional and must not be restored, reverted, or treated as errors by the agent.
- [ ] The rule states that user-modified evo files are excluded from the agent's main commit and committed separately with "Evo files notes".
- [ ] The rule states the exception: if the evo currently being implemented is modified, the agent re-reads and adapts.
- [ ] The rule is placed where agents read it before work (e.g., `GUARDRAILS.md` or `.agents/rules/`).

## Implementation Notes
- The rule was clarified by the operator: "non preoccuparti" means trusting the operator's evo modifications as intentional, and committing user-modified evo files separately with "Evo files notes".
- This rule complements the existing `TEMP.md` "Delete evo files" directive (which covers deleting the evo being implemented) by covering the broader case of user-initiated evo changes.

## Impact
- **Files affected:** `GUARDRAILS.md` or `.agents/rules/human-communication.md` (location TBD).
- **Dependencies:** None.
- **Backward compatibility:** Yes — additive rule; no existing behavior changes.

## Priority
Medium — Prevents agents from second-guessing intentional operator interventions on evo files, reducing noise and potential conflicts. Clarifies a real scenario observed during `EVO-001`.