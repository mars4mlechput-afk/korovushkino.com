#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$ROOT_DIR"

MODE="${1:-local}"

case "$MODE" in
  local)
    echo "Exporting product catalog locally..."

    (
      cd backend
      node scripts/export-products.js
    )

    echo "Building frontend..."

    (
      cd prod
      npm run build
    )
    ;;

  docker)
    echo "Building application image with a fresh product catalog..."
    docker compose build --no-cache app
    ;;

  *)
    echo "Usage: $0 [local|docker]"
    exit 1
    ;;
esac

echo "Build completed successfully."