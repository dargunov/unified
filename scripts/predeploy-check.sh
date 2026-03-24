#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Node/npm"
node -v
npm -v

echo "==> Install"
npm_config_cache="$ROOT_DIR/.npm-cache" npm install

echo "==> Type check"
npx tsc --noEmit

echo "==> Build"
npm run build

echo "==> API smoke"
curl -sS "http://localhost:3000/api/morpho/position" | python3 -m json.tool

echo "Predeploy checks finished."
