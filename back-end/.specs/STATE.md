# Finance Control API — Project State

## Decisions

| ID | Decision | Rationale |
|----|----------|-----------|
| AD-001 | NestJS + **Fastify** | Performance, align with Admin EID |
| AD-002 | **Drizzle ORM** + schema in TypeScript | Agent-readable schema |
| AD-003 | **Clean Architecture horizontal layers** | Align with Admin EID — http / use-cases / database / common |
| AD-004 | **Abstract repositories** + Drizzle impl | Testability, swap persistence |
| AD-005 | **HttpModule + DatabaseModule** composition roots | Single registry like Admin EID |
| AD-006 | **contracts/** as source of truth | agent_spec, security, tools, OpenAPI |
| AD-007 | BDD in `test/bdd/features/` | Spec-driven acceptance |
| AD-008 | **Hermes** = EventEmitter typed events | Side effects without cross-domain imports |
| AD-009 | CI: `develop` → staging, `main` → production | GitHub Actions |
| AD-010 | **3 domain agents** + orchestrator | LangGraph, MCP, A2A, RAG, Memory |
| AD-011 | **PostgreSQL 18** | Stack padrão dev/CI/Docker |
| AD-012 | **bigint `id` + uuid v7 público** | FKs bigint; API uuid como `id` |
| AD-013 | **Soft delete** (`deleted_at`) | Todas as tabelas |

## Agents

| Agent | Role |
|-------|------|
| finance-orchestrator-agent | LangGraph router |
| finance-accounts-agent | Accounts domain |
| finance-health-agent | Health / infra |

## Handoff

_Last updated: Admin EID architecture migration + agent infrastructure_

- [x] Clean Architecture layers (http, use-cases, database, common)
- [x] Abstract AccountsRepository + DrizzleAccountsRepository
- [x] HttpModule composition root
- [x] 3 agent cards + agent_specs + MCP + A2A + RAG + Memory
- [x] LangGraph orchestration
- [x] Harness validates layers + contracts
- [ ] Run migration in target environment
- [ ] Auth module (`common/auth`) when needed
