#!/usr/bin/env sh
# Description: Install npm dependencies, sync SvelteKit generated types, and create a local .env template if missing.
# Usage: ./.agents/scripts/setup-env.sh
# Dependencies: Node.js 24+, npm.

set -eu

echo "==> Installing dependencies..."
npm install

if [ ! -f .env ]; then
  echo "==> Creating local .env template..."
  cat << 'EOF' > .env
PUBLIC_API_URL="https://api-service-437273688250.us-central1.run.app"
PUBLIC_FRONTEND_URL="http://localhost:5173"
EOF
fi

echo "==> Syncing SvelteKit types..."
npx svelte-kit sync

echo "==> Environment ready."
