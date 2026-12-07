# Hard Boundaries (Non‑Negotiable)

- **Never bypass hooks:** Do NOT use `--no-verify` on `git commit` or `git push`.
- **Never weaken the harness:** Do NOT modify harness configuration files (`justfile`, `stack.just`, `.githooks/*`, or linter/typechecker configurations) to make a failing check pass, unless explicitly instructed by the user.
- **Never modify `specs/TEMPLATE.md`** unless explicitly instructed by the user.
- **Never delete or weaken tests** to make broken implementation code pass.
- **Domain naming:** Avoid generic names (`Manager`, `Helper`, `Utils`, `Processor`, `Data`) for public classes, modules, or functions. Use explicit domain terms.
- **Scope discipline:** Modify only files directly required by `specs/active.md`, respecting the scope expansion rules in `.agents/skills/execute-spec/SKILL.md`.
- **Out-of-scope request handling:** When declining a user request because it falls outside the current specification scope, offer to save it as an evolution suggestion: "This request is outside the current specification scope. Would you like me to save it as `evo/<kebab-case-description>.md` for future consideration?" If the user agrees, create the file in `evo/` with a brief English description.
- **Harness evolution awareness:** When performing operations that could be implemented in the harness (common tasks similar to existing `just` commands like linting, testing, building, formatting), pause and:
  1. Create a file in `evo/` with a normalized name (kebab-case, brief English description) documenting the suggestion
  2. Notify the user: "This operation could be added to the harness. Created `evo/<suggestion-name>.md` for future evolution."
  Do not implement ad-hoc solutions for problems the harness should solve.
- **Evolution file standardization:** When creating new evolution files (`evo/*.md`), agents must use the standardized template `evo/TEMPLATE.md`. The file must include all template sections (Problem Statement, Current Behavior, Desired Behavior, Proposed Solution, Alternatives Considered, Acceptance Criteria, Implementation Notes, Impact, Priority).
- **Evo file changes are intentional:** User modifications or deletions of evo files during agent work are intentional operator interventions ("blocks"). Do not restore, revert, or treat them as errors to fix. Exclude user-modified evo files from the main commit; commit them separately with the message "Evo files notes". Exception: if the evo file currently being implemented is modified by the operator, re-read it and adapt the implementation before proceeding.