# Add Automated Accessibility (WCAG/ARIA) and Keyboard-Only E2E Audit

## Problem Statement

The current live E2E suite verifies mouse/touch clicks and layout geometry, but does not verify whether Conway's Game of Life is usable via keyboard alone or compliant with WCAG 2.1 accessibility standards (color contrast, ARIA labels, screen-reader accessibility tree, and focus management).

## Current Behavior

- `just web-lint` runs `htmlhint` and `stylelint`, which check syntactic HTML/CSS validity only—not computed color contrast (e.g., disabled `.btn:disabled` `#bdc3c7` background with white text, or subtle footer text opacity), semantic landmarks, or live screen-reader announcements.
- `game-of-life/e2e/app.spec.js` interacts exclusively via pointer coordinates (`page.click` / `page.mouse.click`).
- `#game-canvas` has `aria-label="Game of Life grid"` in `game-of-life/index.html`, but has no keyboard interaction support or `aria-live` status feedback when simulation state changes (started, paused, reset, resized).

## Desired Behavior

- Automated WCAG 2.1 A/AA accessibility checks run in headless Chromium against the live rendered DOM on both desktop and mobile viewports.
- A keyboard-only E2E test exercises the entire workflow (`Tab`, `Shift+Tab`, `Enter`, `Space`, arrow keys on `#input-speed` and `#input-width`/`#input-height`) without using a pointer, verifying visible focus rings and predictable tab order.
- Any accessibility violations uncovered (e.g., insufficient contrast ratios, missing ARIA attributes/live regions, or missing `:focus-visible` styles) are fixed and guarded against regressions.

## Proposed Solution

### Tools & Why They Fit

- **`@axe-core/playwright` (wrapping Deque `axe-core`):** Runs the industry-standard WCAG 2.1 A/AA rule engine directly inside the live Chromium page (`new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()`). Unlike static HTML linters, `axe-core` inspects **computed CSS styles** (calculating exact contrast ratios over gradients and card backgrounds), DOM relationships (`<label for="...">`, landmark uniqueness, heading hierarchy), and ARIA validity.
- **Playwright Keyboard API (`page.keyboard.press`, `page.locator(':focus')`):** Tests real browser focus traversal (`Tab` order through controls, `Space`/`Enter` button activation, `ArrowRight`/`ArrowUp` on range/number inputs) and verifies via `getComputedStyle` that focused controls render a visible outline (`outlineStyle !== 'none'` or visible `box-shadow`).
- **Playwright Accessibility Snapshot (`page.accessibility.snapshot()`):** Captures the browser's computed accessibility tree to assert that every button, input, and landmark exposes the expected `role` and `name` to assistive technologies.

### Concrete Implementation Plan

1. Add `@axe-core/playwright` as a `devDependency` in `game-of-life/package.json` and refresh `package-lock.json` + Docker `js-deps` volume (`just deps`).
2. Create `game-of-life/e2e/a11y.spec.js` (or integrate into `app.spec.js`) with:
   - **Full-page WCAG 2.1 A/AA scan** in initial state, running state (checking disabled/active states if applicable), and mobile viewport (`390x844`), asserting `results.violations === []`.
   - **Keyboard-only user journey:** Navigate from top to bottom via `Tab`, trigger `#btn-glider` with `Enter`, `#btn-next` with `Space`, adjust `#input-speed` with `ArrowRight`, resize `#input-width` via keyboard input, and start/pause/reset simulation without touching the mouse.
   - **Focus visibility check:** Assert that every focusable control displays a clear visual focus indicator under `:focus-visible` (adding explicit `:focus-visible` styling in `game-of-life/style.css` if missing).
   - **Accessibility tree verification:** Verify `page.accessibility.snapshot()` exposes proper roles (`button`, `spinbutton`, `slider`, `heading`) and accessible names.
3. Remediate any `axe-core` violations discovered in `index.html` and `style.css` (such as contrast tweaks on `.btn:disabled` or `.timestamp`, and adding an `aria-live="polite"` status region if appropriate).

## Alternatives Considered

- **CLI `pa11y` or `lighthouse` in a separate Docker image:** Rejected because it requires maintaining another heavy browser container, whereas `@axe-core/playwright` runs directly inside the existing `js-e2e` container on the live Playwright `page` instance in milliseconds.
- **Static ESLint plugin (`eslint-plugin-jsx-a11y`):** Inapplicable because this project uses vanilla HTML + JS without JSX.

## Acceptance Criteria

- [ ] `@axe-core/playwright` runs inside `just e2e` against both desktop (`1280x800`) and mobile (`390x844`) layouts and passes with zero WCAG 2.1 A/AA violations.
- [ ] Keyboard-only E2E tests verify tab order, focus visibility, and full simulation control (`Glider`, `Next`, `Start`, `Pause`, `Reset`, `Speed`, `Width`/`Height`) using only keyboard events.
- [ ] `page.accessibility.snapshot()` verifies expected accessible names and roles for all interactive controls.
- [ ] All contrast, focus-ring, or ARIA defects surfaced by the audit are fixed in `game-of-life/index.html` and `game-of-life/style.css`.
- [ ] `just e2e`, `just web-lint`, `just audit`, and `just check` pass cleanly.

## Implementation Notes

- Remember to run `just deps` (and commit updated `package-lock.json`) after adding `@axe-core/playwright` so the `game_of_life_node_modules` Docker volume stays synchronized.
- If `style.css` button colors are darkened slightly to satisfy >= 4.5:1 contrast ratio, update any visual snapshot baselines if visual regression testing is enabled.
- Verify `npm audit --audit-level=high` (`just audit`) passes with `@axe-core/playwright` installed.

## Impact

- **Files affected:** `game-of-life/package.json`, `game-of-life/package-lock.json`, `game-of-life/e2e/a11y.spec.js`, `game-of-life/index.html`, `game-of-life/style.css`.
- **Dependencies:** `@axe-core/playwright` (`devDependency` only).
- **Backward compatibility:** Yes — improves accessibility and keyboard usability without altering existing mouse/API behavior.

## Priority

Medium - Ensures the interactive UI is genuinely usable by keyboard and assistive-technology users and catches CSS contrast/ARIA regressions automatically.
