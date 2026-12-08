set shell := ["bash", "-euo", "pipefail", "-c"]

[private]
default:
    @just --list

# Activate git hooks
setup:
    @test -f .env || (cp .env.dist .env && echo "Created .env from .env.dist")
    @git config core.hooksPath .githooks && echo "✅ Git hooks activated (core.hooksPath=.githooks)" || echo "⚠️ Warning: git hooks not activated. Run 'git config core.hooksPath .githooks' manually."
    @echo "Verify Docker: $(shell docker compose version 2>/dev/null || echo 'Docker Compose not available')"
    @echo "Update UID/GID in .env if needed (current: $(shell id -u)/$(shell id -g))"

# Spec linter
spec-lint *files:
    #!/usr/bin/env bash
    set -euo pipefail
    targets="{{files}}"
    if [ -z "$targets" ]; then
        targets="specs/**/*.md"
    fi
    docker compose run --rm spec-lint $targets
    echo "✅ Spec files linted"

# Documentation linter (outside specs/)
docs-lint *files:
    #!/usr/bin/env bash
    set -euo pipefail
    targets="{{files}}"
    if [ -z "$targets" ]; then
        targets="*.md evo/*.md"
    fi
    docker compose run --rm docs-lint $targets
    echo "✅ Documentation files linted"

# Complete pipeline
check: lint format-check test
    @echo "✅ All checks passed."

import 'stack.just'
