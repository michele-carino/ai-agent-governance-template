# Auto-Remove Draft After Promotion (Safe Operation)

## Problem
After promoting `specs/draft.md` to `specs/active.md`, the agent currently asks for user confirmation before removing the draft file. This creates unnecessary friction in the specification lifecycle.

## Suggestion
Make draft removal an automatic, safe operation after successful promotion:

1. When promoting a draft to `specs/active.md`, remove `specs/draft.md` immediately
2. No user confirmation needed for this file deletion (it's a safe operation)
3. The draft content is preserved in `specs/active.md`, so no data is lost
4. If promotion fails or is incomplete, keep the draft for continued refinement

## Rationale
- Draft removal is a mechanical step, not a decision point
- The draft content is fully captured in the active specification
- Keeping both files creates confusion and conflict states
- Users can always recreate a draft if needed
- Reduces conversation friction and speeds up workflow

## Implementation Considerations
- Update Section 2.2 of `AGENTS.md` to remove the approval step for draft deletion
- Ensure promotion is atomic: write `specs/active.md` then immediately delete `specs/draft.md`
- Maintain the requirement for user approval of the *specification content* (optional)
- The draft serves as temporary working document; once promoted, it's no longer needed