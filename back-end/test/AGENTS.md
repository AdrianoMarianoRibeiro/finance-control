# Test — Agent Guide

```
test/
├── harness/           # pnpm harness — gate agente
├── bdd/               # BDD specs + features/
├── e2e/               # E2E Fastify inject
├── repositories/      # In-memory fakes
└── helpers/
```

## Regras

- Unit tests co-localizados em `src/use-cases/**/*.spec.ts`
- BDD features em `test/bdd/features/`
- Fakes em `test/repositories/` — nunca importar de `src/`
- E2E via `app.inject()` (Fastify)

## Harness

Valida: camadas Clean Architecture, contratos, agent cards, AGENTS.md, lint, unit tests.

```bash
pnpm harness
```
