---
name: template-onboarding
description: Guides an operator through onboarding a freshly cloned ai-agent-governance-template repository into a working project. Use when the operator wants to start a new project from this template, configure its tech stack, or asks for guided setup or onboarding.
---

# Template Onboarding Wizard

Use this procedure when the operator wants to start a new project from this clean template. The wizard guides them from a freshly cloned repository to a working project setup, offering to perform each step for them.

## 1. Read or request the project brief

Before asking any operational questions, obtain a brief of the project the operator intends to start:

- If the operator provided a brief in conversation, use it.
- If the operator pointed to a file (e.g., `PROJECT_BRIEF.md`), read it.
- Otherwise, ask for a short brief: what the project does, its domain, and any known constraints.

Summarize the brief back to the operator to confirm understanding before proceeding.

## 2. Ask iterative questions

Gather the missing setup information by asking questions **one at a time or in small batches (2–3 max)**, per the Iterative Questions Rule in `.agents/rules/human-communication.md`. Never present a single long list of questions.

Cover, in this order, skipping anything the brief already answered:

1. **Tech stack:** language, linter, test framework.
2. **Execution environment:** Docker Compose vs. native execution.
3. **Required services:** database, cache, message queue, etc. (Docker stacks only).
4. **Environment variables:** anything beyond `UID`/`GID` (names only; never ask the operator to paste secret values into the conversation).

Follow the Language-Following Rule: converse in the operator's language; keep technical content (file paths, commands, code) in English.

## 3. Offer to perform the setup steps

Based on the answers, suggest the next steps and **offer to do them for the operator**, asking before each:

1. **Copy and customize the `.dist` files** — only when the working counterpart does not already exist (see the mapping below).
2. **Activate the verification harness:** run `just setup`, then `just lint` and `just test` to confirm the stack works. If a dependency (e.g., Docker) is unavailable, report it and present concrete options instead of stalling.
3. **Create the first specification:** help the operator write `specs/draft.md` with their first requirement.

The `.dist` file mapping:

- `.agents/rules/architecture.md.dist` → `.agents/rules/architecture.md`: fill in domain invariants.
- `.agents/rules/stack.md.dist` → `.agents/rules/stack.md`: fill in the technology stack.
- `stack.just.dist` → `stack.just`: implement `lint` and `test` for the stack.
- `.env.dist` → `.env`: set `UID`/`GID` and stack-specific variables.
- `compose.stack.yml.dist` → `compose.stack.yml`: define services (Docker stacks only).

## 4. Hand off to the spec lifecycle

Once `specs/draft.md` exists, hand off cleanly to the existing lifecycle: the `refine-spec` skill refines the draft and promotes it to `specs/active.md`, and `execute-spec` implements it. Never bypass the specification lifecycle gate (`AGENTS.md` §2).

## Consistency

Keep the guidance in this skill consistent with `.agents/rules/stack.md.dist` and the Quick Start in `.github/README.md`. If either changes, update this skill so onboarding guidance does not drift.
