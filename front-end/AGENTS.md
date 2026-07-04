# Front-end (AGENTS)

Vite + React 19 + TypeScript + Tailwind CSS SPA for Finance Control. Package: `@finance-control/front-end`.

## Layout (Clean Architecture)

- `src/domain/finance/` — entities and `FinanceRepository` port
- `src/application/finance/` — use cases (list/create/update/delete/mark paid/unpaid)
- `src/infrastructure/http/` — REST client and `FinanceHttpRepository` (`/v1/finances`)
- `src/presentation/i18n/` — locale context (`en`, `pt-BR`), `useTranslation()`, language switcher
- `src/presentation/` — UI components, hooks, styles
- `src/app/` — composition root (`providers.tsx`), router, entry

## Commands

From repo root: `pnpm dev:front`, `pnpm build:front`, `pnpm test:front`.

## Configuration

Copy `.env.example` to `.env` and set `VITE_API_URL` (default `http://localhost:3344`).

## API contract

Matches back-end `FinanceDto`: snake_case JSON, list `{ items }`, single `{ item }`.
