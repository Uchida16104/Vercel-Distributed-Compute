#!/usr/bin/env bash
set -u
BASE_URL="${1:-http://localhost:8080}"
BASE_URL="${BASE_URL%/}"
FAILED=0

for PATH_PART in \
  /api/php/health \
  /api/rust/health \
  /api/go/health \
  /api/fastapi/health \
  /api/drogon/health \
  /api/php/compute \
  /api/rust/compute \
  /api/go/compute \
  /api/fastapi/compute \
  /api/drogon/compute
do
  CODE="$(curl -sS -o /tmp/dc-smoke-response.json -w '%{http_code}' --max-time 12 "$BASE_URL$PATH_PART" || true)"
  if [ "$CODE" = "200" ]; then
    printf 'PASS %s (%s)\n' "$PATH_PART" "$CODE"
    cat /tmp/dc-smoke-response.json
    printf '\n'
  else
    printf 'FAIL %s (%s)\n' "$PATH_PART" "${CODE:-no response}"
    [ -f /tmp/dc-smoke-response.json ] && cat /tmp/dc-smoke-response.json
    printf '\n'
    FAILED=$((FAILED + 1))
  fi
done

rm -f /tmp/dc-smoke-response.json
[ "$FAILED" -eq 0 ]
