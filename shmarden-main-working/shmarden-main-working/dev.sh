#!/bin/bash
set -euo pipefail

cleanup() {
    echo "Cleaning up processes..."
    pkill -f "tsx.*shmarden-be" 2>/dev/null || true
    pkill -f "next.*shmarden-fe" 2>/dev/null || true
}

trap 'code=$?; cleanup; exit $code' EXIT INT TERM

echo "🚀 Starting shmarden development servers..."

concurrently "npm run dev:be" "npm run dev:fe" --names "BE,FE" --prefix-colors "cyan,magenta" --kill-others-on-exit
