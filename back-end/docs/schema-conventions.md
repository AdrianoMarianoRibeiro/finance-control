# Convenções de schema — Finance Control API

Documento de referência para **agentes** e desenvolvedores. Detalhe técnico em [`src/database/AGENTS.md`](../src/database/AGENTS.md).

## Banco

- **PostgreSQL 18**
- ORM: **Drizzle** (`src/database/schema/`)

## Padrão de toda tabela

```text
id          bigint        PK, identity     → só FKs internas
uuid        uuid          unique, uuidv7()  → identificador público (API)
...         colunas de negócio ...
created_at  timestamptz   default now()
updated_at  timestamptz   default now()
deleted_at  timestamptz   default null     → soft delete
```

## API vs banco

| Camada | Campo | Valor |
|--------|-------|-------|
| JSON response | `id` | string UUID v7 |
| Banco (PK interna) | `id` | bigint — **nunca retornar** |
| Banco (público) | `uuid` | uuid v7 |
| Relacionamentos | `parent_id` | bigint → `parents.id` |

## Soft delete

- Registro ativo: `deleted_at IS NULL`
- Helper: `activeOnly(table.deletedAt)` em `src/database/soft-delete.ts`
- Remoção lógica: preencher `deleted_at`, não apagar linha

## Fluxo para agentes

1. Ler este doc + `src/database/AGENTS.md`
2. Ao criar tabela: copiar helpers de `src/database/schema/columns.ts`
3. Contrato abstrato + impl Drizzle; registrar em `database.module.ts`
4. Use case + mapper; controller em `http/`
5. Atualizar OpenAPI: `id` format uuid
6. Gerar migration: `pnpm db:generate && pnpm db:migrate`

## Decisões relacionadas

Ver `.specs/STATE.md`: **AD-011**, **AD-012**, **AD-013**
