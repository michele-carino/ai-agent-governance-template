# Add Automated Visual Regression Testing with Playwright Snapshots

## Problem Statement

While `just e2e` verifies DOM state and canvas pixel logic and `just ui-inspect` saves `desktop.png` and `mobile.png` screenshots for manual review, there is currently no automated check that detects unintended visual regressions (broken CSS grid alignment, clipped buttons, font/spacing shifts, overflow, or canvas border/scaling glitches) between changes.

## Current Behavior

- `just ui-inspect` (`game-of-life/e2e/inspect.js`) writes `game-of-life/test-results/desktop.png` and `game-of-life/test-results/mobile.png`, but performs no image comparison against a known-good baseline.
- `game-of-life/e2e/app.spec.js` asserts bounding boxes and `scrollWidth <= innerWidth`, which catches gross layout overflow but misses visual overlap, broken Flexbox/Grid wrapping, color/theme regressions, or canvas rendering glitches outside sampled cell centers.
- Visual defects in `game-of-life/style.css` or `game-of-life/index.html` require a human or agent to manually inspect screenshots every time.

## Desired Behavior

- Automated visual snapshot tests run inside `just e2e` on both desktop (`1280x800`) and mobile (`390x844`) viewports, comparing live browser screenshots against versioned baseline PNGs.
- Dynamic elements (such as `#timestamp`) are masked so visual diffs remain deterministic across runs.
- A dedicated harness command (`just e2e-update-snapshots`) regenerates baseline snapshots exclusively inside the canonical Docker Chromium container so baselines are never polluted by host OS font/DPI differences.

## Proposed Solution

### Tools & Why They Fit

- **Playwright Built-in Snapshot Engine (`expect(page).toHaveScreenshot()` and `expect(locator).toHaveScreenshot()` from `@playwright/test` 1.49.0):** Uses Playwright's integrated `pixelmatch` comparison engine natively, requiring **zero** additional npm packages or external visual-diff SaaS services. It supports per-element locator screenshots, dynamic region masking (`mask`), animation suppression (`animations: 'disabled'`), and configurable pixel/ratio thresholds (`maxDiffPixelRatio`).
- **Dockerized Headless Chromium (`mcr.microsoft.com/playwright:v1.49.0-noble` via `js-e2e`):** Font rasterization, subpixel anti-aliasing, and scrollbar dimensions differ between Linux, macOS, and Windows. Running snapshot generation and comparison inside the pinned Playwright Linux container guarantees deterministic, byte-consistent baselines across all developer environments and CI.
- **Harness Recipe (`just e2e-update-snapshots` in `stack.just`):** Wraps `docker compose -f compose.yml -f compose.stack.yml run --rm js-e2e npx playwright test --update-snapshots` followed by `stop js-serve` so updating baselines is ergonomic and standardized.

### Concrete Implementation Plan

1. Add a visual regression spec (`game-of-life/e2e/visual.spec.js` or dedicated `describe` block in `app.spec.js`) covering:
   - **Desktop full-page (`1280x800`)** in initial empty state (`mask: [page.locator('#timestamp')]`, `animations: 'disabled'`).
   - **Desktop full-page (`1280x800`)** with Glider seeded so both canvas rendering and layout chrome are verified together.
   - **Mobile full-page (`390x844`)** verifying responsive media-query stacking (`@media (max-width: 768px)`), full-width buttons, and CSS-scaled canvas alignment.
   - **Isolated `#game-canvas` locator snapshot** after Blinker generation step to catch subtle 1px grid-line or cell-padding drawing regressions in `drawGrid()`.
2. Configure `snapshotPathTemplate` and `expect.toHaveScreenshot` defaults in `game-of-life/playwright.config.js` (e.g., `maxDiffPixelRatio: 0.01` to tolerate minor subpixel variance while catching real layout shifts).
3. Block or stub external CDN stylesheets (or test offline resilience) during snapshot capture so slow/unavailable `cdnjs.cloudflare.com` font requests never introduce flaky icon box diffs.
4. Generate initial baselines via `just e2e-update-snapshots` and commit them under `game-of-life/e2e/snapshots/`.

## Alternatives Considered

- **Third-party cloud visual platforms (Percy, Chromatic, Applitools):** Rejected because they require external accounts, API keys, and network egress, violating the self-contained local Docker workflow.
- **Standalone `pixelmatch` / `resemblejs` scripts inside `e2e/inspect.js`:** Rejected because it duplicates snapshot path resolution, diff-image artifact generation, and retry stability that Playwright already provides out of the box.

## Acceptance Criteria

- [ ] `game-of-life/e2e/` includes automated visual regression assertions for desktop (`1280x800`), mobile (`390x844`), and `#game-canvas` states with `#timestamp` masked.
- [ ] Baseline PNG snapshots are stored in version control and pass deterministically across consecutive `just e2e` runs.
- [ ] Intentionally introducing a visible CSS break (e.g., broken button padding or hidden canvas border) causes `just e2e` to fail and emit expected/actual/diff PNGs in `test-results/`.
- [ ] `stack.just` exposes `just e2e-update-snapshots` (and `STACK.md` documents it) to regenerate snapshots inside the `js-e2e` container.
- [ ] `just e2e` remains well under the 120s timeout budget and `just check` passes cleanly.

## Implementation Notes

- Keep `game-of-life/e2e/inspect.js` (`just ui-inspect`) intact for ad-hoc visual inspection by operators and agents.
- Note that `index.html` references Font Awesome from `cdnjs.cloudflare.com`; in offline sandboxes, route-intercept or wait for `document.fonts.ready` consistently across baseline capture and CI verification so icon glyphs match reliably.
- Exclude `test-results/` and `playwright-report/` (already gitignored) while committing only the clean baseline snapshot folder.

## Impact

- **Files affected:** `game-of-life/playwright.config.js`, `game-of-life/e2e/visual.spec.js` (or `game-of-life/e2e/app.spec.js`), `game-of-life/e2e/snapshots/**`, `stack.just`, `STACK.md`.
- **Dependencies:** None (reuses existing `@playwright/test` 1.49.0 and `mcr.microsoft.com/playwright:v1.49.0-noble`).
- **Backward compatibility:** Yes — strictly additive test coverage; no production runtime behavior changes unless visual bugs are uncovered.

## Priority

Medium - Complements existing pixel-level canvas E2E assertions by catching CSS and layout regressions automatically before they reach main.
