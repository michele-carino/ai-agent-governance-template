# EVO-5: Headless Browser Tool in Docker for Real UI Verification

- **Task ID:** `EVO-5`
- **Slug:** `headless-browser-ui-verification`
- **Status:** `archived`

## Goal
Add a containerized Playwright headless Chromium service (`js-e2e`) to `compose.stack.yml` and expose `just e2e` and `just ui-inspect` in `stack.just` so operators and agents can run real browser end-to-end tests, capture rendered desktop/mobile screenshots, and detect browser console/page errors against the live `js-serve` application.

## Context & Constraints
- **Affected Modules:** `compose.stack.yml`, `compose.stack.yml.dist`, `stack.just`, `stack.just.dist`, `STACK.md`, `game-of-life/package.json`, `game-of-life/package-lock.json`, `game-of-life/.gitignore`, `game-of-life/playwright.config.js`, `game-of-life/e2e/`
- **Architectural Constraints:** Keep `profiles: ["tools"]`, preserve `user: "${UID:-1000}:${GID:-1000}"` (with `HOME=/tmp` and `shm_size: "1gb"` for Chromium), reuse the `game_of_life_node_modules` named volume, and pin the `mcr.microsoft.com/playwright` image version to match `@playwright/test` in `game-of-life/package.json`.
- **System Dependencies:** Docker Compose (`docker compose`), `mcr.microsoft.com/playwright` Docker image, `node:18-alpine` (`js-serve`).
- **Sandbox Considerations:** Must run entirely inside Docker Compose without requiring any host-installed browser binaries.

## Acceptance Criteria
- [x] `js-serve` defines a reliable `healthcheck` in `compose.stack.yml` so dependent containers wait until `http://127.0.0.1:3000/` is ready.
- [x] `js-e2e` is configured in `compose.stack.yml` using `mcr.microsoft.com/playwright` (matching `@playwright/test` version), `shm_size: "1gb"`, `user: "${UID:-1000}:${GID:-1000}"`, `HOME=/tmp`, `BASE_URL=http://js-serve:3000`, and `depends_on: { js-serve: { condition: service_healthy } }`.
- [x] `just e2e` starts `js-serve`, runs Playwright E2E tests (`game-of-life/e2e/app.spec.js`) verifying real UI rendering, `<canvas>` drawing, interactive controls, and zero `console.error` / `pageerror` events, then stops `js-serve`.
- [x] `just ui-inspect` captures rendered desktop and mobile screenshots into `game-of-life/test-results/` and prints any browser console/page errors.
- [x] `game-of-life/.gitignore` ignores `test-results/` and `playwright-report/`, and `just clean` removes `game-of-life/test-results` and `game-of-life/playwright-report`.
- [x] `compose.stack.yml.dist`, `stack.just.dist`, and `STACK.md` are updated to document `e2e` and `ui-inspect`.

## Out of Scope
- Visual redesign of the Game of Life UI (`evo/material-design-ui.md`).
- Modifying existing Jest unit tests in `game-of-life/__tests__/`.
- Running Playwright against external URLs or non-headless GUI browsers.
