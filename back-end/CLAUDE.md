# CLAUDE.md — Finance Control API

Follow `AGENTS.md`. Architecture matches **Admin EID** (http / use-cases / database / common).

## Before any domain change

1. Read `contracts/agents/<domain>.agent_spec.yaml`
2. Read layer `AGENTS.md` for files you will touch
3. Read `contracts/security/security.contract.yaml`

## Agents in this project

- **finance-orchestrator-agent** — routes intents via LangGraph
- **finance-accounts-agent** — accounts bounded context
- **finance-health-agent** — health probes

## Key paths

- Composition: `src/http/http.module.ts`, `src/database/database.module.ts`
- Contracts: `contracts/`
- Agent runtime: `agents/`
- BDD: `test/bdd/features/`
- Harness: `pnpm harness`

## Schema rules

bigint `id` internal only · uuid v7 as public `id` · soft delete via `deleted_at`
