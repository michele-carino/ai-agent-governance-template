# Continue Conversation in User's Language

## Problem
Although project documentation (specs, architecture, harness) is written in English, when a user communicates with the agent in another language (e.g., Italian), the agent may switch to English for technical responses. This creates a disjointed conversation experience.

## Suggestion
Implement a language-following rule for agent communication:

1. **Detect user language:** When the user writes in a non-English language, note the language used.
2. **Continue in same language:** For all subsequent conversational turns (questions, clarifications, progress updates), respond in the same language the user used.
3. **Technical content remains English:** Code, file paths, command outputs, and technical terminology stay in English (as they appear in the codebase).
4. **Specifications stay English:** `specs/active.md` must remain in English per the contract, but the conversation about it can be in the user's language.

## Benefits
- More natural, continuous conversation flow
- User feels understood and accommodated
- Maintains technical accuracy (English for code/documentation)
- Respects user's preferred communication language

## Implementation Considerations
- Language detection heuristic (simple: if first message contains non-English words, assume that language)
- Clear boundary: conversational text vs. technical references
- No impact on specification lifecycle (drafts can be in any language, but active specs must be English)
- Agent should be able to handle common languages (Italian, Spanish, French, etc.)