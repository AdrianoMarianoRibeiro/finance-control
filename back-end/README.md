# Finance Control API

API de controle financeiro — **Clean Architecture (Admin EID)** + **agent-native** (contratos, BDD, MCP, LangGraph).

## Arquitetura

```
src/http/ · src/use-cases/ · src/database/ · src/common/
contracts/ · agents/ · test/harness/
```

## Agentes

| Agente | Domínio |
|--------|---------|
| finance-orchestrator-agent | LangGraph router |
| finance-accounts-agent | Contas |
| finance-health-agent | Health |

Ver [agents/AGENTS.md](agents/AGENTS.md) e [AGENTS.md](AGENTS.md).

## Schema

bigint `id` (interno) · uuid v7 (público) · soft delete

- [docs/schema-conventions.md](docs/schema-conventions.md)
- [src/database/AGENTS.md](src/database/AGENTS.md)

## Quick start

```bash
./scripts/setup.sh
cp .env.example .env
docker compose --env-file .env -f docker/docker-compose.yml up -d
pnpm db:migrate
pnpm db:seed
pnpm start:dev
```

- API: http://localhost:3344
- Docs: http://localhost:3344/api/docs

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm start:dev` | Dev server |
| `pnpm db:migrate` | Apply migrations (Drizzle ORM migrator) |
| `pnpm db:up` | Upgrade migration folder format (drizzle-kit) |
| `pnpm db:seed` | Seed accounts |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | E2E |
| `pnpm test:bdd` | BDD |
| `pnpm harness` | Agent gate |
| `pnpm agents:graph` | LangGraph orchestration |

## Docs

- [AGENTS.md](AGENTS.md) · [CLAUDE.md](CLAUDE.md) · [.specs/STATE.md](.specs/STATE.md)
