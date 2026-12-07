---
name: refine-spec
description: Refine a raw requirement in specs/draft.md into a structured spec and promote it to specs/active.md. Use when only specs/draft.md exists (non-empty) and no implementation has started.
---

# Refine and Promote a Specification

Use this procedure when `specs/draft.md` exists (non-empty) and `specs/active.md` does not. Do NOT touch source or test files during refinement.

## Task ID check

Check whether `specs/draft.md` begins with valid YAML frontmatter containing a non-empty `task_id` field:

```
---
task_id: <TASK-ID>
---
```

If missing or empty, **stop immediately**, ask the user for the `Task ID`, and once provided, prepend the YAML frontmatter block before proceeding with refinement.

## Refinement & promotion

1. Read `specs/draft.md`, `specs/TEMPLATE.md`, and `.agents/rules/architecture.md` (if populated).
2. Identify ambiguities, edge cases, missing acceptance criteria, or a missing `Slug`, and collaborate with the user **in the user's language** to refine the draft. Ask questions iteratively (one at a time or in small batches of 2–3), per `.agents/rules/human-communication.md`.
3. Upon explicit user approval, **atomically promote** the spec in a single turn:
   - Write `specs/active.md` **strictly in English**, conforming to the exact structure and sections of `specs/TEMPLATE.md` (populated with the `task_id` from `specs/draft.md`, `Status: active`, and all criteria unchecked `[ ]`).
   - Immediately remove `specs/draft.md`.
   - Stop and wait for execution confirmation before any implementation.