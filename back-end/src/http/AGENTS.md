# HTTP Layer — Agent Guide

> Adaptadores REST finos — sem regra de negócio (Admin EID pattern).

## Estrutura

```
src/http/
├── controllers/v1/<area>/
│   ├── <endpoint>.controller.ts
│   └── (docs inline ou *.docs.ts)
├── schemas/           # Zod — validação request
├── pipes/             # ZodValidationPipe
├── filters/           # HttpExceptionFilter
├── interceptors/      # LoggingInterceptor
└── http.module.ts     # Composition root — todos controllers + use cases
```

## Regras

1. **Controller fino:** delega para use case `execute()` — zero lógica de negócio.
2. **Uma rota por controller** (quando possível).
3. **Versionamento:** `@Controller('v1/accounts')`.
4. **Validação:** Zod em `schemas/` + `ZodValidationPipe`.
5. **Swagger:** decorators no controller ou arquivo `.docs.ts`.
6. **Registrar** controller + use case em `http.module.ts`.

## Nova rota — checklist

1. Use case em `src/use-cases/v1/<domain>/`
2. Controller em `src/http/controllers/v1/<domain>/`
3. Schema Zod se houver body/query
4. Registrar ambos em `http.module.ts`
5. Atualizar `contracts/openapi/` e `contracts/agents/*.agent_spec.yaml`

## Proibido

- Prisma/Drizzle no controller
- Regra de negócio no controller
- God class (>150 linhas)
