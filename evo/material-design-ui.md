# Material Design UI Redesign

## Problem Statement
The current Game of Life UI uses an ad-hoc custom visual design (purple gradient background, custom buttons, card-based layout) that does not follow any established design system. Adopting Material Design would give the app a consistent, modern, and accessible visual language, improving usability and polish.

## Current Behavior
The app is styled with bespoke CSS in `game-of-life/style.css`:
- A purple gradient `body` background (`linear-gradient(135deg, #667eea 0%, #764ba2 100%)`).
- Custom `.btn` buttons with a flat blue (`--secondary-color: #3498db`) and hover lift.
- `.card` info sections and a gradient header.
- A canvas-based grid with a dashed placeholder replaced by the live grid.

The design is functional but inconsistent with any design system: no elevation model, no Material typography scale, no Material color roles, no standard component styling.

## Desired Behavior
The UI should follow Material Design guidelines:
- A coherent color system with primary/secondary/surface roles.
- Elevation and shadows to convey depth.
- Material-style buttons, cards, and controls (rounded, tactile, with clear states).
- A clean typographic scale (Roboto-like).
- Responsive layout that keeps the game fully usable.

The game must remain fully functional; only the visual layer changes.

## Proposed Solution
Restyle the app using Material Design principles, respecting the "vanilla JavaScript only, no external UI frameworks" constraint. Two viable approaches:
1. **Custom CSS mimicking Material Design** (recommended): update `style.css` (and minor `index.html` markup) to implement Material color roles, elevation, typography, and component styling by hand. No new dependencies.
2. **Material Web Components** (`@material/web`): vanilla JS web components that implement Material Design. Adds a dependency but provides authentic components. Requires confirming web components are acceptable under the vanilla-JS constraint.

The recommended path is approach 1 to stay dependency-free and fully within the existing constraint.

## Alternatives Considered
- **Full UI framework (React/Vue + Material UI):** rejected — violates the vanilla-JavaScript / no-external-UI-framework constraint in `ARCHITECTURE.md`.
- **Keep the current custom design:** rejected — the operator explicitly wants Material Design.
- **Material Web Components (`@material/web`):** viable and authentic, but introduces a dependency; kept as an option pending operator confirmation.

## Acceptance Criteria
- [ ] The UI uses a Material Design color system (primary/secondary/surface roles) instead of the current gradient/ad-hoc palette.
- [ ] Buttons, cards, and controls use Material-style styling (elevation, shape, state feedback).
- [ ] Typography follows a Material-like scale.
- [ ] The vanilla-JavaScript / no-external-UI-framework constraint is respected.
- [ ] The game remains fully functional (grid rendering, controls, game loop unchanged); existing tests keep passing.

## Implementation Notes
- `ARCHITECTURE.md` forbids external UI frameworks; Material Design is a design language (not a framework), so it is compatible. If `@material/web` is chosen, confirm it is acceptable as vanilla web components.
- The redesign is purely presentational: `script.js` game logic must not change.
- `style.css` is the primary file to change; `index.html` may need minor markup adjustments (e.g., semantic classes for Material components).
- Keep accessibility: sufficient contrast, focus states, and hit-target sizes.

## Impact
- **Files affected:** `game-of-life/style.css`, `game-of-life/index.html` (minor markup).
- **Dependencies:** none (custom CSS approach) or `@material/web` (if Material Web Components are chosen).
- **Backward compatibility:** Yes — visual-only change; no functional or API changes.

## Priority
Medium — a visual/UX improvement that enhances polish and consistency but does not affect functionality or correctness. Can be scheduled after functional work.