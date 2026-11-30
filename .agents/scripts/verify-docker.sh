#!/usr/bin/env sh
# Description: Build the production Node 24 Alpine Docker image locally to verify container packaging before Cloud Run release.
# Usage: ./.agents/scripts/verify-docker.sh
# Dependencies: Docker CLI.

set -eu

echo "==> Running quality gate before Docker build..."
./.agents/scripts/check.sh

echo "==> Building id-dealer-app Docker image..."
docker build -t id-dealer-app:verify .

echo "==> Docker image built successfully (id-dealer-app:verify)."
