# ISSUE-00001: Continue Conversation in User's Language

- **Task ID:** `ISSUE-00001`
- **Slug:** `continue-user-language`
- **Status:** `archived`

## Goal

Agents detect the user's conversation language and maintain it for all conversational turns, while keeping technical references (code, file paths, commands, produced documentation, mechanical files) in English. Everything that will be written in the repository will be in English.

## Context & Constraints

- **Affected Modules:** `AGENTS.md`, `HUMANS.md` (to be created)
- **Architectural Constraints:** None defined (`ARCHITECTURE.md` doesn't exist)
- **System Dependencies:** None
- **Sandbox Considerations:** Language detection heuristic must work without external APIs

## Acceptance Criteria

- [x] Create `HUMANS.md` with language‑following rules and detection heuristic
- [x] Reference `HUMANS.md` in `AGENTS.md` with a paragraph for human operators
- [x] Agent detects non‑English language in user's first message
- [x] Agent responds in same language for all conversational turns
- [x] Technical content (code blocks, file paths, command outputs) remains in English
- [x] Specification lifecycle (`specs/active.md`) remains English‑only

## Out of Scope

- Technical and specific terms must not be translated
- No machine translation of technical terms
- No support for languages with right‑to‑left scripts
- No changes to `specs/TEMPLATE.md`
