#!/bin/sh
# Fix "Internal Server Error" / missing .next chunk errors (stale dev cache)
set -e
cd "$(dirname "$0")/.."
echo "Stopping anything on port 3000..."
lsof -ti:3000 2>/dev/null | xargs kill -9 2>/dev/null || true
echo "Clearing .next and cache..."
rm -rf .next node_modules/.cache
echo "Starting dev server..."
exec npx next dev -p 3000
