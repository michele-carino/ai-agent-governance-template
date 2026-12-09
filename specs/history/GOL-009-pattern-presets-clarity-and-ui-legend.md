# GOL-009: Pattern Presets UX Clarity and UI Legend

- **Task ID:** `GOL-009`
- **Slug:** `pattern-presets-clarity-and-ui-legend`
- **Status:** `active`

## Goal

Make the `Glider` and `Blinker` preset pattern buttons predictable and self-explanatory: seeding a preset replaces the current grid with a clean canonical pattern (instead of silently merging/overlapping cells in the center), the UI gives clear feedback when a pattern is placed or ignored while running, and an in-app legend explains cell states, controls, and both preset patterns.

## Context & Constraints

- **Affected Modules:** `game-of-life/index.html`, `game-of-life/style.css`, `game-of-life/script.js`, `game-of-life/__tests__/script.test.js`, `game-of-life/e2e/app.spec.js`
- **Architectural Constraints:**
  - Vanilla HTML/CSS/ES6+ JavaScript only; no external UI frameworks, bundlers, or build steps (per `ARCHITECTURE.md`).
  - Grid remains a 2D boolean array (`boolean[][]`); generations immutable; Moore neighborhood with no wrap-around.
  - Zero-player invariant: pattern seeding and cell editing only allowed while the simulation is stopped or paused; pattern buttons remain no-ops while running.
  - Preserve existing centered placement semantics: on the default `40x30` grid, `#btn-glider` seeds at `startRow=13, startCol=18` (5 cells) and `#btn-blinker` at `startRow=14, startCol=18` (3 cells), as asserted by E2E tests `T10`–`T12`; presets must NOT auto-start the simulation.
  - Preset seeding semantics change: `seedPattern` must clear the existing grid before placing the centered pattern so switching between `Glider` and `Blinker` (or over hand-drawn cells) always yields a clean canonical pattern.
  - Do not modify harness/governance files (`justfile`, `stack.just`, `compose*.yml`, `.githooks/*`, `AGENTS.md`, `GUARDRAILS.md`, linter configs).
- **System Dependencies:** Docker Compose (`just check`, `just web-lint`, `just e2e`, `just ui-inspect`), Node.js 18 via `node:18-alpine`, Playwright `mcr.microsoft.com/playwright:v1.49.0-noble`, Jest with jsdom.
- **Sandbox Considerations:** All verification runs through the `just` Docker Compose harness; jsdom does not implement canvas, so rendering assertions must stay mock/stub-based; live E2E requires the `js-serve` container healthcheck.

## Acceptance Criteria

- [x] Clicking `#btn-glider` or `#btn-blinker` while stopped/paused clears the current grid and seeds the centered canonical pattern (5 cells for Glider, 3 cells for Blinker at the existing centered coordinates), so consecutive or alternating pattern clicks never merge/overlap cells; Jest unit tests in `game-of-life/__tests__/script.test.js` cover the replace semantics.
- [x] Pattern buttons remain no-ops while the simulation is running (zero-player invariant), and the UI provides visible feedback when a pattern is placed (e.g., a status message such as "Glider placed at center — click Start Simulation or Next Generation") and when a pattern click is ignored while running.
- [x] `game-of-life/index.html` includes a UI legend (e.g., a "Controls & Patterns" card in `.info-section`) explaining live/dead cell states, click-to-toggle editing while stopped/paused, all simulation controls (`Start Simulation`, `Pause`, `Reset`, `Next Generation`, `Width`/`Height`, `Speed`), and the `Glider` and `Blinker` presets; `#btn-glider` and `#btn-blinker` also expose concise `title` tooltips.
- [x] Live E2E tests (`just e2e`) and `just ui-inspect` pass on desktop (`1280x800`) and mobile (`390x844`) with zero horizontal overflow and zero console/page errors; existing E2E tests `T10`–`T12` (centered coordinates, period-2 Blinker oscillation, Glider diagonal translation, running guard) keep passing, with new/updated assertions for the replace semantics and legend visibility.
- [x] `just web-lint`, `just check`, and `just e2e` pass cleanly.

## Out of Scope

- Auto-starting the simulation when a preset is clicked.
- New game rules, Game of Life variants, or additional preset patterns beyond `Glider` and `Blinker`.
- Visual redesign of the UI (`evo/material-design-ui.md`), accessibility audit (`evo/accessibility-and-keyboard-audit.md`), or persistence of grid state across reloads.
- Modifying harness/governance files or `.github/**`.
