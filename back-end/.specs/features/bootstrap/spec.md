# REQ-BOOT-001 — Finance Control API bootstrap

## Acceptance criteria

- WHEN the API starts THEN it SHALL listen on `APP_PORT` (default 3344) with Fastify
- WHEN `GET /v1/health` THEN the API SHALL return 200 with database check
- WHEN `GET /v1/accounts` THEN the API SHALL return `{ items: Account[] }`
- WHEN schema changes THEN `pnpm db:generate` + `pnpm db:migrate` SHALL apply migrations
- WHEN agent runs `pnpm harness` THEN lint + unit tests + contracts SHALL pass

## Assumptions

- PostgreSQL available for E2E/CI
- BDD runs against running app context via Fastify `inject`
- Deploy steps are placeholders until infra is configured
