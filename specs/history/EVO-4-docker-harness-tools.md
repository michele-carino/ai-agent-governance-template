# EVO-4: Expand Docker Harness Tools for Project Management

- **Task ID:** `EVO-4`
- **Slug:** `docker-harness-tools`
- **Status:** `archived`

## Goal
Extend the Docker-based verification and management harness (`compose.yml`, `compose.stack.yml`, `justfile`, `stack.just`, and their `.dist` templates) with repeatable commands for formatting, ESLint auto-fix, HTML/CSS linting, Jest coverage, cached dependency management with security auditing, repository-wide markdown linting, and environment cleanup.

## Context & Constraints
- **Affected Modules:** `compose.yml`, `compose.stack.yml`, `compose.stack.yml.dist`, `justfile`, `stack.just`, `stack.just.dist`, `STACK.md`, `game-of-life/package.json`, `game-of-life/package-lock.json`, `game-of-life/.stylelintrc.json` (or `.stylelintrc.cjs`), `game-of-life/.htmlhintrc`
- **Architectural Constraints:** Preserve `user: "${UID:-1000}:${GID:-1000}"` on container services writing to mounted volumes, keep `profiles: ["tools"]` for CLI tool services, and maintain `game-of-life/` vanilla JS invariants in `ARCHITECTURE.md`.
- **System Dependencies:** Docker Compose (`docker compose`), `just`, Node.js 18 (`node:18-alpine`), `davidanson/markdownlint-cli2:v0.24.2`.
- **Sandbox Considerations:** All harness commands must run inside Docker Compose containers without requiring host Node.js/npm installations.

## Acceptance Criteria
- [x] `just format`, `just format-check`, `just lint-fix`, `just coverage`, `just deps`, `just audit`, and `just clean` are implemented in `stack.just` (and `stack.just.dist`) backed by `compose.stack.yml` (and `compose.stack.yml.dist`) services.
- [x] `just check` runs `lint`, `format-check`, and `test` and passes on the repository.
- [x] `just web-lint` validates `game-of-life/index.html` with `htmlhint` and `game-of-life/style.css` with `stylelint` inside Docker using `devDependencies` in `game-of-life/package.json`.
- [x] A Docker Compose named volume caches `/workdir/game-of-life/node_modules` so `js-lint`, `js-test`, `js-format`, `js-format-check`, `js-coverage`, and `web-lint` reuse installed dependencies (`[ -d node_modules/.bin ] || npm ci`) without reinstalling from scratch on every run.
- [x] `just docs-lint` in `justfile` + `compose.yml` lints markdown files outside `specs/` (including `evo/*.md` and root `*.md`) using `.markdownlint-cli2.jsonc`.
- [x] `just clean` tears down stack containers and named volumes (`docker compose -f compose.yml -f compose.stack.yml down --volumes --remove-orphans`) and removes temporary `coverage/` artifacts.
- [x] `STACK.md` is updated to document all new harness commands and the named volume caching strategy.

## Out of Scope
- Headless browser / Playwright E2E setup (`evo/headless-browser-ui-verification.md`, handled in the next iteration).
- Visual or functional changes to `game-of-life/index.html`, `game-of-life/style.css`, or `game-of-life/script.js` beyond formatting/lint compliance if needed.
- Modifying `.githooks/*` or `specs/TEMPLATE.md`.
