# Integration Tests and Health Checks for Docker Services

## Problem Statement
Current testing in the verification harness focuses only on unit tests. There's no verification that Docker services actually work correctly when deployed, leading to potential deployment issues and reduced confidence in service health.

## Current Behavior
- Only unit tests exist (Jest tests for JavaScript code)
- No verification that Docker containers start correctly
- No health checks for HTTP servers or services
- No integration testing between services
- Development server functionality not automatically verified

## Desired Behavior
- Comprehensive test suite covering unit, integration, and health checks
- Automated verification that Docker services are healthy and responsive
- Integration tests that verify service interactions work correctly
- Health check scripts that can be used in CI/CD pipelines

## Proposed Solution
1. **Health check scripts** for Docker services (e.g., `curl` HTTP endpoints, WebSocket connections)
2. **Integration test suite** that:
   - Starts services via Docker Compose
   - Verifies they respond to requests
   - Tests API endpoints (if any)
   - Cleans up after tests
3. **Test categories**:
   - Unit tests (existing Jest tests)
   - Integration tests (new, for service interactions)
   - End-to-end tests (optional, for complete workflows)
4. **Example implementations**:
   - Test that `just serve` serves `index.html` on port 3000
   - Test that live reload WebSocket connects
   - Test that file changes trigger reload notifications

## Alternatives Considered
1. **Manual testing only** - Rejected because it's not reproducible and error-prone
2. **External monitoring tools** - Rejected because they add complexity and external dependencies
3. **Only unit tests** - Rejected because they don't verify integration and deployment correctness

## Acceptance Criteria
- [ ] Health check scripts exist for all Docker services (js-lint, js-test, js-serve)
- [ ] Integration tests verify that `just serve` serves content correctly
- [ ] Integration tests verify WebSocket live reload functionality
- [ ] Tests run automatically as part of `just test` or new `just integration-test` command
- [ ] Test cleanup ensures no leftover containers or resources

## Implementation Notes
- Need to add integration test framework (could extend Jest or use separate tool)
- Docker Compose test configuration may be needed
- Health checks should be lightweight and fast
- Consider using `docker compose run` for test isolation

## Impact
- **Files affected:** `stack.just`, `compose.stack.yml`, test configuration files, possibly `justfile`
- **Dependencies:** May need additional testing libraries or tools
- **Backward compatibility:** Yes - existing unit tests continue to work

## Priority
Medium - Improves reliability and catches integration issues early, but not blocking for basic functionality