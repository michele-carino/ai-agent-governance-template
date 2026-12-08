# Current Stack Implementation: JavaScript with Docker Compose

## Technology Stack

- **Language:** JavaScript (vanilla)
- **Linter:** ESLint + Prettier + HTMLHint + Stylelint
- **Test framework:** Jest with jsdom environment
- **Containerization:** Docker Compose

## Important Rules

- **Use `docker compose`** (modern syntax), **not `docker-compose`**
- Services require `UID`/`GID` environment variables from `.env`
- Copy `.env.dist` to `.env` and adjust for your system
- Stack-specific services go in `compose.stack.yml` (extends `compose.yml`)

## File Structure & Responsibilities

### `stack.just` – Stack-Specific Implementation

Implements the `lint`, `format-check`, `test`, and management commands using Docker Compose services by merging `compose.yml` with `compose.stack.yml`.

### Docker Compose Configuration (Layered)

#### `compose.yml` – Base Services (Stack-Agnostic)

- `spec-lint`: Runs markdownlint on `specs/**/*.md`
- `docs-lint`: Runs markdownlint on `*.md` and `evo/*.md`

#### `compose.stack.yml` – Stack-Specific Services

- `js-deps`: Populates the `game_of_life_node_modules` named volume (`npm ci`) with host `UID`/`GID` ownership
- `js-lint` / `js-lint-fix`: Runs ESLint on JavaScript files
- `js-format` / `js-format-check`: Runs Prettier on JS, CSS, HTML, and JSON files
- `web-lint`: Runs `htmlhint` on `index.html` and `stylelint` on `*.css`
- `js-test` / `js-coverage`: Runs Jest test suite (and coverage report) with jsdom environment
- `js-audit`: Runs `npm audit --audit-level=high`
- `js-serve`: Runs `node server.js` development server with live reload on port `3000` (with Docker `healthcheck`)
- `js-e2e`: Runs headless Chromium via Playwright (`mcr.microsoft.com/playwright:v1.49.0-noble`) against `http://js-serve:3000`

### Dependency Caching with Named Volumes

`compose.stack.yml` mounts a Docker Compose named volume (`game_of_life_node_modules`) at `/workdir/game-of-life/node_modules`:

1. `js-deps` runs `npm ci` when `node_modules/.bin` is absent and aligns ownership to `${UID:-1000}:${GID:-1000}`.
2. All tool services (`js-lint`, `js-test`, `js-format`, `web-lint`, etc.) depend on `js-deps` (`condition: service_completed_successfully`), reusing cached dependencies across runs without reinstalling from scratch.
3. Run `just deps` to force a clean reinstall after `package-lock.json` changes, and `just clean` to remove containers, named volumes, and `game-of-life/coverage/`.

## Setup & Usage

### 1. Initial Setup

```bash
cp .env.dist .env  # Adjust UID/GID if needed
just setup         # Verifies dependencies and activates git hooks
```

### 2. Daily Workflow

- `just deps` → Install/refresh `node_modules` in the Docker named volume
- `just lint` → Run ESLint via Docker (`js-lint`)
- `just lint-fix` → Auto-fix ESLint issues (`js-lint-fix`)
- `just format` / `just format-check` → Format or verify formatting with Prettier
- `just web-lint` → Validate HTML (`htmlhint`) and CSS (`stylelint`)
- `just test` → Run Jest test suite (`js-test`)
- `just coverage` → Run Jest with coverage report (`js-coverage`)
- `just check` → Run `lint`, `format-check`, and `test` (mandatory gate)
- `just audit` → Run `npm audit --audit-level=high`
- `just docs-lint` → Lint repository markdown documentation outside `specs/`
- `just serve` → Start development server with live reload on `http://127.0.0.1:3000`
- `just e2e` → Run Playwright headless Chromium E2E tests against `js-serve`
- `just ui-inspect` → Capture desktop/mobile screenshots in `game-of-life/test-results/` and print browser console/page errors
- `just clean` → Tear down containers, named volumes, and `coverage/`, `test-results/`, `playwright-report/` artifacts
