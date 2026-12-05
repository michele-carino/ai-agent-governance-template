# Development Mode TEMP.md Explanation in README

## Problem Statement
The `TEMP.md` override mechanism is a powerful feature for temporary modifications to the agent operational contract, but its purpose and usage are not clearly documented in the main project documentation. Users may not understand that `TEMP.md` enables a "development mode" specifically designed for meta‑changes to AI‑governance files (`AGENTS.md`, `GUARDRAILS.md`, `HUMANS.md`).

## Current Behavior
- `TEMP.md` is mentioned only in `AGENTS.md` Section 0 as a temporary override file.
- The README.md file does not explain what `TEMP.md` is or how it can be used for development mode.
- Users may not realize that `TEMP.md` can simplify the process of drafting and testing changes to the AI‑governance files themselves.

## Desired Behavior
- The README.md should include a clear explanation of `TEMP.md` as a temporary override file that enables development mode for meta‑changes.
- Users should understand that `TEMP.md` takes precedence over all other instructions when present.
- The documentation should mention that a template `TEMP.md.dist` is provided with a ready‑to‑use development mode configuration.

## Proposed Solution
Add a concise description of `TEMP.md` to the "Core Structure" section of README.md, positioned after the `evo/` directory explanation. The description should:
1. State that `TEMP.md` is a temporary override file that enables development mode for meta‑changes to AI‑governance files.
2. Clarify that when present, its rules take precedence over all other instructions.
3. Mention that a template `TEMP.md.dist` is provided with a ready‑to‑use development mode configuration and placeholders for other temporary directives.

## Alternatives Considered
- **Adding a separate documentation file:** Could create a separate `TEMP.md` documentation file, but that would increase fragmentation.
- **Expanding `AGENTS.md` explanation:** Could elaborate Section 0 of `AGENTS.md`, but that file is already lengthy and focused on the operational contract.
- **Leaving as-is:** Users would need to infer the purpose from `AGENTS.md` alone, which is less discoverable.

## Acceptance Criteria
- [ ] README.md includes a clear explanation of `TEMP.md` in the "Core Structure" section.
- [ ] The explanation mentions development mode for meta‑changes to AI‑governance files.
- [ ] The explanation notes that `TEMP.md` takes precedence over all other instructions.
- [ ] The explanation references the `TEMP.md.dist` template.

## Implementation Notes
- The change is a simple documentation update in README.md.
- Should be placed logically after the `evo/` directory explanation and before the "Authoring ARCHITECTURE.md" section.
- No technical dependencies or backward compatibility concerns.

## Impact
- **Files affected:** `README.md`
- **Dependencies:** None
- **Backward compatibility:** Yes – documentation change only.

## Priority
Medium – improves discoverability and understanding of an important feature.