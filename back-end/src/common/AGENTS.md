# Common — Agent Guide

> Infraestrutura transversal compartilhada (Admin EID pattern).

## Estrutura

```
src/common/
├── env/       # Zod env schema + EnvService (global)
└── events/    # Hermes — EventEmitter2 tipado
```

## Env

- Validar com Zod em boot
- Usar `EnvService.get('KEY')` — nunca `process.env` direto no app

## Hermes (eventos)

- Nomes: `recurso.ação` (ex: `accounts.listed`)
- Payloads tipados em `hermes.events.ts`
- Emitir de **use cases**, não de controllers

## Futuro (quando necessário)

- `common/auth/` — JWT, guards
- `common/casl/` — autorização
- `common/redis/` — cache, stores

## Proibido

- Regra de negócio em `common/`
- Importar use cases de `common/`
