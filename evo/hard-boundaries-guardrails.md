# Hard Boundaries in GUARDRAILS.md

## Problem
The `AGENTS.md` file contains both operational contract (spec lifecycle, execution workflow) and hard boundaries (non‑negotiable rules). Mixing them in one file may reduce clarity and make it harder to locate specific rules.

## Suggestion
Extract the **Hard Boundaries** section (§ 4) from `AGENTS.md` into a separate `GUARDRAILS.md` file.

## Benefits
- Clear separation between operational workflow and immutable rules
- Easier to reference and maintain hard boundaries
- Possible reuse across different agent contracts
- Could be referenced by `HUMANS.md` as well

## Implementation Considerations
- Update `AGENTS.md` to reference `GUARDRAILS.md` for hard boundaries
- Ensure backward compatibility (existing references to `AGENTS.md` § 4)
- Consider whether `GUARDRAILS.md` should also contain human‑operator communication rules (`HUMANS.md`) or remain distinct