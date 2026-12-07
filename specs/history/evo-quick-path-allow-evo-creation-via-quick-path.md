# evo-quick-path: Allow Creating Evolution Files (`evo/*.md`) via Quick Path

- **Task ID:** `evo-quick-path`
- **Slug:** `allow-evo-creation-via-quick-path`
- **Status:** `archived`

## Goal
Explicitly admit creating a single new evolution file (`evo/<kebab-case-description>.md`, conforming to `evo/TEMPLATE.md`) under the **Quick Path for Trivial Requests** in `AGENTS.md` §2, so operators and agents can record evolution proposals in the neutral `specs/` state without friction while preserving Quick Path safeguards and `evo/TEMPLATE.md` standardization.

## Context & Constraints
- **Affected Modules:** `AGENTS.md` (§2 Quick Path for Trivial Requests), `GUARDRAILS.md` (alignment check), `.github/README.md` (alignment check), and `evo/allow-evo-creation-via-quick-path.md` (deleted upon implementation per `.agents/TEMP.md` Development Mode).
- **Architectural Constraints:** Governance meta-change executed under `.agents/TEMP.md` Development Mode (copy root `.dist` files if needed for `just check`, exclude from file count, never commit them, clean them up afterwards, rescan codebase twice for stale references). Only creating a single new `evo/*.md` file is admitted via Quick Path; modifying or deleting existing `evo/**` files, as well as all other governance/harness/`specs/**` paths, remains excluded. Standard Quick Path explicit confirmation procedure remains intact.
- **System Dependencies:** Existing verification harness (`just check` / `just lint` / `just test` / `just spec-lint`).
- **Sandbox Considerations:** `spec-lint` uses Docker Compose if available; report immediately if Docker is unavailable in the sandbox.

## Acceptance Criteria
- [x] `AGENTS.md` §2 (**Quick Path for Trivial Requests**) explicitly admits creating a single new `evo/<kebab-case-description>.md` file (conforming to `evo/TEMPLATE.md`) as a Quick Path case, exempting it from the "no files created", "≤ 20 changed lines", and `evo/**` path exclusions.
- [x] Modifying or deleting existing `evo/**` files, as well as all other excluded paths (`AGENTS.md`, `GUARDRAILS.md`, `.agents/**`, `specs/**`, `justfile`, `stack.just*`, `.githooks/**`, linter/formatter configurations, CI workflows), remains excluded from the Quick Path.
- [x] The Quick Path explicit confirmation procedure and `GUARDRAILS.md` `evo/TEMPLATE.md` standardization requirement remain intact.
- [x] `GUARDRAILS.md` and `.github/README.md` are checked and updated if needed so they align with `AGENTS.md` §2 without contradictory wording.
- [x] `evo/allow-evo-creation-via-quick-path.md` is deleted per `.agents/TEMP.md` Development Mode, and the codebase is rescanned twice for stale references.
- [x] `just check` passes.

## Out of Scope
- Implementing `evo/clarify-readme-title-and-positioning.md` (separate specification to be handled next).
- Modifying `specs/TEMPLATE.md` or changing the full spec-driven lifecycle rules 1–3.
