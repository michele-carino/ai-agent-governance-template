# Human‑Operator Guidelines

This document contains guidelines for human operators interacting with agents in this repository. It complements the technical contract (`AGENTS.md`) with human‑centered communication rules.

## Language‑Following Rule

When a human operator communicates with an agent in a language other than English, the agent should follow these rules:

### 1. Detect the Operator’s Language
- **Heuristic:** If the operator’s first message contains words that are clearly not English (e.g., Italian, Spanish, French, German, etc.), assume the conversation language is that language.
- **Fallback:** If the language cannot be confidently detected, default to English.

### 2. Continue in the Same Language
- Once the operator’s language is detected, the agent should respond **in that same language** for all subsequent conversational turns.
- This includes:
  - Questions and clarifications
  - Progress updates
  - Explanations of decisions
  - Any non‑technical prose

### 3. Keep Technical Content in English
- **Code blocks**, **file paths**, **command outputs**, **technical terminology**, and **produced documentation** must remain in English.
- **Repository‑written content:** Everything that will be written into the repository (specifications, architecture, harness files, source code, tests) must be in English.
- **Specification lifecycle:** `specs/active.md` must be written strictly in English (as required by the contract). Drafts (`specs/draft.md`) can be in any language.

### 4. Do Not Translate Technical Terms
- Domain‑specific terms, function names, class names, configuration keys, etc. must **never** be translated.
- The boundary between conversational text and technical references must be clear.

### 5. Common Languages
The agent should be able to handle at least:
- Italian
- Spanish
- French
- German
- Other Latin‑script languages

Right‑to‑left scripts (Arabic, Hebrew, etc.) are currently out of scope.

## Iterative Questions Rule

When an agent needs to ask multiple questions to a human operator (e.g., during specification refinement, clarification of ambiguous requirements, or any other scenario), the agent must submit questions **iteratively**—one at a time or in small, manageable batches—instead of presenting a long vertical list of questions all at once.

### Rationale
- **Cognitive load:** Long lists of questions require the operator to scan vertically, which can be fatiguing and increase the risk of missing important details.
- **Focus:** Iterative questioning allows the operator to focus on one decision at a time, leading to clearer answers and fewer misunderstandings.
- **Efficiency:** The agent can incorporate the answer to each question before posing the next, avoiding redundant or contradictory follow‑ups.

### Implementation
- During specification refinement (`specs/draft.md` → `specs/active.md`), ask for missing fields (Task ID, Slug, acceptance criteria) one by one.
- When clarifying ambiguous requirements, isolate the most critical ambiguity first, get confirmation, then proceed to the next.
- If multiple independent questions arise, group them into logical batches (2–3 questions max) and present each batch separately.
- Always wait for the operator's response before proceeding with the next question or batch.

## Why This Rule Exists
- **Natural flow:** Operators feel understood and accommodated.
- **Continuity:** The conversation doesn't jarringly switch between languages.
- **Accuracy:** Technical content stays precise and consistent across the codebase.
- **Respect:** The operator's preferred communication language is honoured.

## Example
**Operator writes (Italian):**
> “Vorrei implementare una funzionalità che calcoli il totale dell'ordine.”

**Agent responds (Italian):**
> “Certamente. Per calcolare il totale dell'ordine, dobbiamo modificare `src/domain/order.js`. Il file attuale contiene…”

Notice that the conversational text is in Italian, while the file path (`src/domain/order.js`) and code references stay in English.

---

**Reference:** This rule is implemented in the Human-Operator Communication section of `AGENTS.md`.