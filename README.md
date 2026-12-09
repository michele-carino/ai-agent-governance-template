# Conway's Game of Life — Sample Project & AI Governance Harness

This is the `sample` branch of [`ai-agent-governance-template`](https://github.com/michele-carino/ai-agent-governance-template). While `main` hosts the stack-agnostic template documented in [`.github/README.md`](.github/README.md), this root `README.md` overrides it for the `sample` branch to document the working **Conway's Game of Life** web application alongside its **Docker-based verification and AI-agent governance harness**.

> **Live Demo:** [Launch Conway's Game of Life via `htmlpreview.github.io`](https://htmlpreview.github.io/?https://github.com/michele-carino/ai-agent-governance-template/blob/sample/game-of-life/index.html)
>
> **Source Entrypoint:** [`game-of-life/index.html`](game-of-life/index.html)

## Live Demo & Running Locally

Because [`game-of-life/index.html`](game-of-life/index.html) loads plain CSS and JavaScript with relative paths and no build step, it can run directly through static preview or locally via Docker:

- **Online demo (GitHub):** [Open `game-of-life/index.html` in `htmlpreview.github.io`](https://htmlpreview.github.io/?https://github.com/michele-carino/ai-agent-governance-template/blob/sample/game-of-life/index.html)
- **Local dev server (live reload):**

  ```bash
  just setup   # Bootstrap .env (if missing) and enable .githooks/
  just serve   # Start game-of-life/server.js at http://127.0.0.1:3000
  ```

  Then open `http://127.0.0.1:3000` in your browser. Changes to HTML, CSS, JS, or JSON files inside `game-of-life/` trigger an automatic reload over WebSocket.

## Conway's Game of Life (`game-of-life/`)

The application implements Conway's Game of Life in **vanilla HTML, CSS, and ES6+ JavaScript** with no external UI frameworks, bundlers, or build steps.

### Application Features

- **Canvas Grid (`<canvas id="game-canvas">`):** Renders a 2D boolean grid (`grid[row][column]`) with `15px` cells (default `40x30` grid, `600x450` px).
- **Configurable Dimensions:** Width and height inputs (`5`–`100` cells per axis). Updating dimensions pauses the simulation, clears the grid and saved seed, and resizes the canvas.
- **Interactive Cell Editing:** Click or tap any cell on the canvas to toggle its state (`alive` / `dead`) when the simulation is stopped or paused. Canvas clicks and pattern buttons are ignored while running to preserve the zero-player invariant.
- **Simulation Controls:**
  - **Start Simulation:** Captures the current grid as the `seed` and starts the generation loop.
  - **Pause:** Halts the loop and re-enables manual stepping and cell editing.
  - **Reset:** Stops the simulation and restores the last captured `seed` (or clears the grid if Start has not been pressed since load or resize).
  - **Next Generation:** Advances the grid by one discrete generation when paused or stopped.
  - **Speed Slider:** Adjusts simulation speed from `1` to `30 gen/s` (default `10 gen/s`), applying immediately even while running.
- **Preset Patterns:** **Glider** and **Blinker** buttons center-place classic Conway patterns onto the grid when not running.
- **Core Rules & Invariants (`ARCHITECTURE.md`):** Immutable generation updates (`nextGeneration` allocates a new `boolean[][]`), 8-neighbor Moore neighborhood with finite bounds (no wrap-around), survival on 2–3 live neighbors, and birth on 3 live neighbors.
- **Live-Reload Dev Server (`game-of-life/server.js`):** Express + WebSocket (`ws`) + `chokidar` server serving static assets from `game-of-life/` and injecting a WebSocket reload client into `index.html`.

### Application Structure

```text
game-of-life/
├── index.html              # Web UI entrypoint
├── style.css               # Styling and responsive layout
├── script.js               # Core Conway rules, canvas rendering, and DOM wiring
├── server.js               # Express + WebSocket live-reload dev server
├── __tests__/script.test.js # Jest + jsdom unit tests
├── e2e/app.spec.js         # Playwright headless Chromium E2E test suite
├── e2e/inspect.js          # Desktop (1280x800) & mobile (390x844) screenshot/console inspector
├── package.json            # Tooling and dev server dependencies
├── jest.config.js          # Jest configuration
├── playwright.config.js    # Playwright configuration
└── .eslintrc.js / .prettierrc / .htmlhintrc / .stylelintrc.json
```

## How This Governance & Verification Harness Works

This branch configures the `ai-agent-governance-template` contract specifically for the `game-of-life/` JavaScript stack using Docker Compose, `just`, versioned Git hooks, and a spec-gated workflow.

### 1. Agent Governance & Spec Lifecycle

- **`AGENTS.md`:** Mandatory operational entrypoint. Enforces the specification lifecycle gate (`specs/`) before any implementation, defines stop/escalation checkpoints, and maps commands to the harness.
- **`GUARDRAILS.md`:** Non-negotiable boundaries (never bypass git hooks with `--no-verify`, never weaken linters/tests/harness config, respect scope caps, standardize evolution notes in `evo/`).
- **`.agents/rules/` & root reference docs:**
  - `ARCHITECTURE.md` — Factual topographic map of modules, domain glossary, and non-negotiable invariants.
  - `STACK.md` — Stack tooling, Docker services, and daily workflow reference.
  - `.agents/rules/human-communication.md` — Operator language continuity (keeping repository-written artifacts in English) and iterative questioning rules.
  - `.agents/rules/architecture.md.dist` & `.agents/rules/stack.md.dist` — Upstream template `.dist` files retained from `main`.
- **`.agents/skills/`:** Progressive-disclosure procedures loaded on demand (`refine-spec`, `execute-spec`, `verify-change`, `template-onboarding`).
- **Specification Lifecycle (`specs/`):**
  1. Raw requirement goes into `specs/draft.md` (with `task_id` YAML frontmatter).
  2. `refine-spec` clarifies requirements and atomically promotes `specs/draft.md` to `specs/active.md` (structured per `specs/TEMPLATE.md`, in English).
  3. `execute-spec` declares `Target files`, implements minimal verified slices, passes `just check`, and archives completed specs to `specs/history/<TASK-ID>-<slug>.md`.
- **Evolution Proposals (`evo/`):** Improvement ideas and out-of-scope requests saved using `evo/TEMPLATE.md`.
- **`.agents/TEMP.md`:** Optional session override file (currently enabling Development Mode directives, ignored by git via `.gitignore`).

### 2. Two-Layer Docker Compose Harness

All linting, formatting, testing, and browser inspection run inside containers via `compose.yml` and `compose.stack.yml` using `UID`/`GID` from `.env`:

- **`compose.yml` (stack-agnostic base):** Provides `spec-lint` (`specs/**/*.md`) and `docs-lint` (`*.md`, `evo/*.md`) using `davidanson/markdownlint-cli2:v0.24.2` and `.markdownlint-cli2.jsonc`.
- **`compose.stack.yml` (JavaScript stack override):**
  - `js-deps` populates and caches dependencies (`npm ci`) inside the `game_of_life_node_modules` Docker named volume.
  - `js-lint`, `js-lint-fix`, `web-lint`, `js-format`, `js-format-check`, `js-test`, `js-coverage`, `js-audit`, and `js-serve` run on `node:18-alpine`.
  - `js-e2e` runs headless Chromium tests and UI inspection via `mcr.microsoft.com/playwright:v1.49.0-noble` against the healthy `js-serve` container (`http://js-serve:3000`).

### 3. `just` Command Reference & Git Hooks

`justfile` defines the public task runner contract and imports stack-specific recipes from `stack.just`:

| Command | Purpose |
| --- | --- |
| `just setup` | Create `.env` from `.env.dist` if absent and set `git config core.hooksPath .githooks` |
| `just deps` | Install or refresh `npm ci` inside the `game_of_life_node_modules` volume |
| `just lint` / `just lint-fix` | Run ESLint on `game-of-life/*.js` (or auto-fix issues) |
| `just web-lint` | Run `htmlhint` on `index.html` and `stylelint` on `*.css` |
| `just format` / `just format-check` | Format or check formatting with Prettier across `game-of-life/` |
| `just test` / `just coverage` | Run Jest (`jsdom`) unit tests (with optional coverage report) |
| `just check` | Mandatory verification gate: runs `lint`, `format-check`, and `test` |
| `just serve` | Start `game-of-life/server.js` with live reload on `http://127.0.0.1:3000` |
| `just e2e` | Run Playwright headless Chromium E2E tests against `js-serve` |
| `just ui-inspect` | Capture desktop/mobile screenshots in `game-of-life/test-results/` and log browser errors |
| `just audit` | Run `npm audit --audit-level=high` |
| `just spec-lint` / `just docs-lint` | Lint specification files (`specs/**/*.md`) or markdown docs (`*.md evo/*.md`) |
| `just clean` | Tear down tool containers, named volumes, and generated `coverage/` / Playwright artifacts |

**Versioned Git Hooks (`.githooks/`):** Activated by `just setup`:

- `.githooks/pre-commit` executes `just lint`
- `.githooks/pre-push` executes `just check`

## Repository Layout Notes

- Root `README.md` exists only on this `sample` branch so GitHub displays branch-specific documentation instead of [`.github/README.md`](.github/README.md).
- [`.github/README.md`](.github/README.md) and [`.github/repo-metadata.json`](.github/repo-metadata.json) remain unchanged for `main` compatibility and automated rebasing (`.github/workflows/auto-rebase-sample.yml`).
- Merging `sample` into `main` is intentionally blocked by `.github/workflows/block-sample-merge.yml`.
