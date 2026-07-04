# Finance Control API — Agent Guide

> **Clean Architecture (Admin EID pattern)** + **agent-native contracts** (specs, BDD, MCP, LangGraph).

## Stack

NestJS 11 · Fastify 5 · Drizzle ORM · **PostgreSQL 18** · pnpm · Vitest · Cucumber BDD · LangGraph · LangChain

## Arquitetura (Admin EID)

```
src/
├── http/              # Controllers, schemas, pipes, filters
├── use-cases/         # Orquestração — execute()
├── database/          # Contratos + Drizzle + schema
└── common/            # Env, Hermes events

contracts/             # Fonte de verdade para agentes
agents/                # LangGraph, MCP, Cards, RAG, Memory, A2A
test/harness/          # Gate do agente (pnpm harness)
.specs/                # Memória do projeto (STATE.md)
```

| Camada | AGENTS.md |
|--------|-----------|
| HTTP | `src/http/AGENTS.md` |
| Use cases | `src/use-cases/AGENTS.md` |
| Database | `src/database/AGENTS.md` |
| Common | `src/common/AGENTS.md` |
| Schema | `docs/schema-conventions.md` |

## Agentes da aplicação

| Agente | Card | Spec | Domínio |
|--------|------|------|---------|
| **finance-orchestrator-agent** | `agents/cards/finance-orchestrator.card.json` | `contracts/agents/orchestrator.agent_spec.yaml` | Roteamento LangGraph |
| **finance-accounts-agent** | `agents/cards/finance-accounts.card.json` | `contracts/agents/accounts.agent_spec.yaml` | Contas |
| **finance-health-agent** | `agents/cards/finance-health.card.json` | `contracts/agents/health.agent_spec.yaml` | Health |
| **business-analyst-po** | `agents/cards/business-analyst-po.card.json` | `contracts/agents/business-analyst-po.agent_spec.yaml` | Planning |
| **software-architect** | `agents/cards/software-architect.card.json` | `contracts/agents/software-architect.agent_spec.yaml` | Planning |
| **ux-ui-designer** | `agents/cards/ux-ui-designer.card.json` | `contracts/agents/ux-ui-designer.agent_spec.yaml` | Experience |
| **backend-developer** | `agents/cards/backend-developer.card.json` | `contracts/agents/backend-developer.agent_spec.yaml` | Engineering |
| **frontend-developer** | `agents/cards/frontend-developer.card.json` | `contracts/agents/frontend-developer.agent_spec.yaml` | Engineering |
| **qa-engineer** | `agents/cards/qa-engineer.card.json` | `contracts/agents/qa-engineer.agent_spec.yaml` | Quality |
| **code-reviewer** | `agents/cards/code-reviewer.card.json` | `contracts/agents/code-reviewer.agent_spec.yaml` | Quality |

## Núcleos de agentes (task routing)

| Categoria | Agentes |
|-----------|---------|
| **Planning** | business-analyst-po, software-architect |
| **Experience** | ux-ui-designer |
| **Engineering** | backend-developer, frontend-developer |
| **Quality** | qa-engineer, code-reviewer |

Task submission: `POST /v1/tasks` or MCP `submit_task` → `classify-task.ts` → LangGraph node.

## Contratos (obrigatório antes de editar)

| Contrato | Path |
|----------|------|
| Agent spec | `contracts/agents/*.agent_spec.yaml` |
| Tools (MCP) | `contracts/tools/tools.contract.yaml` |
| Security | `contracts/security/security.contract.yaml` |
| OpenAPI | `contracts/openapi/` |

## Schema (obrigatório)

| Coluna | Uso |
|--------|-----|
| `id` bigint | PK interna, FKs — **nunca** expor |
| `uuid` uuid v7 | Identificador público — JSON `id` |
| `created_at` / `updated_at` / `deleted_at` | Timestamps + soft delete |

## O que NÃO fazer

- Não usar `src/modules/` ou `src/platform/` (legado vertical slice)
- Não importar Drizzle em use cases — injetar contrato abstrato
- Não criar god classes (>150 linhas no use case)
- Não expor bigint `id` em API/logs
- Não omitir filtro soft delete em listagens
- Não editar domínio sem ler `agent_spec.yaml`

## Fluxo para nova feature

1. Ler `contracts/agents/<module>.agent_spec.yaml`
2. Escrever BDD em `test/bdd/features/`
3. Contrato abstrato + impl Drizzle em `database/`
4. Use case + mapper em `use-cases/`
5. Controller + schema em `http/`
6. Registrar em `http.module.ts` + `database.module.ts`
7. Atualizar OpenAPI, tools contract, agent card
8. `pnpm db:generate` + `pnpm db:migrate` se schema mudou
9. `pnpm test` + `pnpm test:e2e` + `pnpm harness`

## Comandos

```bash
./scripts/setup.sh
docker compose --env-file .env -f docker/docker-compose.yml up -d
pnpm db:migrate && pnpm db:seed
pnpm start:dev
pnpm test && pnpm test:e2e && pnpm harness
pnpm agents:graph submit_task "Implement finance CRUD API"
```

## Orquestração

- **LangGraph:** `agents/orchestration/graph.ts`
- **Classify:** `agents/orchestration/classify-task.ts`
- **MCP:** `agents/mcp/register-tools.ts`
- **A2A:** `agents/a2a/protocol.yaml`
- **RAG:** `agents/rag/index.manifest.yaml`
- **Memória:** `agents/memory/config.yaml`
