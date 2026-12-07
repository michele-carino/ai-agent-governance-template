# Versioning .env Files for Project-Specific Configuration

## Problem Statement
The current practice of keeping `.env` files in `.gitignore` works for generic templates but fails for specific projects. When deriving from a template to create a concrete project, project-specific configuration (ports, URLs, feature flags) should be versioned alongside code, but currently isn't.

## Current Behavior
- `.env.dist` is a template with example values (UID=1000, GID=1000)
- `.env` is created from `.env.dist` but kept in `.gitignore`
- Each developer must create their own `.env` file with potentially inconsistent values
- Project-specific configuration (e.g., PORT=3000) is not versioned
- No clear separation between project settings and personal settings

## Desired Behavior
- Project-specific configuration is versioned in Git
- Personal/developer-specific settings are kept separate and not committed
- Clear distinction between template repositories and specific projects
- Consistent environment configuration across team members and deployments

## Proposed Solution
Differentiate between template repositories and specific projects:

1. **For template repositories** (current practice):
   - Keep `.env` in `.gitignore`
   - Use `.env.dist` as template only

2. **For derived/specific projects**:
   - Commit `.env` with project-specific values
   - Use `.env.local` for developer-specific overrides (in `.gitignore`)
   - Document in `README.md` which values should be customized

3. **Example structure for Game of Life project**:
   - `.env` (committed): `PORT=3000`, `HOST=127.0.0.1`, `LIVE_RELOAD=true`
   - `.env.local` (not committed): `UID=1001`, `GID=1001` (developer-specific)

4. **Implementation steps**:
   - Update `.gitignore` to exclude `.env.local` instead of `.env`
   - Create documentation for the pattern
   - Update agent behavior to handle both cases

## Alternatives Considered
1. **Keep current practice** - Rejected because it doesn't version project-specific config
2. **Multiple .env files** (`.env.production`, `.env.development`) - Considered but adds complexity
3. **Configuration in code** - Rejected because it mixes configuration with logic and lacks environment-specific values

## Acceptance Criteria
- [ ] Clear distinction between template and project repository practices
- [ ] Project-specific `.env` files can be committed when appropriate
- [ ] `.env.local` pattern established for personal overrides
- [ ] Documentation updated in `README.md` or `.agents/STACK.md`
- [ ] Backward compatibility: template repositories continue to work as before

## Implementation Notes
- Need to update `.gitignore` patterns
- May need to update `just setup` command to handle both cases
- Should consider how to migrate existing projects
- Documentation should explain when to use which approach

## Impact
- **Files affected:** `.gitignore`, `README.md`, `.agents/STACK.md`, `justfile` (setup command)
- **Dependencies:** None
- **Backward compatibility:** Yes - template repositories unchanged, projects can adopt new pattern

## Priority
Medium - Improves project configuration management but not critical for basic functionality