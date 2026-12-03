# Slug Definition in Draft Specification

## Problem
Currently, the `slug` field is missing from `specs/draft.md` and must be added during refinement. This creates friction in the specification lifecycle.

## Suggestion
Two possible improvements:

1. **User-defined slug in draft:** Allow users to include a `slug` field in the YAML frontmatter of `specs/draft.md` (e.g., `---\ntask_id: GOL-002\nslug: game-of-life-core-logic\n---`).

2. **Agent-derived slug:** Implement a rule for agents to derive a slug from the draft content (e.g., kebab-case of the first few words, or based on the task_id).

## Benefits
- Reduced refinement friction
- More consistent slug generation
- User control over naming when desired

## Implementation Considerations
- Backward compatibility with existing drafts
- Validation rules for slug format (kebab-case, no special characters)
- Fallback to current behavior (agent prompts during refinement)