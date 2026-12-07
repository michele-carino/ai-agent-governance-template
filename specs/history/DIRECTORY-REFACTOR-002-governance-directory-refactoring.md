# DIRECTORY-REFACTOR-002: Refactor agent governance without breaking template initialization or local overrides

- **Task ID:** `DIRECTORY-REFACTOR-002`
- **Slug:** `governance-directory-refactoring`
- **Status:** `archived`

## Goal

Refactor the agent governance layout for progressive disclosure — a slim `AGENTS.md` entrypoint plus on-demand skills and rules — while preserving three behaviors: how agents discover mandatory instructions, how operators initialize working files from `.dist` templates, and how existing installations retain their customizations. A repository-wide dependency inventory before changes and a second independent scan after changes are mandatory; neither may be replaced by reviewing the Git diff.

## Context & Constraints

- **Affected Modules:** root governance documents (`AGENTS.md`, `CLAUDE.md`, `GUARDRAILS.md`), `.agents/` (rules, skills, `TEMP.md`), `specs/TEMPLATE.md` (protected), `.github/README.md`, pending `evo/` proposals, and `.gitignore`. Audit scope is repository-wide; write scope is limited to demonstrated dependencies.
- **Architectural Constraints:**
  - `AGENTS.md` stays below 150 lines and keeps root-level stop conditions, the session override check, lifecycle decisions, public `just` commands, and explicit relative pointers. Detailed refinement/execution/verification steps move to `.agents/skills/<name>/SKILL.md`.
  - Target mapping: `.agents/HARNESS.md` → `.agents/skills/verify-change/SKILL.md`; `.agents/HUMANS.md` → `.agents/rules/human-communication.md`; `.agents/ARCHITECTURE.md.dist` and `.agents/STACK.md.dist` → `.agents/rules/architecture.md.dist` and `.agents/rules/stack.md.dist`; `.agents/TEMP.md.dist` and `.agents/TEMP.md` keep their paths and precedence.
  - Every `SKILL.md` declares YAML `name` matching its directory and a `description` stating when to use it. `specs/` stays dedicated to task specifications. Do not introduce an empty `.agents/mcp.json` or assume clients auto-load `.agents/rules/`.
  - `.dist` lifecycle rules: (1) only-old-populated → migrate preserving contents and tracking status; (2) only-new-populated → leave untouched; (3) both present → stop and ask before writing either; (4) neither → initialize only if the selected setup mode calls for it, and repeating setup leaves outputs unchanged; (5) temporary development copies are distinguished from persistent nested documents and cleaned up only if newly created. Do not infer Git policy from the `.dist` suffix.
  - `specs/TEMPLATE.md` currently names `.agents/ARCHITECTURE.md` and is protected by `GUARDRAILS.md`: obtain explicit operator approval for the path-only edit before touching it. Do not leave the generator stale or change its structure as a workaround.
- **System Dependencies:** `just` (public contract importing `stack.just`), `git`; Docker Compose is optional for stack-specific services. No new runtime dependency is required.
- **Sandbox Considerations:** the distributed `lint` and `test` recipes are placeholders that exit `0`, so their status alone does not verify path resolution or bootstrap behavior. Use an isolated checkout or disposable fixture for bootstrap and cleanup trials. Do not experiment on the operator's `.env`, `stack.just`, `compose.stack.yml`, or active `.agents/TEMP.md`. `.env.dist` is protected by the editor's `private_files` setting; record its producer/consumers without exposing values.

## Acceptance Criteria

- [x] **Pre-migration gate:** a dated repository-wide inventory maps each affected source, output, and consumer to a disposition. Protected or inaccessible items are explicitly identified; none are silently reported as verified.
- [x] **Discovery:** `AGENTS.md` is under 150 lines; its relative pointers resolve from another checkout; all skills have valid frontmatter; root-level stop conditions and override precedence still work without native skill discovery.
- [x] **Template consistency:** all discovered `.dist` files and all `TEMPLATE.md` files have been reviewed, including comments and examples. Generating a working document or spec from the updated template introduces no obsolete operational reference.
- [x] **Clean-clone bootstrap:** following only the revised README, in order, produces the documented working paths. The harness can resolve `stack.just`; optional overrides remain inactive; native setup does not require Docker-specific configuration.
- [x] **Customized-checkout upgrade:** verify old-only, new-only, both-present, and neither-present cases. Use distinguishable local content to prove it survives migration and a second setup run. A collision stops before either copy changes.
- [x] **Development-mode cleanup:** start with at least one pre-existing customized root working file and one absent root working file. After the draft, the former is unchanged, the newly created temporary copy is gone, nested persistent documents remain, and no temporary copy is staged.
- [x] **Post-migration gate:** repeat the full repository scan against the actual final tree and inspect outputs created by bootstrap. Reconcile results against the initial map. No unexplained live use of an old path remains. Historical references and intentional upgrade instructions are listed separately with reasons.
- [x] **Verification evidence:** report `just lint`, `just test`, and `just check` results separately from bootstrap, collision, cleanup, and client-discovery evidence. A placeholder recipe or an unexecuted scenario does not count as a pass.

## Out of Scope

- Modifying or pushing the `sample` branch; checking its impact is allowed, changing it is not.
- Rewriting archived specifications in `specs/history/`; historical references are preserved as-is.
- Introducing `.agents/mcp.json`, new runtime dependencies, or permanent compatibility aliases for the old tree.
- Activating, replacing, or deleting the operator's active `.agents/TEMP.md` override.
- Changing the public `justfile` contract (`setup`, `lint`, `test`, `check`) or weakening the harness to make a check pass.
