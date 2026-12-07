# TEMPLATE-ONBOARDING-01: Add a Template Onboarding Wizard (Iterative-Questions Skill)

- **Task ID:** `TEMPLATE-ONBOARDING-01`
- **Slug:** `template-onboarding-wizard`
- **Status:** `archived`

## Goal

Add an interactive onboarding wizard as a skill at `.agents/skills/template-onboarding/SKILL.md`. The wizard reads or requests a project brief, asks iterative questions about the tech stack and environment, offers to perform the `.dist` copy/customization and `just setup` steps, and hands off to the existing spec lifecycle for the first specification — reducing the cognitive load and errors involved in starting a new project from the template.

## Context & Constraints

- **Affected Modules:** `.agents/skills/template-onboarding/SKILL.md` (new skill), `.github/README.md` (short addition documenting activation and an example prompt)
- **Architectural Constraints:** The wizard is a skill — the established mechanism for specialized, multi-step agent capabilities in this repo (alongside `refine-spec`, `execute-spec`, `verify-change`); its `description` must state the trigger unambiguously. It must respect `.agents/rules/human-communication.md` (Iterative Questions Rule, language-following, technical content in English). Its guidance must stay consistent with `.agents/rules/stack.md.dist` and `.github/README.md` so it does not drift. It must integrate with the `.dist` copy workflow and the TEMP.md Development Mode. The first specification must still go through the normal lifecycle (draft → refine → active → execute), handing off cleanly to `refine-spec`.
- **System Dependencies:** None — pure Markdown skill; no new tooling or dependencies.
- **Sandbox Considerations:** None specific; the skill only orchestrates existing repository workflows.

## Acceptance Criteria

- [x] A skill exists at `.agents/skills/template-onboarding/SKILL.md` that guides onboarding from a clean template (mechanism committed upfront; no evaluation step).
- [x] The skill's `description` clearly states it triggers when the operator wants to start a new project from the template, so activation by the operator's prompt is unambiguous.
- [x] It reads or asks for a project brief before asking operational questions.
- [x] It asks iterative questions (one at a time or small batches), not a single long list.
- [x] It suggests next steps and offers to perform them for the operator.
- [x] It respects the Iterative Questions Rule and the human-communication rules.
- [x] It hands off cleanly to the existing spec lifecycle for the first specification.
- [x] `.github/README.md` documents how to activate the skill and includes an example prompt, kept short and brief.

## Out of Scope

- No changes to existing skills (`refine-spec`, `execute-spec`, `verify-change`), rules, `AGENTS.md`, or `GUARDRAILS.md`.
- No standalone script or automation beyond the skill itself.
- No restructuring of `.github/README.md` beyond the short addition.
- No changes to the verification harness (`justfile`, `stack.just`, hooks, linter configurations).
