# Database & Schema — Agent Guide

> **PostgreSQL 18** · Drizzle ORM · Clean Architecture persistence layer (Admin EID pattern).

## Estrutura

```
src/database/
├── schema/              # Drizzle tables (columns.ts helpers)
├── repositories/        # Abstract contracts
│   ├── types/           # Row types (sem bigint id)
│   └── drizzle/         # Drizzle implementations
├── seeds/
├── database.module.ts   # Composition root — provide/useClass
└── drizzle.service.ts
```

## Identificadores (obrigatório)

| Coluna | Tipo | Uso | Expor em API? |
|--------|------|-----|---------------|
| `id` | `bigint` identity (PK) | FKs entre tabelas | **Nunca** |
| `uuid` | `uuid` v7 (`uuidv7()`) | Identificador público | **Sim** — como `id` no JSON |

### Regras

1. **Contrato abstrato** em `repositories/*.repository.ts`; impl em `repositories/drizzle/`.
2. **DI:** `{ provide: XxxRepository, useClass: DrizzleXxxRepository }` em `database.module.ts`.
3. **Use cases** injetam contrato abstrato — nunca `DrizzleService` diretamente.
4. **FKs** → bigint `id`; nunca `uuid`.
5. **SELECT** explícito; tipos em `repositories/types/` sem bigint `id`.
6. **Soft delete:** `activeOnly()` em toda listagem.

### Helpers

```ts
// src/database/schema/columns.ts
tableId()
tablePublicUuid()
tableTimestamps()
```

## Nova tabela — checklist

1. Schema com helpers em `schema/columns.ts`
2. Contrato abstrato + `DrizzleXxxRepository`
3. Registrar em `database.module.ts`
4. Tipo row em `repositories/types/`
5. `pnpm db:generate` + `pnpm db:migrate`

## Proibido

- Expor bigint `id` em API, logs ou eventos
- Use case importando Drizzle diretamente
- FK apontando para `uuid`
- Listagem sem filtro soft delete
