# Generic Serve Command for Different Runtimes

## Problem Statement
The current `just serve` command is tightly coupled to the JavaScript Game of Life project implementation. Other project types (Python web apps, Rust services, etc.) cannot easily provide their own development servers with stack-specific configurations.

## Current Behavior
- `just serve` is implemented directly in `stack.just` for the JavaScript stack only
- Other tech stacks would need to override the entire `serve` implementation or create separate commands
- No consistent pattern for development servers across different project types

## Desired Behavior
- `serve` should be a generic command in the harness that can be overridden per tech stack
- Each stack should be able to provide its own `serve` implementation in `stack.just`
- Consistent interface across all project types (similar to `lint` and `test` commands)

## Proposed Solution
1. Add a default `serve` recipe in `justfile` that calls a stack-specific implementation (e.g., `@just serve-stack`)
2. Update `stack.just` template (`stack.just.dist`) to include a commented-out `serve` recipe with documentation
3. Document the pattern for stack-specific serve implementations in `.agents/rules/stack.md`
4. Update the existing JavaScript `serve` implementation to follow the new pattern

## Alternatives Considered
1. **Separate commands per stack** (e.g., `just serve-js`, `just serve-python`) - Rejected because it breaks consistency and discoverability
2. **Environment variable switches** - Rejected because it adds complexity for users
3. **Keep as-is** - Rejected because it limits extensibility for future stacks

## Acceptance Criteria
- [ ] `just serve` works for all tech stacks that implement it
- [ ] Each stack can override `serve` in its `stack.just` file
- [ ] Backward compatibility: existing JavaScript `serve` command continues to work
- [ ] Documentation updated in `.agents/rules/stack.md` and `just --list` shows `serve` as available command
- [ ] Template `stack.just.dist` includes example `serve` implementation

## Implementation Notes
- Need to update `justfile` to import `serve` from `stack.just` (similar to `lint` and `test`)
- Should