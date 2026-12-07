# QUESTIONS-WIZARD-01: Add Iterative Questions Rule to HUMANS.md

- **Task ID:** `QUESTIONS-WIZARD-01`
- **Slug:** `iterative-questions-wizard`
- **Status:** `archived`

## Goal

Add a clear rule to HUMANS.md requiring agents to submit questions iteratively (one at a time or in small batches) when they have multiple questions for a human operator, to avoid overwhelming the operator with long vertical lists of text.

## Context & Constraints

- **Affected Modules:** `HUMANS.md`
- **Architectural Constraints:** Must integrate with existing "Language‑Following Rule" section or create a new dedicated section. The rule should be concise and actionable.
- **System Dependencies:** None (markdown file only).
- **Sandbox Considerations:** No sandbox constraints.

## Acceptance Criteria

- [x] HUMANS.md includes an explicit rule requiring agents to submit questions iteratively.
- [x] The rule is integrated into the existing "Language‑Following Rule" section or a new dedicated section.

## Out of Scope

- Modifying other parts of HUMANS.md unrelated to iterative questioning.
- Changing the agent contract (AGENTS.md) or other repository files.
