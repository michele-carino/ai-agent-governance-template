# Update Node.js Version in Docker Container

## Problem
The current Docker container uses `node:18-alpine`, but some npm packages (e.g., `brace-expansion@5.1.2`, `eslint-visitor-keys@5.0.1`) require Node.js 20 or higher. This causes `npm warn EBADENGINE` warnings during linting and testing.

## Suggestion
Update the Node.js version in `compose.yml` to a more recent version that satisfies package engine requirements:

1. Change from `node:18-alpine` to `node:20-alpine` or `node:22-alpine`
2. Verify that all dependencies are compatible with the new version
3. Update `.agents/rules/stack.md` documentation to reflect the new Node.js version

## Benefits
- Eliminates engine compatibility warnings
- Ensures packages run on supported Node.js versions
- Better security and performance with newer Node.js releases
- Future-proofs the stack

## Implementation Considerations
- Test that ESLint, Jest, and other tools still work with newer Node.js
- Check for breaking changes in Node.js APIs (if any)
- Update any version-specific configurations
- Consider using LTS (Long Term Support) version for stability