# DEVELOPMENT-MODE-001: TEMP.md Documentation and Template Improvement

- **Task ID:** `DEVELOPMENT-MODE-001`
- **Slug:** `temp-documentation-and-template`
- **Status:** `archived`

## Goal

Add clear documentation about `TEMP.md` to README.md explaining it as a temporary override file that enables "development mode" for meta‑changes to AI‑governance files (`AGENTS.md`, `GUARDRAILS.md`, `HUMANS.md`), and create a well-structured `TEMP.md.dist` template with reformatted development mode directives and placeholders for other temporary directives. This improves discoverability and provides a reusable starting point for temporary overrides.

## Context & Constraints

- **Affected Modules:** `README.md`, new file `TEMP.md.dist`
- **Architectural Constraints:** None (documentation and template changes only)
- **System Dependencies:** None
- **Sandbox Considerations:** None (file operations only)

## Acceptance Criteria

- [x] README.md contains a paragraph explaining `TEMP.md` in the "Core Structure" section
- [x] The explanation explicitly mentions "development mode" for meta‑changes to AI‑governance files (`AGENTS.md`, `GUARDRAILS.md`, `HUMANS.md`)
- [x] The explanation states that `TEMP.md` takes precedence over all other instructions when present
- [x] The explanation references the `TEMP.md.dist` template
- [x] `TEMP.md.dist` template file created in project root
- [x] Template includes clear explanation of temporary override mechanism
- [x] Development mode directives are reformatted for clarity and good writing
- [x] Template includes placeholders for other temporary directives
- [x] Template emphasizes short-term, session-local usage

## Out of Scope

- Modifications to `AGENTS.md` Section 0 (already mentions `TEMP.md`)
- Changes to actual `TEMP.md` behavior (documentation/template only)
- Creation of other `.dist` files beyond `TEMP.md.dist`
- Modifications to existing `TEMP.md` file content (template is separate)
