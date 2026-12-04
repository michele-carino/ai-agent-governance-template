# mitch-ai-survival-recipe — Spec-Driven AI Coding Agent Template & Verification Harness

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![AGENTS.md Compatible](https://img.shields.io/badge/AGENTS.md-Compatible-black.svg)](#compatible-ai-coding-agents)
[![Stack Agnostic](https://img.shields.io/badge/stack-agnostic-success.svg)](#core-philosophy-one-loop-two-task-types)

A **stack-agnostic project template** for **deterministic, AI-assisted software engineering**. It combines a spec-driven agent operational contract (`AGENTS.md`) with mechanical verification gates (`justfile` + `.githooks/`) and targeted **human-in-the-loop checkpoints** to keep LLM-generated code atomic, verifiable, and always deployable.

<img width="1584" height="672" alt="Achitecture and spec-driven AI workflow - mitch-ai-survival-recipe" src="https://github.com/user-attachments/assets/b2a64291-fd41-4178-b99e-ddced122ea23" />

## Quick Start

1. **Initialize Documentation & Implementation:**
   - Copy template files (`.dist` extensions) to their target files:
     ```bash
     cp ARCHITECTURE.md.dist ARCHITECTURE.md      # Domain invariants template
     cp STACK.md.dist STACK.md                    # Technology stack template
     cp stack.just.dist stack.just                # Just implementation template
     cp .env.dist .env                            # Environment variables template
     # If using Docker:
     cp compose.stack.yml.dist compose.stack.yml  # Docker services template
     ```
   - Edit each file with your project-specific details:
     - `ARCHITECTURE.md`: domain invariants and structural rules
     - `STACK.md`: technology stack and tooling configuration
     - `stack.just`: implement `lint` and `test` commands for your stack
     - `.env`: set environment variables (UID, GID, etc.)
     - `compose.stack.yml`: define Docker services for your stack

2. **Activate Verification Harness:**
   ```bash
   just setup
   ```

3. **Start Development Workflow:**
   - Write requirements in `specs/draft.md` (your natural language)
   - Refine with agent → promotes to `specs/active.md` (English, structured)
   - Agent implements minimal slice, runs `just check` (lint + test)
   - Commit & archive when all acceptance criteria are satisfied

4. **Maintain Documentation:**
   - Update `ARCHITECTURE.md` when adding new domain concepts or structural rules
   - Update `STACK.md` when changing technologies or tooling
   - Keep both files factual and current — agents read them before every execution step

5. **Verify Everything Works:**
   ```bash
   just --list          # See all available commands
   just check          # Run full verification pipeline (lint + test)
   ```

**Example Project:** For a hands-on example of a configured project, check out the `sample` branch which contains a complete Conway's Game of Life implementation with browser-based UI, demonstrating how to use this repository in practice.

## Core Philosophy: One Loop, Two Task Types

Every change — whether a new feature or a structural cleanup — runs through the **exact same spec-gated workflow** defined in `AGENTS.md` (refine `specs/draft.md` -> promote to `specs/active.md` -> declare minimal `Target files` -> pass `just check` -> commit & archive). The discipline lies in separating **what** you specify in each increment:

1. **Behavioral Increments (Make It Green):** Under the soft scope limits of `AGENTS.md`, the agent writes the *simplest, most direct* code required to satisfy the active specification and pass `just check`. **This code is intentionally provisional and unrefactored** — premature abstractions and cross-module cleanups are avoided so the slice stays within budget.
2. **Refactoring Increments (Keep It Green):** Once the behavior is locked by a committed, passing test suite, structural cleanup (extracting abstractions, removing duplication, aligning callers) is submitted as a **new, separate specification** using the exact same loop — where `Target files` explicitly lists the impacted callers and `just test` stays green throughout.

## Human-in-the-Loop Governance

Rather than letting an agent drift across the codebase or silently wipe out work in blind retry loops, `AGENTS.md` enforces autonomous execution on small, clean slices and escalates to you only when complexity spikes:

- **Spec Promotion Gate:** Raw requirements in `specs/draft.md` are refined in your language and promoted atomically to `specs/active.md` (in English) only after your explicit approval.
- **Scope Overflow Checkpoint:** The agent can autonomously expand into at most **1 adjacent source file** per slice. If a change requires touching more files, it halts *before* modifying them and presents a full scope accounting for your authorization.
- **Behavioral Gate Checkpoint:** If `just test` still fails after **2 targeted fix attempts**, the agent halts instead of auto-reverting, reports the failing tests and root cause concisely, and asks whether to revert (`git checkout`) and re-slice or let you intervene.

## Core Structure

- **`AGENTS.md`** — Operational contract for AI coding agents (spec lifecycle state machine, minimal slicing, soft scope caps with escalation, and hard boundaries).
- **`HARNESS.md`** — Design principles of the verification harness (stack-agnostic architecture, separation of concerns).
- **`STACK.md`** — Current stack implementation details (technology stack, specific rules, setup).
- **`specs/`** — Specification lifecycle directory (`TEMPLATE.md`, `draft.md`, `active.md`, and archived specs in `history/<TASK-ID>-<slug>.md`).
- **`ARCHITECTURE.md`** — Factual map of directory boundaries, forbidden imports, canonical domain terms, and hard invariants.
- **`justfile`** — Public task runner contract (`setup`, `lint`, `test`, `check`) decoupled from the underlying tech stack via `import 'stack.just'`.
- **`stack.just`** — Stack-specific implementation of the `lint` and `test` gates.
- **`.githooks/`** — Versioned `pre-commit` (`just lint`) and `pre-push` (`just test`) hooks that mechanically enforce quality gates.

### Docker Compose Configuration (Layered Architecture)

For Docker-based stacks, the configuration follows a layered approach:

- **`compose.yml`** — Base services (stack-agnostic). Contains only generic services like `spec-lint` that apply to any stack.
- **`compose.stack.yml.dist`** — Template for stack-specific services. Copy to `compose.stack.yml` and customize.
- **`compose.stack.yml`** — Stack-specific services (git-ignored). Contains technology-specific services like `js-lint`, `js-test`, `python-test`, etc.
- **`stack.just`** — References both files: `docker compose -f compose.yml -f compose.stack.yml run --rm <service>`

This separation keeps stack-agnostic configuration in version control while allowing stack-specific customization without polluting the base files.

**Permission Note:** Docker services in `compose.stack.yml` should include `user: "${UID:-1000}:${GID:-1000}"` (with `UID`/`GID` defined in `.env`) to ensure containers run with host user permissions, preventing filesystem permission issues when linters or tests write to mounted volumes.

### Documentation & Implementation Relationships

```mermaid
graph TD
    subgraph "Core Documentation"
        A[AGENTS.md<br/>Behavioral Contract]
        H[HARNESS.md<br/>Harness Design]# mitch-ai-survival-recipe

A stack-agnostic project template built for deterministic, AI-assisted software engineering. It pairs a spec-driven agent operational contract (`AGENTS.md`) with mechanical verification gates (`justfile` + `.githooks/`) and targeted human-in-the-loop checkpoints to keep LLM-generated code atomic, verifiable, and always deployable.

<img width="1584" height="672" alt="Hero banner" src="https://github.com/user-attachments/assets/b2a64291-fd41-4178-b99e-ddced122ea23" />

## Quick Start

1. **Initialize Documentation & Implementation:**
   - Copy template files (`.dist` extensions) to their target files:
     ```bash
     cp ARCHITECTURE.md.dist ARCHITECTURE.md      # Domain invariants template
     cp STACK.md.dist STACK.md                    # Technology stack template
     cp stack.just.dist stack.just                # Just implementation template
     cp .env.dist .env                            # Environment variables template
     # If using Docker:
     cp compose.stack.yml.dist compose.stack.yml  # Docker services template
     ```
   - Edit each file with your project-specific details:
     - `ARCHITECTURE.md`: domain invariants and structural rules
     - `STACK.md`: technology stack and tooling configuration
     - `stack.just`: implement `lint` and `test` commands for your stack
     - `.env`: set environment variables (UID, GID, etc.)
     - `compose.stack.yml`: define Docker services for your stack

2. **Activate Verification Harness:**
   ```bash
   just setup
   ```

3. **Start Development Workflow:**
   - Write requirements in `specs/draft.md` (your natural language)
   - Refine with agent → promotes to `specs/active.md` (English, structured)
   - Agent implements minimal slice, runs `just check` (lint + test)
   - Commit & archive when all acceptance criteria are satisfied

4. **Maintain Documentation:**
   - Update `ARCHITECTURE.md` when adding new domain concepts or structural rules
   - Update `STACK.md` when changing technologies or tooling
   - Keep both files factual and current — agents read them before every execution step

5. **Verify Everything Works:**
   ```bash
   just --list          # See all available commands
   just check          # Run full verification pipeline (lint + test)
   ```

**Example Project:** For a hands-on example of a configured project, check out the `sample` branch which contains a complete Conway's Game of Life implementation with browser-based UI, demonstrating how to use this repository in practice.

## Core Philosophy: One Loop, Two Task Types

Every change — whether a new feature or a structural cleanup — runs through the **exact same spec-gated workflow** defined in `AGENTS.md` (refine `specs/draft.md` -> promote to `specs/active.md` -> declare minimal `Target files` -> pass `just check` -> commit & archive). The discipline lies in separating **what** you specify in each increment:

1. **Behavioral Increments (Make It Green):** Under the soft scope limits of `AGENTS.md`, the agent writes the *simplest, most direct* code required to satisfy the active specification and pass `just check`. **This code is intentionally provisional and unrefactored** — premature abstractions and cross-module cleanups are avoided so the slice stays within budget.
2. **Refactoring Increments (Keep It Green):** Once the behavior is locked by a committed, passing test suite, structural cleanup (extracting abstractions, removing duplication, aligning callers) is submitted as a **new, separate specification** using the exact same loop — where `Target files` explicitly lists the impacted callers and `just test` stays green throughout.

## Human-in-the-Loop Governance

Rather than letting an agent drift across the codebase or silently wipe out work in blind retry loops, `AGENTS.md` enforces autonomous execution on small, clean slices and escalates to you only when complexity spikes:

- **Spec Promotion Gate:** Raw requirements in `specs/draft.md` are refined in your language and promoted atomically to `specs/active.md` (in English) only after your explicit approval.
- **Scope Overflow Checkpoint:** The agent can autonomously expand into at most **1 adjacent source file** per slice. If a change requires touching more files, it halts *before* modifying them and presents a full scope accounting for your authorization.
- **Behavioral Gate Checkpoint:** If `just test` still fails after **2 targeted fix attempts**, the agent halts instead of auto-reverting, reports the failing tests and root cause concisely, and asks whether to revert (`git checkout`) and re-slice or let you intervene.

## Core Structure

- **`AGENTS.md`** — Operational contract for AI coding agents (spec lifecycle state machine, minimal slicing, soft scope caps with escalation, and hard boundaries).
- **`HARNESS.md`** — Design principles of the verification harness (stack-agnostic architecture, separation of concerns).
- **`STACK.md`** — Current stack implementation details (technology stack, specific rules, setup).
- **`specs/`** — Specification lifecycle directory (`TEMPLATE.md`, `draft.md`, `active.md`, and archived specs in `history/<TASK-ID>-<slug>.md`).

        S[STACK.md<br/>Stack Documentation]
        Ar[ARCHITECTURE.md<br/>Domain Invariants]
    end
    
    subgraph "Implementation Files"
        J[justfile<br/>Public Contract]
        SJ[stack.just<br/>Stack Implementation]
        C[compose.yml<br/>Base Services]
    end
    
    subgraph "Templates"
        T1[STACK.md.dist<br/>Documentation Template]
        T2[ARCHITECTURE.md.dist<br/>Architecture Template]
        T3[stack.just.dist<br/>Implementation Template]
        T4[compose.stack.yml.dist<br/>Services Template]
    end
    
    A --> H
    H --> S
    H --> Ar
    J --> SJ
    H --> J
    S --> SJ
    S --> C
    C --> SJ
    
    T1 -.->|copy & customize| S
    T2 -.->|copy & customize| Ar
    T3 -.->|copy & customize| SJ
    T4 -.->|copy & customize| compose.stack.yml
    
    style T1 stroke-dasharray: 5,5
    style T2 stroke-dasharray: 5,5
    style T3 stroke-dasharray: 5,5
    style T4 stroke-dasharray: 5,5
    style S fill:#e1f5e1
    style Ar fill:#e1f5e1
    style SJ fill:#e1f5e1
    style C fill:#e1f5e1
```

- **AGENTS.md** defines the behavioral contract (spec lifecycle, scope rules, escalation)
- **HARNESS.md** describes the harness design principles (stack-agnostic architecture)
- **STACK.md** documents the current implementation (technology stack, specific rules) — **you must create/maintain this file**
- **ARCHITECTURE.md** captures domain-specific invariants and structural rules — **you must create/maintain this file**
- **justfile** is the public contract that imports `stack.just`
- **stack.just** implements all recipes referenced in `justfile` that are not already defined there (primarily `lint` and `test`), plus stack-specific recipes
- **compose.yml** contains base Docker Compose services (stack-agnostic)
- **compose.stack.yml** (git-ignored) contains stack-specific Docker Compose services; created from `compose.stack.yml.dist` template
- **`*.dist` files** are starting templates; copy to corresponding files and customize for your project
- **`evo/` directory** contains evolution suggestions for future consideration. Two sources:
  1. **Harness evolution:** When agents identify common operations that could be formalized as `just` commands (similar to existing `lint`/`test`), they create kebab-case `.md` files documenting the suggestion.
  2. **Out-of-scope requests:** When users make requests outside the current specification scope, agents offer to save them as `evo/` files for future consideration.
  Files in `evo/` are excluded from scope caps.

## Authoring `ARCHITECTURE.md` (Crucial Rule)

`ARCHITECTURE.md` is read by the agent **before every refinement and execution step**. If you fill it with aspirational patterns, design philosophies, or "best practices," the agent will treat them as active instructions and attempt to refactor existing code during a behavioral increment — colliding with the scope cap and triggering escalation checkpoints.

Write `ARCHITECTURE.md` strictly as a **factual, non-opinionated topographic map**:

- **DO document binary facts:** Where files live (`src/domain/`, `src/adapters/`), which imports are forbidden, exact domain entity names, silent invariants (e.g., integer cents for money, mandatory `TenantId`), and how dependencies are wired today.
- **DO NOT document design philosophy or future plans:** No SOLID/DRY slogans, no *"we are migrating from X to Y"*, no *"keep functions under 20 lines"*, and no architectural rationales (*"because of Z"*). Style rules belong in `just lint`; structural improvements belong in dedicated refactoring specs.
