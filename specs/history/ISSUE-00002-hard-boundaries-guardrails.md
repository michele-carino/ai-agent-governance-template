# ISSUE-00002: Extract Hard Boundaries to GUARDRAILS.md

- **Task ID:** `ISSUE-00002`
- **Slug:** `hard-boundaries-guardrails`
- **Status:** `archived`

## Goal

Extract the “Hard Boundaries” section (§ 4) from `AGENTS.md` into a separate `GUARDRAILS.md` file, updating references with minimal changes that preserve functionality without bloating `AGENTS.md` readability. Maintain backward compatibility for existing references to § 4.

## Context & Constraints

- **Affected Modules:** `AGENTS.md`, `GUARDRAILS.md`
- **Architectural Constraints:** None defined (`ARCHITECTURE.md` empty)
- **System Dependencies:** None (only markdown files)
- **Sandbox Considerations:** None

## Acceptance Criteria

- [x] Create `GUARDRAILS.md` containing exactly the text of § 4 from `AGENTS.md` (lines 68‑80)
- [x] Remove § 4 from `AGENTS.md` and replace it with a concise reference to `GUARDRAILS.md` (e.g., “See `GUARDRAILS.md` for non‑negotiable rules.”)
- [x] Ensure all existing references to “§ 4” in the repository (e.g., `HUMANS.md` line 57) continue to work (i.e., the precise section reference can be kept via a link or note)
- [x] Place `GUARDRAILS.md` in the project root (next to `AGENTS.md`)
- [x] Validate with `just lint` and `just check` (no linting/formatting errors)
- [x] **Do NOT** modify `HUMANS.md` (human‑operator communication stays in `AGENTS.md`’s main cycle)

## Out of Scope

- Changing the content of the rules themselves (only relocation)
- Adding new rules not present in § 4
- Refactoring other sections of `AGENTS.md`
- Touching `HUMANS.md` (no reference from `GUARDRAILS.md` to `HUMANS.md`)
