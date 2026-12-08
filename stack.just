# JavaScript project linting, formatting, testing, and management

# Install or refresh dependencies into the cached node_modules volume
deps:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-deps sh -c "npm ci && chown -R ${UID:-1000}:${GID:-1000} /workdir/game-of-life/node_modules"

# Static check
lint:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-lint

# HTML and CSS linting
web-lint:
    @docker compose -f compose.yml -f compose.stack.yml run --rm web-lint

# Auto-fix ESLint issues
lint-fix:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-lint-fix

# Format source files with Prettier
format:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-format

# Check Prettier formatting without modifying files
format-check:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-format-check

# Test suite execution
test:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-test

# Test suite with coverage report
coverage:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-coverage

# Security audit of npm dependencies
audit:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-audit

# Development server with live reload
serve:
    @docker compose -f compose.yml -f compose.stack.yml up js-serve

# End-to-end headless browser tests (Playwright)
e2e:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-e2e
    @docker compose -f compose.yml -f compose.stack.yml stop js-serve

# Capture desktop/mobile UI screenshots and console diagnostics
ui-inspect:
    @docker compose -f compose.yml -f compose.stack.yml run --rm js-e2e node e2e/inspect.js
    @docker compose -f compose.yml -f compose.stack.yml stop js-serve

# Tear down stack containers, named volumes, and temporary artifacts
clean:
    @docker compose -f compose.yml -f compose.stack.yml --profile tools down --volumes --remove-orphans
    @rm -rf game-of-life/coverage game-of-life/test-results game-of-life/playwright-report
