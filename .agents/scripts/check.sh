#!/usr/bin/env sh
# Description: Run full quality gate (typecheck, lint/format check, and server + browser tests).
# Usage: ./.agents/scripts/check.sh
# Dependencies: Node.js 24+, npm, Playwright Chromium browser installed.

set -eu

echo "==> Syncing SvelteKit and running svelte-check..."
npm run check

echo "==> Running Prettier and ESLint checks..."
npm run lint

echo "==> Running Vitest unit and browser component tests..."
npm test
