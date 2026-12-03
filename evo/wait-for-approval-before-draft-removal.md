# Wait for User Approval Before Removing Draft Specification

## Problem
After promoting `specs/draft.md` to `specs/active.md`, the agent currently removes the draft file immediately. This doesn't give the user a chance to review and approve the final specification before the draft is lost.

## Suggestion
Update Section 2.2 of `AGENTS.md` (Refinement & promotion) to include an explicit approval step:

1. Write `specs/active.md` from the refined draft
2. **Ask the user: "Do you approve this specification?"**
3. Only after explicit user approval, remove `specs/draft.md`
4. If the user requests changes, update `specs/active.md` accordingly (keeping `specs/draft.md` until final approval)

## Benefits
- User retains the original draft until they confirm the promoted spec is correct
- Prevents accidental loss of draft content
- Aligns with the collaborative nature of the specification lifecycle

## Implementation Considerations
- Update the example in `AGENTS.md` to show the approval flow
- Ensure the agent doesn't proceed to execution until approval is given
- The draft can serve as backup if the user wants to restart refinement