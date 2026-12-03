# Exclude .gitignore from Modified File Counting

## Problem Statement
The agent operational contract (Section 3.3) counts all modified files when determining scope expansion limits. Configuration files like `.gitignore` and `.env` (when created from `.env.dist`) are counted as "adjacent source files" even though they don't affect business logic, potentially triggering unnecessary scope expansion checkpoints.

## Current Behavior
- All modified files are counted toward scope expansion limits
- `.gitignore` changes count as "adjacent source files" 
- `.env` files created from `.env.dist` count toward file limits
- Agents must declare scope expansion for trivial configuration changes

## Desired Behavior
- Configuration files should be excluded from "adjacent source file" counting
- `.gitignore`, `.env` (from template), and similar config files should be treated as "mechanical files"
- Agents should not need scope expansion approval for configuration-only changes

## Proposed Solution
1. Update agent rules in `AGENTS.md` Section 3.3 to exclude certain file types from "adjacent source file" counting:
   - `.gitignore` files
   - `.env` files (when created from `.env.dist`)
   - Other configuration/template files (`.dist` files, `.example` files)
2. Treat these as "mechanical files" similar to barrel exports (`__init__.py`, `index.ts`) and lockfiles
3. Update scope expansion rules to explicitly list excluded file types

## Alternatives Considered
1. **Increase scope cap** - Rejected because it doesn't address the root cause and reduces precision
2. **Case-by-case exceptions** - Rejected because it adds complexity and inconsistency
3. **Separate configuration file category** - Considered but rejected in favor of existing "mechanical files" category

## Acceptance Criteria
- [ ] `AGENTS.md` updated with clear exclusion rules for configuration files
- [ ] `.gitignore` changes don't trigger scope expansion checkpoints
- [ ] `.env` files created from `.env.dist` don't count toward file limits
- [ ] Backward compatibility: existing rules still apply to source code files
- [ ] Documentation clear about which file types are excluded

## Implementation Notes
- Need to update `AGENTS.md` Section 3.3 (Scope expansion rules)
- Should also update Section 3.1 (Pre-flight & scope declaration) if needed
- Consider creating a definitive list of excluded file patterns
- Ensure agents can still modify these files when necessary

## Impact
- **Files affected:** `AGENTS.md` (agent operational contract)
- **Dependencies:** None
- **Backward compatibility:** Yes - only relaxes restrictions, doesn't add new ones

## Priority
Medium - Improves agent efficiency and reduces unnecessary checkpoints, but not critical for functionality