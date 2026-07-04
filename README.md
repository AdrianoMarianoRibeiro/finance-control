# Finance Control

Monorepo for personal finance management.

```
finance-control/
├── back-end/     NestJS + Fastify + Drizzle + PostgreSQL 18
└── front-end/    React + Clean Architecture
```

## Quick start

```bash
pnpm install
cp back-end/.env.example back-end/.env
docker compose --env-file back-end/.env -f back-end/docker/docker-compose.yml up -d postgres
pnpm db:migrate
pnpm db:seed
pnpm dev:back    # http://localhost:3344
pnpm dev:front   # http://localhost:5173
```

## Docs

- [back-end/AGENTS.md](back-end/AGENTS.md) — API agent guide
- [front-end/AGENTS.md](front-end/AGENTS.md) — UI agent guide
