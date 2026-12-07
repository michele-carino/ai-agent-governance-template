# ISSUE-00003: Standardize Evolution File Format

- **Task ID:** `ISSUE-00003`
- **Slug:** `standardize-evo-format`
- **Status:** `archived`

## Goal

Enforce use of the existing standardized template (`evo/TEMPLATE.md`) for all new evolution files, ensuring consistency, completeness, and ease of scanning/prioritizing evolution suggestions. This will improve usability for both agents and users when creating and evaluating evolution proposals.

## Context & Constraints

- **Affected Modules:** `evo/`, `GUARDRAILS.md`
- **Architectural Constraints:** Evolution files are Markdown documents used to track suggested improvements; they should remain self-contained within the repository.
- **System Dependencies:** None beyond the existing Markdown tooling (markdownlint).
- **Sandbox Considerations:** No special constraints; this is a documentation/template change.

## Acceptance Criteria

- [x] `evo/TEMPLATE.md` verified to include standardized format (sections: Problem Statement, Current Behavior, Desired Behavior, Proposed Solution, Alternatives Considered, Acceptance Criteria, Implementation Notes, Impact, Priority)
- [x] `GUARDRAILS.md` updated with mandatory rule requiring agents to use template when creating new evolution files
- [x] Agents use template when creating new evolution files

## Out of Scope

- Creating multiple templates for different evolution types (bug/feature/enhancement)
- Moving evolution tracking to an external issue tracker
- Changing the evolution file location or naming convention
