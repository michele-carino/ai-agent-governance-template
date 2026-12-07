# Verification Harness Design

## Conceptual Architecture
The verification harness separates concerns to remain stack-agnostic:

- **Public contract:** `justfile` defines available commands (`setup`, `check`, `lint`, `test`) and imports `stack.just` via `import 'stack.just'`
- **Stack implementation:** `stack.just` implements all recipes referenced in `justfile` that are not already defined there (primarily `lint` and `test`), plus any stack-specific recipes
- **Template:** `stack.just.dist` provides stub implementations for required recipes; copy to `stack.just` (git-ignored) and customize for your stack

## Stack Agnostic Design
- Multiple tech stacks can coexist (JavaScript, Python, Rust, etc.)
- Each stack provides its own `stack.just` implementation
- The public interface (`justfile`) remains stable across stacks
- Stack-specific details are documented in `.agents/STACK.md`

## Git Hooks Integration
- `pre-commit`: Runs `just lint` (fast static analysis)
- `pre-push`: Runs `just test` (full behavioral gate)
- Hooks are versioned in `.githooks/` for deterministic execution

## Stack Implementation Reference
See `.agents/STACK.md` for current implementation details:
- Technology stack in use
- File implementations (`stack.just`, `compose.yml`, `compose.stack.yml`, `.env.dist`)
- Setup instructions and daily workflow
- Stack-specific rules and constraints

## Agent Guidance
When implementing features, agents should:
1. Read `.agents/STACK.md` to understand the current implementation
2. Follow the stack-specific setup and execution patterns
3. Respect any stack-specific constraints documented in `.agents/STACK.md`