# ai-agent-governance-template — Project Template with AI Agent Governance Files and Deterministic Harness

A **stack-agnostic project template** providing a set of **governance files** (`AGENTS.md`, `GUARDRAILS.md`, `.agents/`) to control AI coding agents working in the repository, paired with a **deterministic verification harness** (`justfile`, `stack.just`, `.githooks/`) and **human-in-the-loop checkpoints** to keep generated changes scoped, verifiable, and deployable.

**Tool Positioning:** This is a **template of governance files and deterministic harness rules** for AI coding agents, not an AI agent itself. It is designed for teams and critical projects where predictable, verifiable processes matter more than raw speed. If you need explicit control over agent outputs or work with complex legacy systems, this template provides the structure. For solo developers on small projects preferring speed over control, commercial AI coding tools without extra governance may be more appropriate.

<img width="1584" height="672" alt="Architecture and spec-driven AI workflow - ai-agent-governance-template" src="https://github.com/user-attachments/assets/b2a64291-fd41-4178-b99e-ddced122ea23" />

## Quick Start

**Prefer guided setup?** Activate the **template-onboarding** skill (`.agents/skills/template-onboarding/SKILL.md`): it reads your project brief, asks iterative questions about your stack, and offers to perform each step below for you. Example prompt: *"I want to start a new project from this template — guide me through the setup."*

1. **Initialize Documentation & Implementation:**
   - Copy template files (`.dist` extensions) to their target files. `cp -n` never overwrites an existing customized file, so re-running setup is safe:

     ```bash
     cp -n .agents/rules/architecture.md.dist .agents/rules/architecture.md    # Domain invariants template
     cp -n .agents/rules/stack.md.dist .agents/rules/stack.md                  # Technology stack template
     cp -n stack.just.dist stack.just                                          # Just implementation template
     cp -n .env.dist .env                                                      # Environment variables template
     # If using Docker:
     cp -n compose.stack.yml.dist compose.stack.yml                            # Docker services template
     ```

   - Edit each file with your project-specific details:
     - `.agents/rules/architecture.md`: domain invariants and structural rules
     - `.agents/rules/stack.md`: technology stack and tooling configuration
     - `stack.just`: implement `lint` and `test` commands for your stack
     - `.env`: set environment variables (UID, GID, etc.)
     - `compose.stack.yml`: define Docker services for your stack

2. **Activate Verification Harness:**

   ```bash
   just setup
   ```

   `just setup` bootstraps `.env` and activates the versioned git hooks (`git config core.hooksPath .githooks`), so `pre-commit` runs `just lint` and `pre-push` runs `just check`.

3. **Start Development Workflow:**
   - Write requirements in `specs/draft.md` (your natural language)
   - Refine with agent → promotes to `specs/active.md` (English, structured)
   - Agent implements minimal slice, runs `just check` (lint + test)
   - Commit & archive when all acceptance criteria are satisfied

4. **Maintain Documentation:**
   - Update `.agents/rules/architecture.md` when adding new domain concepts or structural rules
   - Update `.agents/rules/stack.md` when changing technologies or tooling
   - Keep both files factual and current — agents read them before every execution step

5. **Verify Everything Works:**

   ```bash
   just --list          # See all available commands
   just check          # Run full verification pipeline (lint + test)
   ```

**Example Project:** For a hands-on example of a configured project, check out the `sample` branch which contains a complete Conway's Game of Life implementation with browser-based UI, demonstrating how to use this repository in practice.

## Core Philosophy: One Loop, Two Task Types

Every change — whether a new feature or a structural cleanup — runs through the **exact same spec-gated workflow** defined in `AGENTS.md` (refine `specs/draft.md` -> promote to `specs/active.md` -> declare minimal `Target files` -> pass `just check` -> commit & archive). Genuinely trivial requests may instead use the opt-in **Quick Path for Trivial Requests** (`AGENTS.md` §2): single-file corrections of at most 20 lines (or creating a single new `evo/*.md` proposal), admitted only with your explicit confirmation and escalating back to the full flow on any doubt. The discipline lies in separating **what** you specify in each increment:

1. **Behavioral Increments (Make It Green):** Under the soft scope limits of `AGENTS.md`, the agent writes the *simplest, most direct* code required to satisfy the active specification and pass `just check`. **This code is intentionally provisional and unrefactored** — premature abstractions and cross-module cleanups are avoided so the slice stays within budget.
2. **Refactoring Increments (Keep It Green):** Once the behavior is locked by a committed, passing test suite, structural cleanup (extracting abstractions, removing duplication, aligning callers) is submitted as a **new, separate specification** using the exact same loop — where `Target files` explicitly lists the impacted callers and `just test` stays green throughout.

