# Use Cases — Agent Guide

> Orquestração de negócio — framework-agnostic exceto `@Injectable()` (Admin EID pattern).

## Estrutura

```
src/use-cases/
├── v1/<domain>/
│   ├── <name>.use-case.ts
│   └── <name>.use-case.spec.ts
├── mappers/v1/        # Entity/row → DTO
└── errors/            # Erros de domínio (quando necessário)
```

## Regras

1. **Um fluxo por classe** — método `execute(input): Promise<output>`.
2. **Tipos explícitos:** `XxxUseCaseRequest` / `XxxUseCaseResponse`.
3. **Dependências:** contratos abstratos (`AccountsRepository`) — nunca Drizzle.
4. **Mappers:** transformação row → DTO em `mappers/v1/`, não inline se >5 linhas.
5. **Eventos Hermes:** emitir de use cases via `EventEmitter2`.
6. **Testes:** co-localizados `*.use-case.spec.ts` com fake de repositório.
7. **Max ~150 linhas** — dividir se maior.

## Agent contract

Antes de editar um domínio, ler `contracts/agents/<domain>.agent_spec.yaml`.

## Proibido

- Importar `DrizzleService` ou tabelas Drizzle
- Importar controllers ou schemas HTTP
- Expor bigint `id` — mapper retorna `uuid` como `id`
