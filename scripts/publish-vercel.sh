#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

REPO_URL="github.com/dargunov/v0-figma-setup-and-components.git"
GIT_DIR_PATH="$ROOT_DIR/gitmeta"
WORK_TREE_PATH="$ROOT_DIR"

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "Missing GITHUB_TOKEN"
  exit 1
fi

if [[ -z "${VERCEL_TOKEN:-}" ]]; then
  echo "Missing VERCEL_TOKEN"
  exit 1
fi

echo "==> Push code to GitHub"
git --git-dir="$GIT_DIR_PATH" --work-tree="$WORK_TREE_PATH" remote set-url origin "https://x-access-token:${GITHUB_TOKEN}@${REPO_URL}"
git --git-dir="$GIT_DIR_PATH" --work-tree="$WORK_TREE_PATH" push -u origin master

echo "==> Build verification"
npm_config_cache="$ROOT_DIR/.npm-cache" npm install
npx tsc --noEmit
npm run build

echo "==> Vercel preview deploy"
PREVIEW_URL="$(npm_config_cache="$ROOT_DIR/.npm-cache" npx vercel deploy --yes --token "$VERCEL_TOKEN")"
echo "Preview URL: $PREVIEW_URL"

echo "==> Vercel production deploy"
PROD_URL="$(npm_config_cache="$ROOT_DIR/.npm-cache" npx vercel deploy --prod --yes --token "$VERCEL_TOKEN")"
echo "Production URL: $PROD_URL"

echo "Publish complete."