## Human-in-the-Loop Governance

Rather than letting an agent drift across the codebase or silently wipe out work in blind retry loops, `AGENTS.md` enforces autonomous execution on small, clean slices and escalates to you only when complexity spikes:

- **Spec Promotion Gate:** Raw requirements in `specs/draft.md` are refined in your language and promoted atomically to `specs/active.md` (in English) only after your explicit approval.
- **Scope Overflow Checkpoint:** The agent can autonomously expand into at most **1 adjacent source file** per slice. If a change requires touching more files, it halts *before* modifying them and presents a full scope accounting for your authorization.
- **Behavioral Gate Checkpoint:** If `just test` still fails after **2 targeted fix attempts**, the agent halts instead of auto-reverting, reports the failing tests and root cause concisely, and asks whether to revert (`git checkout`) and re-slice or let you intervene.
- **Language Continuity:** Human operators may communicate with agents in any language they prefer; agents follow the language-following rules defined in `.agents/rules/human-communication.md` to maintain conversation continuity while keeping technical content in English.

## Core Structure

The layout follows **progressive disclosure**: a slim root entrypoint plus on-demand skills and reference rules, so agents load heavy procedural detail only when needed.

- **`AGENTS.md`** — Slim operational entrypoint: the specification lifecycle gate, stop conditions, public `just` commands, and breadcrumbs into `.agents/`. Detailed procedures live in skills, not here.
- **`GUARDRAILS.md`** — Non-negotiable rules (hard boundaries) that agents must never bypass or weaken.
- **`.agents/skills/refine-spec/SKILL.md`** — Procedure to refine `specs/draft.md` and promote it to `specs/active.md`.
- **`.agents/skills/execute-spec/SKILL.md`** — Procedure to execute `specs/active.md` through minimal, verified slices with scope discipline and explicit staging.
- **`.agents/skills/verify-change/SKILL.md`** — Verification-harness design principles and the procedure for running the gates.
- **`.agents/skills/template-onboarding/SKILL.md`** — Guided onboarding wizard: reads a project brief, asks iterative questions, and offers to perform the `.dist` setup steps, handing off to `refine-spec`.
- **`.agents/rules/human-communication.md`** — Guidelines for human-operator communication (language-following rules, detection heuristic, technical-content boundaries, iterative questions).
- **`.agents/rules/stack.md`** — Current stack implementation details (technology stack, specific rules, setup); created from `.agents/rules/stack.md.dist`.
- **`.agents/rules/architecture.md`** — Factual map of directory boundaries, forbidden imports, canonical domain terms, and hard invariants; created from `.agents/rules/architecture.md.dist`.
- **`specs/`** — Specification lifecycle directory (`TEMPLATE.md`, `draft.md`, `active.md`, and archived specs in `history/<TASK-ID>-<slug>.md`).
- **`justfile`** — Public task runner contract (`setup`, `lint`, `test`, `check`, `spec-lint`) decoupled from the underlying tech stack via `import 'stack.just'`.
- **`stack.just`** — Stack-specific implementation of the `lint` and `test` gates (transient working file, created from `stack.just.dist` and removed by Development Mode cleanup).
- **`.githooks/`** — Versioned `pre-commit` (`just lint`) and `pre-push` (`just test`) hooks that mechanically enforce quality gates.

### Docker Compose Configuration (Layered Architecture)

For Docker-based stacks, the configuration follows a layered approach:

- **`compose.yml`** — Base services (stack-agnostic). Contains only generic services like `spec-lint` that apply to any stack.
- **`compose.stack.yml.dist`** — Template for stack-specific services. Copy to `compose.stack.yml` and customize.
- **`compose.stack.yml`** — Stack-specific services (transient working file, created from `compose.stack.yml.dist` and removed by Development Mode cleanup). Contains technology-specific services like `js-lint`, `js-test`, `python-test`, etc.
- **`stack.just`** — Stack-specific implementation (transient working file, created from `stack.just.dist` and removed by Development Mode cleanup). References both files: `docker compose -f compose.yml -f compose.stack.yml run --rm <service>`

This separation keeps stack-agnostic configuration in version control while allowing stack-specific customization without polluting the base files.

**Permission Note:** Docker services in `compose.stack.yml` should include `user: "${UID:-1000}:${GID:-1000}"` (with `UID`/`GID` defined in `.env`) to ensure containers run with host user permissions, preventing filesystem permission issues when linters or tests write to mounted volumes.

