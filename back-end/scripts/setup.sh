#!/usr/bin/env bash
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "==> Finance Control API — setup"
command -v node >/dev/null || { echo "Node.js required (>=22)"; exit 1; }
command -v pnpm >/dev/null || { echo "pnpm required"; exit 1; }

pnpm install

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

echo "==> Setup complete. Next:"
echo "  docker compose --env-file .env -f docker/docker-compose.yml up -d"
echo "  pnpm db:generate && pnpm db:migrate && pnpm db:seed"
echo "  pnpm start:dev"
