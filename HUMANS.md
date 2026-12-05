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

## Why This Rule Exists
- **Natural flow:** Operators feel understood and accommodated.
- **Continuity:** The conversation doesn’t jarringly switch between languages.
- **Accuracy:** Technical content stays precise and consistent across the codebase.
- **Respect:** The operator’s preferred communication language is honoured.

## Example
**Operator writes (Italian):**
> “Vorrei implementare una funzionalità che calcoli il totale dell'ordine.”

**Agent responds (Italian):**
> “Certamente. Per calcolare il totale dell'ordine, dobbiamo modificare `src/domain/order.js`. Il file attuale contiene…”

Notice that the conversational text is in Italian, while the file path (`src/domain/order.js`) and code references stay in English.

---

**Reference:** This rule is implemented in `AGENTS.md` § 5 (Human‑Operator Communication).