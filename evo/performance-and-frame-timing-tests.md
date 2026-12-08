# Add Live Performance, Frame-Timing, and Memory-Leak E2E Tests

## Problem Statement

Current E2E and unit tests verify functional correctness of Conway's Game of Life, but do not measure runtime performance, main-thread blocking, canvas rendering frame budgets, or resource leaks (uncleaned `setInterval` timers, growing JS heap, or leaked WebSocket listeners) under maximum grid sizes (`100x100`) and maximum simulation speed (`30 gen/s`).

## Current Behavior

- In `game-of-life/script.js`, `drawGrid()` invokes `ctx.beginPath()` and `ctx.stroke()` individually for every vertical and horizontal grid line on every single tick (`width + 1 + height + 1` separate stroke calls). At `100x100` (`202` lines) and `30 gen/s`, this executes over `6,000` individual stroke operations per second on the main thread.
- `game-of-life/e2e/app.spec.js` tests speed `30 gen/s` on a `20x15` grid only, without measuring execution duration per generation, long tasks, or UI responsiveness under heavy load.
- No automated check monitors JS heap growth or detached timers across repeated resize, start/pause, and reset cycles.

## Desired Behavior

- Automated performance and stability tests run in headless Chromium via Playwright on worst-case parameters (`100x100` grid at `30 gen/s`) and verify:
  - Per-tick generation + canvas draw execution stays within frame budget (e.g., p95 tick time `< 16.67ms` on unthrottled Chromium, or no `longtask` entries `> 50ms`).
  - UI controls (`#btn-pause`, `#input-speed`) remain responsive while running a `100x100` simulation at `30 gen/s`.
  - Repeated simulation start/pause/reset/resize cycles do not leak memory or leave orphaned interval timers running.
- If profiling reveals `drawGrid()` bottlenecks at `100x100`, grid-line rendering is optimized (e.g., batching all lines into a single `beginPath()` + `stroke()` or caching static grid lines).

## Proposed Solution

### Tools & Why They Fit

- **Chrome DevTools Protocol via Playwright (`page.context().newCDPSession(page)`):** Built directly into Chromium and Playwright with **zero** new npm dependencies. Exposes `Performance.enable` / `Performance.getMetrics` (measuring `JSHeapUsedSize`, `Nodes`, `JSEventListeners`, `LayoutDuration`, `ScriptDuration`), `HeapProfiler.collectGarbage` (forcing deterministic GC before/after leak checks), and `Emulation.setCPUThrottlingRate` (stress-testing under simulated `4x` slower CPUs).
- **Web Performance APIs (`PerformanceObserver` for `'longtask'` + `performance.now()` + `requestAnimationFrame`):** Runs inside the browser page via `page.evaluate()` to capture real main-thread frame pacing, long-task spikes (`> 50ms`), and canvas render latency without altering production code.
- **Playwright Dedicated Performance Spec (`game-of-life/e2e/perf.spec.js`) + Optional `just perf` Recipe:** Keeps timing-sensitive performance benchmarks separated or tagged (`@perf`) from functional tests if desired, while remaining runnable inside `js-e2e` within a strict timeout budget (`< 30s`).

### Concrete Implementation Plan

1. Add `game-of-life/e2e/perf.spec.js` implementing:
   - **Worst-case `100x100` @ `30 gen/s` tick budget test:** Resize to `100x100`, seed a dense/checkerboard or repeated Glider pattern via clicks/script or preset, attach a `longtask` `PerformanceObserver`, run at `30 gen/s` for 2 seconds, and assert zero main-thread long tasks (`> 50ms`) and responsive `#btn-pause` click latency (`< 100ms`).
   - **4x CPU throttling stress test (via CDP `Emulation.setCPUThrottlingRate({ rate: 4 })`):** Verify `40x30` @ `30 gen/s` stays responsive without stalling the event loop.
   - **Heap & listener leak check (via CDP `Performance.getMetrics` + `HeapProfiler.collectGarbage`):** Record baseline `JSHeapUsedSize` and `JSEventListeners`, execute 20 rapid cycles of `Glider -> Start -> Wait -> Resize -> Reset`, trigger GC, and assert `JSHeapUsedSize` growth stays within bounded tolerance and `JSEventListeners` does not grow monotonically.
2. Profile `drawGrid()` in `game-of-life/script.js`: if `100x100` triggers long tasks or high `ScriptDuration`, batch all vertical and horizontal `moveTo`/`lineTo` calls into a single `ctx.beginPath()` + single `ctx.stroke()` call (while preserving identical visual output and existing unit tests).

## Alternatives Considered

- **Micro-benchmarking `nextGeneration()` in Node.js (`benchmark.js` / Jest):** Rejected because Node.js cannot measure real Chromium `<canvas>` 2D rasterization cost, CSS layout compositing, or browser event-loop responsiveness.
- **External load-testing tools (Lighthouse CI, Sitespeed.io):** Rejected as oversized for a single-page client-side canvas app where frame-loop and canvas-draw efficiency are the primary bottlenecks.

## Acceptance Criteria

- [ ] `game-of-life/e2e/perf.spec.js` runs in `js-e2e` using Playwright CDP (`newCDPSession`) and `PerformanceObserver` without adding new npm dependencies.
- [ ] On a `100x100` grid running at `30 gen/s`, zero main-thread `longtask` entries (`> 50ms`) occur during steady-state simulation and `#btn-pause` responds within `< 100ms`.
- [ ] Repeated start/pause/resize/reset cycles show bounded `JSHeapUsedSize` and stable `JSEventListeners` after forced CDP garbage collection.
- [ ] Any canvas rendering bottleneck found in `drawGrid()` is optimized while keeping all Jest unit tests (`just check`) and visual/E2E tests (`just e2e`) passing.
- [ ] Total `just e2e` execution time stays well within the `90s` `globalTimeout`.

## Implementation Notes

- Use generous, noise-tolerant thresholds (e.g., `< 50ms` long-task ceiling and bounded heap delta rather than tight millisecond averages) so containerized execution across varying host CPUs never becomes flaky.
- Ensure `test.afterEach` / `finally` resets `Emulation.setCPUThrottlingRate({ rate: 1 })` and closes the CDP session cleanly.
- If `drawGrid()` is updated to batch grid-line strokes (`ctx.beginPath()` once before both loops and `ctx.stroke()` once after), verify whether existing mock assertions in `game-of-life/__tests__/script.test.js` expect specific `stroke()` call counts and update tests only if warranted under spec approval.

## Impact

- **Files affected:** `game-of-life/e2e/perf.spec.js`, optionally `game-of-life/script.js` (`drawGrid` optimization), `stack.just` (optional `just perf` shortcut).
- **Dependencies:** None (reuses Chromium CDP and Playwright already installed in `js-e2e`).
- **Backward compatibility:** Yes — preserves all public APIs and visual behavior while guaranteeing smooth frame pacing.

## Priority

Low - Functional correctness is already verified; performance profiling becomes high-value when scaling grid sizes or adding richer canvas features.
