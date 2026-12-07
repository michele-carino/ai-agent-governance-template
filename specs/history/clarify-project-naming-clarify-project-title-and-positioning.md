# clarify-project-naming: Clarify Project Title, Naming, and Positioning

- **Task ID:** `clarify-project-naming`
- **Slug:** `clarify-project-title-and-positioning`
- **Status:** `archived`

## Goal
Replace promotional "Governance Framework" framing and stale `mitch-ai-survival-recipe` references with plain, specific language stating that this repository is a project template providing AI agent governance files and a deterministic verification harness, aligned with the planned `ai-agent-governance-template` repository name.

## Context & Constraints
- **Affected Modules:** `.github/README.md`, `.github/repo-metadata.json`, `.agents/skills/template-onboarding/SKILL.md`, `compose.yml`, and `evo/clarify-readme-title-and-positioning.md` (deleted upon implementation per `.agents/TEMP.md` Development Mode).
- **Architectural Constraints:** Governance/template meta-change executed under `.agents/TEMP.md` Development Mode (copy root `.dist` files if needed for `just check`, exclude from file count, never commit them, clean them up afterwards, rescan codebase twice for stale references). Renaming the repository itself on GitHub is a manual user step and out of scope for this task.
- **System Dependencies:** Existing verification harness (`just check`).
- **Sandbox Considerations:** None beyond standard harness execution.

## Acceptance Criteria
- [x] `.github/README.md` uses `# ai-agent-governance-template — Project Template with AI Agent Governance Files and Deterministic Harness` as its `#` title, aligns the opening paragraph with plain, non-promotional wording, and updates the workflow diagram `alt` text to `ai-agent-governance-template`.
- [x] `.github/repo-metadata.json` updates `description` to remove promotional "governance framework" phrasing (describing a project template with AI agent governance files and a deterministic harness) and updates `homepage` to `https://github.com/michele-carino/ai-agent-governance-template`.
- [x] `.agents/skills/template-onboarding/SKILL.md` frontmatter `description` and `compose.yml` fallback `name` (`${BASENAME:-ai-agent-governance-template}`) are updated to `ai-agent-governance-template`, with no stale `mitch-ai-survival-recipe` references remaining in active repo files.
- [x] `evo/clarify-readme-title-and-positioning.md` is deleted per `.agents/TEMP.md` Development Mode, and the codebase is rescanned twice for stale references.
- [x] `just check` passes.

## Out of Scope
- Manually renaming the repository on GitHub (performed by the user).
- Rewriting historical specification archives in `specs/history/`.
