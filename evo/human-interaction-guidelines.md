# Human Interaction Guidelines for Agents

## Problem Statement
The current `AGENTS.md` focuses on technical workflows but lacks guidance on how agents should interact with humans during development. This leads to inconsistent communication patterns, inefficient question-asking, and poor handling of tangential feedback.

## Current Behavior
- Agents sometimes ask multiple questions at once, overwhelming users
- Tangential feedback from users is handled inconsistently (sometimes ignored, sometimes derails current work)
- No clear protocol for when to create evolution suggestions vs. implement immediately
- Communication style varies between agents
- No guidance on context switching or handling interruptions

## Desired Behavior
- Consistent, efficient communication between agents and humans
- Clear protocols for question-asking (one question at a time)
- Systematic handling of tangential feedback (create evolution suggestions)
- Professional communication style that balances conciseness and completeness
- Effective context switching and task resumption

## Proposed Solution
Create a `HUMAN_INTERACTION.md` file (or section in `AGENTS.md`) with comprehensive guidelines:

1. **Question Asking Protocol**:
   - Ask one question at a time, wait for answer before asking next
   - Don't present blocks of multiple questions
   - Clarify ambiguities iteratively

2. **Tangential Feedback Handling**:
   - When users provide feedback unrelated to current task, create evolution suggestion in `evo/` directory
   - Acknowledge receipt: "Noted, created evolution suggestion: evo/..."
   - Continue with current task unless user explicitly changes focus

3. **Communication Style**:
   - Concise but complete - provide necessary context without verbosity
   - Technical but accessible - explain technical concepts when needed
   - Proactive but not presumptuous - suggest next steps without assuming

4. **Context Switching**:
   - Handle interruptions gracefully, note current state
   - Resume previous work efficiently when returning
   - Ask for clarification vs. making assumptions based on risk/impact

5. **Integration with AGENTS.md**:
   - Link from `AGENTS.md` to these guidelines
   - Reference in agent operational contract

## Alternatives Considered
1. **No guidelines** - Rejected because it leads to inconsistent user experience
2. **Built into agent instructions** - Considered but rejected in favor of separate, maintainable file
3. **External documentation** - Rejected because it should be part of the project for consistency

## Acceptance Criteria
- [ ] `HUMAN_INTERACTION.md` file created with comprehensive guidelines
- [ ] `AGENTS.md` updated to reference the human interaction guidelines
- [ ] Agents follow question-asking protocol (one question at a time)
- [ ] Tangential feedback consistently creates evolution suggestions
- [ ] Communication style is consistent across agent interactions

## Implementation Notes
- File should be placed in project root for easy reference
- Guidelines should be practical and actionable, not theoretical
- Should include examples of good and bad interactions
- May need periodic updates based on experience

## Impact
- **Files affected:** New `HUMAN_INTERACTION.md` file, updates to `AGENTS.md`
- **Dependencies:** None
- **Backward compatibility:** Yes - adds guidelines without breaking existing workflows

## Priority
High - Improves collaboration efficiency and user experience significantly