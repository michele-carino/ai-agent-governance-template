# GOL-007: Comprehensive Live UI E2E Test Suite

- **Task ID:** `GOL-007`
- **Slug:** `comprehensive-live-e2e-test-suite`
- **Status:** `archived`

## Goal

Implement a comprehensive Playwright live E2E test suite (`T01`–`T26`) running against the live `js-serve` container to verify all interactive UI flows, responsive layouts, and live-reload behavior in headless Chromium, achieve at least 80% live V8 JS coverage on `game-of-life/script.js` (alongside `just coverage`), and fix any defects discovered during live testing.

## Context & Constraints

- **Affected Modules:** `game-of-life/e2e/app.spec.js` (and/or additional `game-of-life/e2e/*.spec.js` files), `game-of-life/playwright.config.js`, and any `game-of-life/script.js`, `game-of-life/index.html`, `game-of-life/style.css`, or `game-of-life/server.js` files where live testing uncovers defects.
- **Architectural Constraints:** Preserve all invariants in `ARCHITECTURE.md` (vanilla ES6+ JavaScript, 2D boolean `grid[row][column]`, immutable generations, no external UI frameworks, no wrap-around neighbor counting).
- **System Dependencies:** Docker Compose (`just e2e`, `just ui-inspect`, `just coverage`, `just check`, `just web-lint`, `just spec-lint`) using `mcr.microsoft.com/playwright:v1.49.0-noble` and `js-serve`.
- **Sandbox Considerations:** All verification commands run via the `just` Docker Compose harness (`docker compose -f compose.yml -f compose.stack.yml ...`).

## Acceptance Criteria

- [x] **T01–T04 (Initial Load & Static Assets):** `GET /` returns HTTP 200, `<title>` matches `Conway's Game of Life`, `#timestamp` is populated, `#game-canvas` defaults to `600x450` with empty grid, inputs default to `40`/`30`/`10` (`10 gen/s`), and zero `console.error`, `pageerror`, or failed local network requests occur.
- [x] **T05–T09 (Canvas Pointer Interaction):** Clicking cells toggles alive/dead state, boundary cells `(0, 0)` and `(height - 1, width - 1)` toggle cleanly, canvas clicks are ignored while running, and CSS-scaled canvas clicks on mobile (`390x844`) map accurately to `(row, col)`.
- [x] **T10–T12 (Preset Patterns):** `#btn-glider` seeds a centered Glider that translates diagonally by `(1, 1)` after 4 `#btn-next` steps; `#btn-blinker` seeds a centered Blinker oscillating with period 2; pattern buttons are ignored while running.
- [x] **T13–T18 (Simulation Lifecycle Controls):** `#btn-next` advances 1 generation only when paused; `#btn-start` runs continuously and is idempotent; `#btn-pause` stops the loop and re-enables manual steps/clicks; `#btn-reset` restores the captured `seed` (or clears to empty if never started).
- [x] **T19–T22 (Grid Dimensions & Speed Configuration):** `#input-width` and `#input-height` resize the canvas (`width * 15` x `height * 15`), pause running simulation, clear grid/seed, clamp to `[5, 100]`, and ignore non-numeric input; `#input-speed` updates `#speed-label` and accelerates/decelerates a running simulation immediately.
- [x] **T23–T25 (Responsive Layout, Visual Inspection & Live Reload):** No unintended horizontal overflow (`scrollWidth <= innerWidth`) on desktop (`1280x800`) and mobile (`390x844`), `just ui-inspect` passes with 0 console/page errors, and the `js-serve` live-reload WebSocket connects without errors.
- [x] **T26 (Live E2E Coverage >= 80%):** Playwright V8 JS coverage collected across the live E2E suite covers at least 80% of `game-of-life/script.js` executable code, and `just coverage` passes for Jest unit tests.
- [x] **Defect Remediation & Regression:** All bugs or behavioral discrepancies discovered during live E2E testing are fixed in the codebase and covered by passing tests.
- [x] **Harness Gates:** `just e2e`, `just ui-inspect`, `just web-lint`, `just check`, and `just spec-lint` all pass without errors.

## Out of Scope

- Adding external UI frameworks, bundlers, or new third-party npm dependencies when Playwright's built-in V8 coverage API suffices.
- Changing Conway's Game of Life core rules or `ARCHITECTURE.md` invariants.
- Modifying harness configuration files (`justfile`, `stack.just`, `.githooks/*`, linter configs) unless explicitly required and approved.
