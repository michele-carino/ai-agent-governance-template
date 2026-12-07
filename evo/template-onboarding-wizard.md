# Add a Template Onboarding Wizard (Iterative-Questions Skill)

## Problem Statement
Starting a new project from this clean template is non-trivial. After cloning, the operator must figure out which `.dist` files to copy, how to configure the tech stack, how to activate the verification harness, and how to create the first specification. There is no guided, interactive onboarding. A wizard that first reads a brief of the project the operator intends to start, then asks iterative questions and offers to perform the steps, would reduce cognitive load and errors.

## Current Behavior
- After cloning the template, the operator must manually:
  - Copy `.dist` files to their working counterparts (`stack.just`, `compose.stack.yml`, `.env`, `.agents/rules/*.md`).
  - Customize them for the chosen stack.
  - Run `just setup` to verify dependencies.
  - Create the first specification (`specs/draft.md`) and go through the spec lifecycle.
- `.github/README.md` provides a static "Quick Start" checklist, but it is not interactive and not tailored to the operator's project.
- There is no mechanism to read a project brief and suggest tailored next steps.

## Desired Behavior
- A wizard that:
  - Reads (or asks for) a brief of the project the operator wants to start, based on this template (the current repo on `main`, freshly cloned).
  - Asks iterative questions — one at a time or in small batches, per the Iterative Questions Rule in `.agents/rules/human-communication.md` — to gather the missing information (stack, services, environment, etc.).
  - Suggests what to do next and offers to do it for the operator (copy and customize `.dist` files, run setup, draft the first spec).
  - Guides the operator from a clean template to a working project setup.
- The operator explicitly asked to evaluate whether a skill is the best mechanism; if it is not, the agent must stop and report what should be implemented instead.

## Proposed Solution
1. **Evaluate the mechanism first (required).** Determine whether a skill is the best fit:
   - Skills are the established mechanism for specialized, multi-step agent capabilities in this repo (`refine-spec`, `execute-spec`, `verify-change`).
   - An onboarding wizard is an interactive, multi-step, decision-driven capability — a strong fit for a skill.
   - If a skill is confirmed as the best mechanism, proceed; otherwise stop and report the recommended alternative.
2. **Create the wizard skill** (e.g., `.agents/skills/template-onboarding/SKILL.md`) that:
   - Triggers when the operator wants to start a new project from the template.
   - Reads or requests a project brief first, before asking anything.
   - Asks iterative questions to determine the tech stack, Docker vs. native execution, required services, and environment variables.
   - Offers to copy and customize the `.dist` files, run `just setup`, and create the first `specs/draft.md`.
   - Respects the Iterative Questions Rule and the human-communication rules (language following, technical content in English).
3. **Integrate with the existing lifecycle.** The first specification must still go through the normal spec lifecycle (draft → refine → active → execute); the wizard should hand off cleanly to `refine-spec`.

## Alternatives Considered
1. **Static README / Quick Start checklist** — Already exists (`.github/README.md`), but it is not interactive and not tailored to the operator's project.
2. **A rule inside `AGENTS.md`** — Less suitable for an interactive, multi-step wizard with branching decisions.
3. **A standalone script** — Cannot adapt to the operator's answers, read a brief intelligently, or offer to perform steps contextually.
4. **No wizard** — Rejected. Onboarding from the template is non-trivial and error-prone without guidance.

## Acceptance Criteria
- [ ] The mechanism choice (skill vs. alternative) is evaluated and documented with rationale; if a skill is not the best mechanism, the agent stops and reports what to implement.
- [ ] A skill (or the chosen mechanism) exists that guides onboarding from a clean template.
- [ ] It reads or asks for a project brief before asking operational questions.
- [ ] It asks iterative questions (one at a time or small batches), not a single long list.
- [ ] It suggests next steps and offers to perform them for the operator.
- [ ] It respects the Iterative Questions Rule and the human-communication rules.
- [ ] It hands off cleanly to the existing spec lifecycle for the first specification.

## Implementation Notes
- The operator explicitly required evaluating whether a skill is the best mechanism; this evaluation is a mandatory first step, and the agent must stop and report if a skill is not appropriate.
- The wizard should integrate with the `.dist` copy workflow and the TEMP.md Development Mode (transient working files are created from `.dist` and cleaned up).
- The project brief may be provided by the operator in conversation or read from a file; the wizard should handle both.
- Keep the wizard's suggestions consistent with `.agents/rules/stack.md.dist` and `.github/README.md` so guidance does not drift.
- This is a meta-change adding a new capability; execute it as a draft per the TEMP.md Development Mode and clean up afterwards.

## Impact
- **Files affected:** a new skill file under `.agents/skills/` (e.g., `template-onboarding/SKILL.md`), and possibly `.github/README.md` to reference the wizard.
- **Dependencies:** None.
- **Backward compatibility:** Yes — purely additive; existing workflows are unaffected.

## Priority
Medium — Improves the onboarding experience and reduces setup errors, but the template remains usable without the wizard. Valuable for usability rather than correctness.