# TEMP.md.dist Template Improvement

## Problem Statement
The current `TEMP.md` file contains development mode directives but is not structured as a reusable template. There is no `TEMP.md.dist` template file that provides a well-structured, clearly written starting point for temporary overrides with placeholders for other temporary directives.

## Current Behavior
- `TEMP.md` exists with development mode directives but is not formatted as a template.
- There is no `TEMP.md.dist` template file in the repository.
- Users who want to create temporary overrides must either copy `TEMP.md` manually or write their own from scratch.
- The current `TEMP.md` content could be improved for clarity and organization.

## Desired Behavior
- Create a `TEMP.md.dist` template file that contains the development mode directives reformatted for clarity and good writing.
- The template should include placeholders for other temporary directives beyond development mode.
- The template should serve as a starting point for users who need temporary overrides, making it easy to understand and customize.

## Proposed Solution
Create a `TEMP.md.dist` file with the following structure:

1. **Header**: Clear explanation of the file's purpose and precedence rules.
2. **Development Mode Section**: The existing development mode directives reformatted for clarity.
3. **Template Section**: Placeholder section showing how to add other temporary directives with examples.
4. **Important Notes**: Guidance on usage, removal, and relationship to permanent changes.

The template should:
- Use proper Markdown formatting with clear headings
- Explain that `TEMP.md` enables "development mode" for meta‑changes to AI‑governance files
- Include the development mode directives in a well-structured bullet list
- Provide example placeholders for other temporary directives
- Emphasize that this is for short-term, session-local overrides only

## Alternatives Considered
- **Leave as-is**: Users continue using the current `TEMP.md` file directly, but miss the opportunity for better documentation and template structure.
- **Update `TEMP.md` only**: Improve the existing file without creating a `.dist` template, but then there's no reusable starting point for new projects or situations.
- **Create separate documentation**: Add explanation to README.md only, but that doesn't provide a ready-to-use template.

## Acceptance Criteria
- [ ] `TEMP.md.dist` template file created in project root.
- [ ] Template includes clear explanation of temporary override mechanism.
- [ ] Development mode directives are reformatted for clarity and good writing.
- [ ] Template includes placeholders for other temporary directives.
- [ ] Template emphasizes short-term, session-local usage.

## Implementation Notes
- The template should be created in the project root alongside other `.dist` files.
- Should reference the fact that it enables "development mode" for meta‑changes to AI‑governance files (`AGENTS.md`, `GUARDRAILS.md`, `HUMANS.md`).
- Should maintain backward compatibility with existing `TEMP.md` usage.
- No changes to `AGENTS.md` Section 0 are needed as it already references `TEMP.md`.

## Impact
- **Files affected:** New file `TEMP.md.dist`
- **Dependencies:** None
- **Backward compatibility:** Yes – adds a template without affecting existing functionality.

## Priority
Medium – improves documentation and provides a reusable template for temporary overrides.