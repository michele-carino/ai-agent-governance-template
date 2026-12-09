# GOL-008: Add Branch Root README for Game of Life Demo and Harness

- **Task ID:** `GOL-008`
- **Slug:** `sample-branch-readme`
- **Status:** `archived`

## Goal

Create a root `README.md` on this branch so GitHub displays branch-specific documentation (overriding `.github/README.md`) covering the Conway's Game of Life application, this branch's governance and verification harness, and a live `htmlpreview.github.io` demo link to `game-of-life/index.html`.

## Context & Constraints

- **Affected Modules:** `README.md`
- **Architectural Constraints:**
  - Repository-written documentation must be strictly in English per `.agents/rules/human-communication.md`.
  - Technical descriptions of the Game of Life implementation and verification harness must match actual files (`ARCHITECTURE.md`, `STACK.md`, `AGENTS.md`, `GUARDRAILS.md`, `justfile`, `stack.just`, `compose.yml`, `compose.stack.yml`, `.githooks/*`, `game-of-life/*`).
  - Derive `<owner>/<repo>` from `git remote get-url origin` (normalized to `https://github.com/<owner>/<repo>`) and `<branch>` from the current checked-out git branch to construct the live demo URL: `https://htmlpreview.github.io/?https://github.com/<owner>/<repo>/blob/<branch>/game-of-life/index.html`.
  - Keep `.github/README.md`, `.github/repo-metadata.json`, `.github/workflows/*`, `game-of-life/*`, and all governance/harness configuration files untouched.
- **System Dependencies:** Git CLI (to read `origin` remote URL and current branch name) and Docker Compose (for `just spec-lint` and `just docs-lint`).
- **Sandbox Considerations:** Running `just spec-lint` and `just docs-lint` requires access to the Docker daemon; the `htmlpreview.github.io` link requires the target branch and `game-of-life/index.html` to be publicly reachable on GitHub.

## Acceptance Criteria

- [x] `README.md` exists at the repository root, is written in English, and overrides `.github/README.md` on this branch without modifying `.github/README.md` or `.github/repo-metadata.json`.
- [x] `README.md` includes a working `htmlpreview.github.io` live demo link pointing to `game-of-life/index.html` using the repository URL derived from `git remote get-url origin` and the current branch name, a direct relative link to `game-of-life/index.html`, and local run instructions (`just serve` at `http://127.0.0.1:3000`).
- [x] `README.md` accurately documents the Conway's Game of Life application (`game-of-life/`): vanilla HTML/CSS/ES6+ JS stack without external frameworks or bundlers, configurable `<canvas>` grid (`5`–`100` per axis, default `40x30`), click-to-toggle editing while stopped/paused (zero-player invariant while running), `Start Simulation` (seed capture), `Pause`, `Reset`, `Next Generation`, speed slider (`1`–`30 gen/s`), `Glider`/`Blinker` presets, and `game-of-life/server.js` live-reload dev server.
- [x] `README.md` accurately documents this branch's governance and verification harness: `AGENTS.md`, `GUARDRAILS.md`, `.agents/` rules/skills, spec lifecycle (`specs/draft.md` -> `specs/active.md` -> `specs/history/`), `evo/`, `.agents/TEMP.md`, two-layer Docker Compose setup (`compose.yml` + `compose.stack.yml` with `game_of_life_node_modules`), `just` commands (`just setup`, `just deps`, `just lint`, `just lint-fix`, `just web-lint`, `just format`, `just format-check`, `just test`, `just coverage`, `just check`, `just e2e`, `just ui-inspect`, `just audit`, `just serve`, `just spec-lint`, `just docs-lint`, `just clean`), and `.githooks/` (`pre-commit`, `pre-push`).
- [x] `just docs-lint` passes on `README.md` (and `just spec-lint` passes on `specs/active.md`) with zero markdownlint errors.

## Out of Scope

- Modifying `.github/README.md`, `.github/repo-metadata.json`, or `.github/workflows/*`.
- Modifying any source, test, or config files inside `game-of-life/`.
- Modifying governance or harness files (`AGENTS.md`, `GUARDRAILS.md`, `justfile`, `stack.just`, `compose.yml`, `compose.stack.yml`, `.githooks/*`, `.markdownlint-cli2.jsonc`).
- Setting up GitHub Pages or introducing build/bundling steps for `game-of-life/index.html`.
