# Move AI Governance Files to .agents Directory

## Problem Statement
The project root directory is becoming cluttered with AI governance files (`ARCHITECTURE.md`, `HARNESS.md`, `HUMANS.md`, `STACK.md`, `TEMP.md`, `GUARDRAILS.md`, and their `.dist` templates). This reduces readability and makes it harder to distinguish between core project files and AI-specific configuration/documentation.

## Current Behavior
- AI governance files reside directly in the project root:
  - `ARCHITECTURE.md.dist` (template)
  - `HARNESS.md`
  - `HUMANS.md`
  - `STACK.md.dist` (template)
  - `TEMP.md`
  - `TEMP.md.dist` (template)
  - `GUARDRAILS.md`
- Multiple `.dist` template files clutter the root alongside their active counterparts
- References to these files in `AGENTS.md`, `README.md`, and other documentation use direct paths like `HARNESS.md`, `STACK.md`, etc.
- The root directory contains 10+ markdown files, making it difficult to quickly identify core project structure

## Desired Behavior
- All AI governance files and their templates reside in a dedicated `.agents/` directory
- The project root contains only essential files: `AGENTS.md`, `justfile`, `README.md`, `LICENSE`, `.gitignore`, and project-specific configuration
- All references to AI governance files are updated to use `.agents/` prefix (e.g., `.agents/HARNESS.md`)
- The `.agents/` directory becomes the single source of truth for AI operational contract, verification harness, human interaction guidelines, stack documentation, and temporary overrides

## Proposed Solution
1. Create `.agents/` directory in project root
2. Move all AI governance files to `.agents/`:
   - `ARCHITECTURE.md.dist` → `.agents/ARCHITECTURE.md.dist`
   - `HARNESS.md` → `.agents/HARNESS.md`
   - `HUMANS.md` → `.agents/HUMANS.md`
   - `STACK.md.dist` → `.agents/STACK.md.dist`
   - `TEMP.md` → `.agents/TEMP.md`
   - `TEMP.md.dist` → `.agents/TEMP.md.dist`
   - `GUARDRAILS.md` (stays in root)
3. Update all references in repository files:
   - `AGENTS.md` (multiple references to `HARNESS.md`, `STACK.md`, `ARCHITECTURE.md`, `HUMANS.md`, `TEMP.md`, `GUARDRAILS.md`)
   - `README.md` (references in Core Structure, Quick Start, Documentation & Implementation Relationships)
   - `specs/TEMPLATE.md` (references to `ARCHITECTURE.md`)
   - Any other files referencing these paths
4. Update path references to use `.agents/` prefix (e.g., `HARNESS.md` → `.agents/HARNESS.md`)
5. Ensure backward compatibility by updating all references atomically

## Alternatives Considered
1. **Keep files in root but rename with `.ai-` prefix:** Would still clutter root and require reference updates, but less organized than a dedicated directory.
2. **Move only `.dist` templates to `.agents/`:** Would reduce clutter but create inconsistency (some templates in `.agents/`, some active files in root).
3. **Create `docs/ai/` directory:** More descriptive but longer paths; `.agents/` is concise and clearly indicates AI-specific content.

## Acceptance Criteria
- [ ] `.agents/` directory created in project root
- [ ] All AI governance files moved to `.agents/` directory
- [ ] All `.dist` template files moved to `.agents/` directory
- [ ] All references in `AGENTS.md` updated to use `.agents/` prefix
- [ ] All references in `README.md` updated to use `.agents/` prefix
- [ ] All references in `specs/TEMPLATE.md` updated to use `.agents/` prefix
- [ ] All references in other documentation/files updated to use `.agents/` prefix
- [ ] `just lint` passes without errors
- [ ] `just check` passes without errors

## Implementation Notes
- Must be done atomically to avoid broken references during the move
- Need to update both direct file references (`HARNESS.md`) and documentation references
- Consider whether `AGENTS.md` should also move to `.agents/` (it's the primary contract but referenced by the verification harness; could stay in root for visibility)
- The `.agents/` directory should be added to `.gitignore`? No, it's versioned documentation.
- Ensure any absolute paths in documentation are updated

## Impact
- **Files affected:** `AGENTS.md`, `README.md`, `specs/TEMPLATE.md`, `evo/*.md` (if they contain references), all AI governance files being moved
- **Dependencies:** None (pure file reorganization)
- **Backward compatibility:** Yes, after all references are updated, functionality remains identical

## Priority
**Medium** - Improves project organization and maintainability but doesn't affect core functionality. Should be done before the repository grows further to minimize future reference updates.