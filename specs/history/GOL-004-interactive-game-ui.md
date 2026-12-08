# GOL-004: Interactive Game of Life — Canvas UI, Controls, and Game Loop

- **Task ID:** `GOL-004`
- **Slug:** `interactive-game-ui`
- **Status:** `archived`

## Goal
Make the Conway's Game of Life playable in the browser by adding canvas-based grid rendering, working Start/Pause/Reset/Next Generation controls, an adjustable-speed game loop, click-to-toggle cell editing, and preset patterns, and by repairing the corrupted markup in `game-of-life/index.html`.

## Context & Constraints
- **Affected Modules:** `game-of-life/index.html`, `game-of-life/script.js`, `game-of-life/style.css`, `game-of-life/__tests__/`
- **Architectural Constraints:**
  - Vanilla JavaScript (ES6+) only; no external UI frameworks; no bundler or build step (manual `<script>`/`<link>` inclusion).
  - Grid remains a 2D boolean array (`boolean[][]`); generations immutable; Moore neighborhood with no wrap-around (per `ARCHITECTURE.md`).
  - Zero-player invariant: no cell editing while the simulation is running; editing (toggle/patterns) only when stopped or paused. Control commands are always allowed.
  - Existing core logic (`createGrid`, `countNeighbors`, `nextGeneration`) must not be refactored unless strictly necessary.
  - Seed semantics: the seed is the grid state captured when Start is pressed; Reset restores the last seed (empty grid if no Start has occurred); changing grid dimensions clears both grid and seed.
- **System Dependencies:** Node.js 18 (via Docker Compose stack), Jest with jsdom, ESLint, Prettier.
- **Sandbox Considerations:** Docker socket required for `just lint`/`just test`/`just check`; jsdom does not implement canvas, so rendering must be mockable/stubbable in tests; manual browser verification via `just serve` at http://127.0.0.1:3000.

## Acceptance Criteria
- [x] `index.html` is well-formed, valid HTML with no malformed tags, preserving the existing page structure (header, game area, controls, info sections, footer with timestamp); stale "Project Status" indicators are updated.
- [x] The grid is rendered on a `<canvas>` element reflecting the current `boolean[][]` state each generation.
- [x] Grid dimensions are user-configurable within sane bounds (e.g., 5–100 per axis); changing dimensions resets the grid (and seed) to the new size.
- [x] Clicking/tapping a cell toggles its alive/dead state when the simulation is not running (stopped or paused).
- [x] At least two preset patterns (glider and blinker) can be seeded onto the grid via UI controls.
- [x] Start begins the simulation and captures the seed; Pause halts it; Next Generation advances exactly one generation when not running.
- [x] Simulation speed is adjustable via a UI control (e.g., slider) and takes effect while running.
- [x] Reset restores the last seed, or clears to an empty grid if no Start has occurred since load/dimension change.
- [x] The game loop drives generations on a timer and updates the canvas each step.
- [x] New state/UI logic is unit-tested under jsdom (canvas context mocked/stubbed as needed); all existing tests keep passing.
- [x] `just lint`, `just test`, and `just check` pass.

## Out of Scope
- Hot Module Replacement, server/API changes, deployment, performance optimization.
- New game rules or Game of Life variants.
- Persistence of grid state across page reloads.
- Mobile/touch-specific optimizations beyond basic click/tap support.