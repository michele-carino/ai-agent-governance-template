# Human Guardrails with Lock/Key System

## Problem Statement
Currently, there are no mechanisms to protect human operators from excessive AI interaction that could lead to fatigue, burnout, or reduced decision-making quality. The agent operates continuously without considering human well-being or sustainable interaction patterns. This could lead to poor decisions, errors, or health impacts from prolonged sessions.

## Current Behavior
- Agents interact with humans indefinitely without time limits or fatigue detection
- No safeguards exist to prevent marathon coding sessions that could impair judgment
- Humans can continue interacting regardless of time of day, session duration, or visible signs of fatigue in their communication
- The agent has no ability to enforce breaks or suggest stopping points for human safety

## Desired Behavior
- Agents can detect potential human fatigue based on interaction patterns (response time, typing patterns, time of day)
- Agents track total interaction time per session and enforce reasonable limits
- When limits are approached or fatigue is detected, agents can generate a cryptographic lock/key that only they know
- The lock/key system prevents humans from bypassing guardrails without explicit agent-generated authorization
- Agents can temporarily block further interaction until adequate rest is taken or the lock is properly validated

## Proposed Solution
1. **Fatigue Detection System**:
   - Track session duration (start time, elapsed time)
   - Monitor interaction patterns (time between human responses, typing speed indicators if available)
   - Consider time of day (late-night sessions flagged as higher risk)
   - Simple heuristic: >X hours continuous interaction triggers warning, >Y hours triggers block

2. **Lock/Key Generation Mechanism**:
   - When guardrail conditions are met, agent generates a cryptographic lock
   - Lock = HMAC-SHA256(session_data + timestamp + secret_salt, agent_secret_key)
   - Agent_secret_key: known only to agent (derived from environment or generated per session)
   - The lock is presented to human as a challenge: "To continue, you must provide the unlock code: [partial_hash]"
   - Full validation requires agent to recompute hash with its secret

3. **Guardrail Enforcement**:
   - **Warning Phase**: Agent warns human approaching limits, suggests break
   - **Block Phase**: If continues, agent presents lock challenge
   - **Validation**: Human must provide correct unlock code (which only agent can verify)
   - **Cool-off**: After block, minimum break period enforced before resumption

4. **Implementation Architecture**:
   - Add guardrail state tracking to agent session management
   - Integrate with `AGENTS.md` workflow (pre-flight checks include guardrail status)
   - Extend `.agents/rules/human-communication.md` with guardrail policies and detection rules
   - Create `.agents/guardrails.json` configuration (time limits, detection parameters)
   - Cryptographic functions using standard libraries (Node.js crypto, Python hashlib, etc.)

5. **Example Workflow**:
   ```
   Human: [after 3 hours of continuous interaction]
   Agent: "I've noticed we've been working for 3 hours. For your wellbeing, I recommend a break. 
           If you need to continue urgently, please provide unlock code: 7f3a..."
   
   Human: "I need to finish this."
   Agent: "To continue, you must solve: 7f3a + [current_time_in_seconds] = ?"
           [Agent computes: HMAC("7f3a" + timestamp, secret) = "d8c1..."]
   
   Human: "d8c1..." [incorrect guess]
   Agent: "That's incorrect. Let's resume after a 30-minute break."
   ```

## Alternatives Considered
1. **Simple Timeout Only**: Just stop after X hours - too rigid, no override for emergencies
2. **Human Self-Assessment**: Ask human "Are you tired?" - unreliable, humans often underestimate fatigue
3. **External Monitoring**: Use system idle time or biometrics - complex, privacy concerns, not portable
4. **No Override Possible**: Complete block with no bypass - unsafe for critical work emergencies

## Acceptance Criteria
- [ ] Agent tracks session duration and interaction patterns
- [ ] Configurable time limits in `.agents/guardrails.json` (default: 2hr warning, 3hr block)
- [ ] Cryptographic lock generation using HMAC with agent-only secret
- [ ] Lock challenge presentation when guardrails triggered
- [ ] Validation mechanism that only agent can perform
- [ ] Integration with `AGENTS.md` workflow (guardrail check before execution steps)
- [ ] Documentation in `.agents/rules/human-communication.md` explaining guardrail behavior to operators
- [ ] Backward compatibility: existing workflows work unchanged until limits reached

## Implementation Notes
- **Secret Management**: Agent secret must be ephemeral (per session) or securely stored
- **Stateless Validation**: Lock validation should not require persistent state between agent restarts
- **Privacy**: No personal data collection, only interaction metadata
- **Configurability**: Allow project-specific guardrail parameters
- **Testing**: Simulate long sessions to trigger guardrails
- **Cryptography**: Use standard libraries, avoid custom crypto implementations
- **Fallback**: If crypto unavailable, fallback to simpler time-based lock

## Impact
- **Files affected:** `AGENTS.md`, `.agents/rules/human-communication.md`, new `.agents/guardrails.json`, agent implementation code
- **Dependencies:** Cryptographic library (already available in most stacks)
- **Backward compatibility:** Partial - new behavior activates only when limits exceeded

## Priority
**Medium-High** - Protects human wellbeing but adds complexity to agent-human interaction. Important for ethical AI use and sustainable development practices.