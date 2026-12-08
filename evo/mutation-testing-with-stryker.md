# Add Mutation Testing with StrykerJS to Verify Test Suite Strength

## Problem Statement

Jest (`just coverage`) reports 83.73% statement coverage on `game-of-life/script.js` and Playwright E2E reports 92.45% live V8 coverage, yet line/statement coverage only measures whether code was *executed*—not whether test assertions would actually fail if subtle logic bugs ("mutants") were introduced into Conway's rules, boundary guards, or simulation state transitions.

## Current Behavior

- `just check` runs ESLint, Prettier, and Jest (`58` unit tests), and `just coverage` reports line/branch/function/statement percentages.
- No tool automatically mutates operators (`===` -> `!==`, `< 2` -> `<= 2`, `&&` -> `||`), arithmetic bounds (`Math.min`/`Math.max` in `clampDimension` / `setSpeed`), or boolean returns (`gameState.running` guards) to validate that the unit test suite kills those mutants.
- Weak assertions (e.g., tests that call a function without asserting every state field or edge boundary) can achieve high line coverage while letting real regressions slip through.

## Desired Behavior

- A containerized mutation-testing workflow (`just mutation-test`) runs StrykerJS against `game-of-life/script.js` using the Jest runner.
- Stryker produces a mutation score report (killed, survived, no-coverage, timeout mutants) highlighting any untested branches or weak assertions in `__tests__/script.test.js`.
- Mutation score meets an enforced threshold (e.g., `>= 80%`) by strengthening unit tests where surviving mutants expose real assertion gaps.
- `just check` remains fast for pre-push hooks, while `just mutation-test` runs on demand as an explicit verification gate.

## Proposed Solution

### Tools & Why They Fit

- **StrykerJS (`@stryker-mutator/core` + `@stryker-mutator/jest-runner`):** The standard, actively maintained mutation testing framework for JavaScript with first-class Jest integration. It clones/sandboxes source files in memory (`inPlace: false`), runs only tests covering each mutant (`coverageAnalysis: 'perTest'`), detects infinite-loop mutants with automatic timeout multiplication, and outputs both console summaries and HTML/JSON reports.
- **Docker Compose Service (`js-mutation` in `compose.stack.yml`) + `just mutation-test` (`stack.just`):** Keeps `node:18-alpine` and cached `game_of_life_node_modules` consistent with the rest of the harness. Isolating Stryker into its own `tools` profile service avoids slowing down `just check` / `.githooks/pre-push` while still giving operators a single repeatable command.

### Concrete Implementation Plan

1. Install `@stryker-mutator/core` and `@stryker-mutator/jest-runner` as `devDependencies` in `game-of-life/package.json` and update `package-lock.json` via `just deps`.
2. Add `game-of-life/stryker.config.json`:
   - `mutate`: `["script.js"]` (excluding `server.js`, `e2e/**`, `__tests__/**`, config files).
   - `testRunner`: `"jest"`, `jest.configFile`: `"jest.config.js"`.
   - `coverageAnalysis`: `"perTest"` for fast incremental mutant execution.
   - `concurrency`: `2` (safe inside Docker containers without OOM).
   - `thresholds`: `{ "high": 85, "low": 75, "break": 75 }` (or `break: 80` once baseline gaps are filled).
   - `reporters`: `["clear-text", "progress", "html"]` outputting to `reports/mutation/` (gitignored and cleaned by `just clean`).
3. Add `"test:mutation": "stryker run"` to `game-of-life/package.json`.
4. Add `js-mutation` service to `compose.stack.yml`, `mutation-test` recipe to `stack.just`, and document `just mutation-test` in `STACK.md` and `game-of-life/.gitignore` (`reports/`).
5. Run `just mutation-test`, inspect surviving mutants in `script.js`, and strengthen `game-of-life/__tests__/script.test.js` until the mutation score reaches `>= 80%`.

## Alternatives Considered

- **Relying solely on Jest line/branch coverage thresholds (`coverageThreshold` in `jest.config.js`):** Rejected because coverage thresholds only enforce code execution, not assertion quality (a test with zero `expect()` calls still produces high coverage).
- **Running Stryker on Playwright E2E tests as well:** Rejected because mutating browser files across dozens of full Chromium restarts would take many minutes and violate the fast-feedback ergonomics goal (`< 120s`). Mutation testing is best targeted at the fast Jest unit suite (`< 1s` per run).

## Acceptance Criteria

- [ ] `game-of-life/stryker.config.json` configures StrykerJS (`@stryker-mutator/core` + `@stryker-mutator/jest-runner`) targeting `script.js` with `coverageAnalysis: "perTest"`.
- [ ] `compose.stack.yml` defines `js-mutation` and `stack.just` exposes `just mutation-test` (documented in `STACK.md`).
- [ ] `just clean` removes generated `game-of-life/reports/` mutation artifacts, and `game-of-life/.gitignore` ignores `reports/`.
- [ ] `just mutation-test` executes cleanly under 120s and achieves a mutation score of at least `80%` on `game-of-life/script.js` (with surviving-mutant gaps closed in `__tests__/script.test.js`).
- [ ] `just check` and `just audit` continue to pass without regressions.

## Implementation Notes

- Verify ESLint / Prettier rules pass on `stryker.config.json` and updated `__tests__/script.test.js` (`just check`).
- Use `concurrency: 2` and `timeoutMS: 5000` in `stryker.config.json` so infinite-loop mutants (e.g., mutating `y++` or loop bounds in `createGrid` / `countNeighbors`) are terminated rapidly instead of stalling the run.
- Because `setupEventListeners()` and `drawGrid()` / `render()` DOM/canvas paths are mainly exercised in Playwright E2E rather than Jest, consider targeted Stryker ignore comments or focused DOM unit tests in `__tests__/script.test.js` where appropriate rather than disabling core logic mutants.

## Impact

- **Files affected:** `game-of-life/package.json`, `game-of-life/package-lock.json`, `game-of-life/stryker.config.json`, `game-of-life/.gitignore`, `game-of-life/__tests__/script.test.js`, `compose.stack.yml`, `stack.just`, `STACK.md`.
- **Dependencies:** `@stryker-mutator/core`, `@stryker-mutator/jest-runner` (`devDependencies` only).
- **Backward compatibility:** Yes — strictly additive verification tooling; `just check` and runtime app behavior remain unchanged.

## Priority

Low - Useful quality multiplier after E2E, visual, and accessibility coverage are established, ensuring the unit test suite remains resistant to subtle logic regressions.
