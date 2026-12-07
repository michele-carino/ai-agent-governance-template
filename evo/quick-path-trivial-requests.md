# Add a Quick Path to Bypass Spec-Driven Development for Trivial Requests

## Problem Statement
The Specification Lifecycle Gate (AGENTS.md §2) routes every implementation request through the full spec-driven flow: populate `specs/draft.md`, refine it into `specs/active.md` via the `refine-spec` skill, then implement via the `execute-spec` skill. For trivial/banal requests (a typo, a one-line fix, a small config tweak), this ceremony is heavyweight and slows the operator down. A "quick path" — used only with explicit user confirmation and only when the request is genuinely trivial — would reduce friction while preserving the safety net for non-trivial work.

## Current Behavior
- Every implementation work item triggers the Specification Lifecycle Gate.
- If neither `specs/draft.md` nor `specs/active.md` exists, the agent stops immediately and instructs the operator to populate `specs/draft.md`.
- The `refine-spec` skill then refines the draft into `specs/active.md`, and the `execute-spec` skill implements it, with verification gates in between.
- There is no fast path: even a one-character correction requires the full draft → refine → active → execute sequence.

## Desired Behavior
- When the agent recognizes a request as trivial/banal, it may propose a "quick path" that bypasses the spec-driven flow.
- The quick path is used ONLY after explicit confirmation from the operator.
- The agent must be cautious: it must verify the request is truly trivial and not implementative/onerous ("implementativa e onerosa"). If there is any doubt, or if the request turns out to be non-trivial during execution, the agent must stop and fall back to the full spec flow.
- The quick path never bypasses hard boundaries (`GUARDRAILS.md`), the verification harness, or the human-communication rules.

## Proposed Solution
1. Add a new subsection to AGENTS.md §2 (Specification Lifecycle Gate) defining the "Quick Path" for trivial requests:
   - **Triviality criteria** (must be precise to avoid abuse), e.g.: single file, small line-count delta, no architectural or behavioral change, no new dependencies, no scope expansion, no change to governance/harness files.
   - **Explicit confirmation:** the agent must identify the request as trivial, state why it qualifies, and ask the operator for explicit confirmation before bypassing the flow.
   - **Caution / escalation:** if the request is implementative and onerous, or becomes non-trivial mid-execution, the agent must stop and escalate to the full spec flow.
2. Document that the quick path does NOT bypass `GUARDRAILS.md`, the verification harness (`just lint` / `just test` / `just check`), or the hard boundaries.
3. Decide whether the quick path is expressed purely as an AGENTS.md rule or also needs a supporting skill; prefer the simplest mechanism that enforces the confirmation and caution requirements.
4. Ensure the quick path is opt-in and clearly scoped so it cannot become a loophole for substantive changes.

## Alternatives Considered
1. **Keep the full spec flow for everything** — Rejected. It is too heavyweight for trivial changes and reduces operator efficiency.
2. **Auto-detect trivial requests and bypass without confirmation** — Rejected. The operator explicitly requires explicit confirmation and caution against misclassifying onerous requests.
3. **Introduce a separate lightweight "trivial" spec type** — Rejected as more complex than a simple, gated bypass; it would still require spec artifacts.
4. **Handle trivial requests ad-hoc without any documented rule** — Rejected. Without a documented path, agents would inconsistently bypass (or never bypass) the gate.

## Acceptance Criteria
- [ ] AGENTS.md §2 documents the quick path with clear, precise triviality criteria.
- [ ] The quick path requires explicit operator confirmation before bypassing the spec flow.
- [ ] The agent must escalate to the full spec flow if the request is implementative/onerous or becomes non-trivial.
- [ ] Hard boundaries (`GUARDRAILS.md`) and the verification harness are NOT bypassed by the quick path.
- [ ] Documentation clearly states when the quick path applies and when it must not be used.
- [ ] The mechanism chosen (AGENTS.md rule vs. skill) is documented with rationale.

## Implementation Notes
- This is a meta-change to `AGENTS.md` (governance). Per the TEMP.md Development Mode, execute it as a draft and clean up afterwards.
- The triviality criteria are the critical design point: they must be objective enough to prevent the quick path from being misused for substantive changes.
- The caution/escalation behavior is mandatory, not optional: the operator explicitly asked that the agent "be careful to notice if the request is implementative and onerous."
- Consider the interaction with the existing skills (`refine-spec`, `execute-spec`, `verify-change`) so the quick path does not conflict with them.
- Keep the change minimal and consistent with the existing gate wording.

## Impact
- **Files affected:** `AGENTS.md` (Specification Lifecycle Gate), and possibly a skill file if a supporting mechanism is chosen.
- **Dependencies:** None.
- **Backward compatibility:** Yes. The full spec flow remains the default; the quick path is an opt-in, confirmation-gated alternative.

## Priority
Medium — Improves operator efficiency for trivial tasks, but the full spec flow remains available and functional. It is a quality-of-life evolution rather than a correctness fix.