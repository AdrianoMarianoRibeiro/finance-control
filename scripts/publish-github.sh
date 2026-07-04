#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

GH_BIN="${GH_BIN:-gh}"

if ! command -v "$GH_BIN" >/dev/null 2>&1; then
  echo "GitHub CLI (gh) not found. Install it or set GH_BIN to the binary path."
  exit 1
fi

if ! "$GH_BIN" auth status >/dev/null 2>&1; then
  echo "Not authenticated. Run: gh auth login"
  exit 1
fi

REPO_NAME="${1:-finance-control}"

"$GH_BIN" repo create "$REPO_NAME" \
  --public \
  --source=. \
  --remote=origin \
  --push \
  --description "Personal finance control monorepo — NestJS API + React admin UI"

echo
echo "Repository published:"
"$GH_BIN" repo view "$REPO_NAME" --web 2>/dev/null || "$GH_BIN" repo view "$REPO_NAME"