### Documentation & Implementation Relationships

```mermaid
graph TD
    subgraph "Root Entrypoint"
        A[AGENTS.md<br/>Slim Contract + Breadcrumbs]
        G[GUARDRAILS.md<br/>Hard Boundaries]
    end

    subgraph "Skills - loaded on demand"
        RS[skills/refine-spec/SKILL.md<br/>Refine and Promote]
        ES[skills/execute-spec/SKILL.md<br/>Execute Slices]
        VC[skills/verify-change/SKILL.md<br/>Verification Gates]
        TO[skills/template-onboarding/SKILL.md<br/>Onboarding Wizard]
    end

    subgraph "Rules - reference"
        HC[rules/human-communication.md]
        S[rules/stack.md<br/>Stack Documentation]
        Ar[rules/architecture.md<br/>Domain Invariants]
    end

    subgraph "Implementation Files"
        J[justfile<br/>Public Contract]
        SJ[stack.just<br/>Stack Implementation]
        C[compose.yml<br/>Base Services]
    end

    subgraph "Templates"
        T1[rules/stack.md.dist]
        T2[rules/architecture.md.dist]
        T3[stack.just.dist]
        T4[compose.stack.yml.dist]
    end

    A --> RS
    A --> ES
    A --> VC
    A --> HC
    A --> G
    ES --> VC
    TO --> RS
    VC --> S
    VC --> J
    J --> SJ
    S --> SJ
    S --> C
    C --> SJ

    T1 -.->|copy and customize| S
    T2 -.->|copy and customize| Ar
    T3 -.->|copy and customize| SJ
    T4 -.->|copy and customize| compose.stack.yml
```

- **AGENTS.md** defines the behavioral entrypoint (spec lifecycle gate, stop conditions, breadcrumbs)
- **.agents/skills/** hold on-demand procedures: `refine-spec`, `execute-spec`, `verify-change`, and `template-onboarding`
- **.agents/rules/stack.md** documents the current implementation (technology stack, specific rules) — **you must create/maintain this file**
- **.agents/rules/architecture.md** captures domain-specific invariants and structural rules — **you must create/maintain this file**
- **justfile** is the public contract that imports `stack.just`
- **stack.just** implements all recipes referenced in `justfile` that are not already defined there (primarily `lint` and `test`), plus stack-specific recipes
- **compose.yml** contains base Docker Compose services (stack-agnostic)
- **compose.stack.yml** (transient working file, created from `compose.stack.yml.dist` and removed by Development Mode cleanup) contains stack-specific Docker Compose services
- **`*.dist` files** are starting templates; copy to corresponding files and customize for your project
- **`evo/` directory** contains evolution suggestions for future consideration. Two sources:
  1. **Harness evolution:** When agents identify common operations that could be formalized as `just` commands (similar to existing `lint`/`test`), they create kebab-case `.md` files documenting the suggestion.
  2. **Out-of-scope requests:** When users make requests outside the current specification scope, agents offer to save them as `evo/` files for future consideration.
  Files in `evo/` are excluded from scope caps.
- **`.agents/TEMP.md`** – Temporary override file that enables "development mode" for meta-changes to AI-governance files (`AGENTS.md`, `GUARDRAILS.md`, `.agents/rules/human-communication.md`). When present, its rules take precedence over all other instructions. A template `.agents/TEMP.md.dist` is provided with a ready-to-use development mode configuration and placeholders for other temporary directives.

## Authoring `.agents/rules/architecture.md` (Crucial Rule)

`.agents/rules/architecture.md` is read by the agent **before every refinement and execution step**. If you fill it with aspirational patterns, design philosophies, or "best practices," the agent will treat them as active instructions and attempt to refactor existing code during a behavioral increment — colliding with the scope cap and triggering escalation checkpoints.

Write `.agents/rules/architecture.md` strictly as a **factual, non-opinionated topographic map**:

- **DO document binary facts:** Where files live (`src/domain/`, `src/adapters/`), which imports are forbidden, exact domain entity names, silent invariants (e.g., integer cents for money, mandatory `TenantId`), and how dependencies are wired today.
- **DO NOT document design philosophy or future plans:** No SOLID/DRY slogans, no *"we are migrating from X to Y"*, no *"keep functions under 20 lines"*, and no architectural rationales (*"because of Z"*). Style rules belong in `just lint`; structural improvements belong in dedicated refactoring specs.
