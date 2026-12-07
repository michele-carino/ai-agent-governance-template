Agisci come un Principal AI Engineer specializzato in architetture agentiche, governance AI e standardizzazione di repository (AGENTS.md / Agent Skills / Model Context Protocol).

### Contesto e Stato Attuale
Nel mio repository ho già posizionato alla root i file core (`AGENTS.md`, `CLAUDE.md`, `GUARDRAILS.md`), mentre il resto della mia AI governance è attualmente distribuito in file sparsi e non standardizzati all'interno della directory `.agents/`.

### Obiettivo
Analizzare la struttura attuale della mia directory `.agents/` (che ti fornirò di seguito) e progettare un **piano di refactoring completo, idiomatico e pronto all'esecuzione** per allinearla agli standard industriali più consolidati (Agentic AI Foundation / Progressive Disclosure).

### Linee Guida Architetturali da Applicare
1. **Separazione Always-On vs. On-Demand (Progressive Disclosure):**
   - `AGENTS.md` alla root deve restare un entrypoint snello (< 150 righe) con comandi eseguibili, architettura minima, vincoli rigidi e *breadcrumbs* (puntatori) verso `.agents/`.
   - Tutto il materiale pesante, procedurale o di dominio deve essere spostato in `.agents/` e caricato dagli agenti solo su necessità, evitando *context rot* e spreco di token.
2. **Struttura Target Standard per `.agents/`:**
   - `.agents/skills/<nome-skill>/SKILL.md` (+ eventuali script/asset locali): per workflow operativi, SOP, procedure multi-step, review o deploy. Ogni `SKILL.md` deve usare un frontmatter YAML standard (`name`, `description`) affinché l'agente legga solo i metadati all'avvio e carichi il corpo solo su attivazione.
   - `.agents/rules/` (o `specs/`): per vincoli granulari di dominio, contratti API, regole su DB/migrazioni o policy specifiche.
   - `.agents/mcp.json`: per la configurazione centralizzata dei server Model Context Protocol di progetto.
   - Gestione coerente di `GUARDRAILS.md` e `CLAUDE.md` (es. symlink verso `AGENTS.md` o delega esplicita per evitare duplicazioni e deriva tra agenti diversi).
3. **Deduplicazione e Pulizia:**
   - Rimuovere regole ridondanti già coperte da linter, formatter o type-checker del progetto.
   - Trasformare paragrafi narrativi lunghi in regole binarie concise con micro-esempi.

### Output Richiesto
Forniscimi il piano articolato in 4 sezioni:
1. **Albero Target (`tree`):** La nuova struttura esatta di root e `.agents/`.
2. **Tabella di Mappatura & Migrazione:** Per ogni file/cartella esistente, indica: *Sorgente -> Destinazione*, *Azione* (Sposta, Fonde, Converti in Skill, Elimina) e *Motivazione*.
3. **Aggiornamenti ai File Root (`AGENTS.md` / `GUARDRAILS.md` / `CLAUDE.md`):** Come ristrutturare i puntatori (*breadcrumbs*) e i riferimenti incrociati affinché gli agenti scoprano e usino correttamente le risorse in `.agents/`.
4. **Script / Comandi di Migrazione:** I comandi shell (`mkdir`, `git mv`, `ln -s`, ecc.) per eseguire il refactoring in sicurezza preservando la storia Git, più un template di esempio per convertire uno dei miei file attuali nel formato `SKILL.md` standard.

---
**Ecco la struttura attuale della mia directory `.agents/` (e il contenuto dei file chiave):**

.agents
├── ARCHITECTURE.md.dist
├── HARNESS.md
├── HUMANS.md
├── STACK.md.dist
├── TEMP.md
└── TEMP.md.dist
