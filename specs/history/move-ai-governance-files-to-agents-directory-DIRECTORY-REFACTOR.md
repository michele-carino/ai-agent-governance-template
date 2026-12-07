# move-ai-governance-files-to-agents-directory: Move AI Governance Files to .agents Directory

- **Task ID:** `move-ai-governance-files-to-agents-directory`
- **Slug:** `DIRECTORY-REFACTOR`
- **Status:** `archived`

## Goal

Move AI governance support files (`HARNESS.md`, `HUMANS.md`, `ARCHITECTURE.md.dist`, `STACK.md.dist`, `TEMP.md`, `TEMP.md.dist`) from the project root to a dedicated `.agents/` directory, update all references (including mermaid diagrams), and keep primary contracts (`AGENTS.md`, `GUARDRAILS.md`) in the root for visibility and harness compatibility. This reduces root clutter while maintaining a clear separation between core project files and AI-specific configuration.

## Context & Constraints

- **Affected Modules:** `AGENTS.md`, `README.md`, `specs/TEMPLATE.md`, `.gitignore`, `evo/*.md`, `.githooks/` (if references exist), and the moved files: `HARNESS.md`, `HUMANS.md`, `ARCHITECTURE.md.dist`, `STACK.md.dist`, `TEMP.md`, `TEMP.md.dist`
- **Architectural Constraints:** `AGENTS.md` and `GUARDRAILS.md` must remain in project root as they are referenced by the verification harness and represent primary contracts. All other AI governance files can be relocated.
- **System Dependencies:** None (pure file reorganization)
- **Sandbox Considerations:** No sandbox-specific constraints; file moves and edits are within project scope.

## Acceptance Criteria

- [x] `.agents/` directory created in project root
- [x] Selected AI governance files moved to `.agents/` directory: `HARNESS.md`, `HUMANS.md`, `ARCHITECTURE.md.dist`, `STACK.md.dist`, `TEMP.md` (if exists), `TEMP.md.dist`
- [x] `GUARDRAILS.md` remains in project root
- [x] `.gitignore` updated to reference `.agents/TEMP.md` instead of `TEMP.md`
- [x] All references in `AGENTS.md` updated to use `.agents/` prefix where applicable
- [x] All references in `README.md` updated to use `.agents/` prefix where applicable (including mermaid diagrams)
- [x] All references in `specs/TEMPLATE.md` updated to use `.agents/` prefix where applicable
- [x] All references in other documentation/files (including `evo/*.md`, `TEMP.md.dist`, `HARNESS.md`, `stack.just.dist`, `compose.stack.yml.dist`) updated to use `.agents/` prefix where applicable
- [x] `just lint` passes without errors
- [x] `just check` passes without errors

## Out of Scope

- Modifications to file content beyond path updates
- Moving `AGENTS.md` or `GUARDRAILS.md` from project root
- Changes to source code files (none exist in this template project)
- Updating references in auto-generated files (lockfiles, node_modules, etc.)
- Modifying archived specification files in `specs/history/` (historical records remain unchanged)
