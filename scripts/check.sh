#!/usr/bin/env bash
set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
FAIL=0
PASS=0
SKIP=0

ok() { printf 'PASS: %s\n' "$1"; PASS=$((PASS + 1)); }
bad() { printf 'FAIL: %s\n' "$1"; FAIL=$((FAIL + 1)); }
skip() { printf 'SKIP: %s\n' "$1"; SKIP=$((SKIP + 1)); }

if command -v python3 >/dev/null 2>&1; then
  if python3 - <<'PY'
import json
from pathlib import Path
json.loads(Path('vercel.json').read_text())
json.loads(Path('services/laravel-php/composer.json').read_text())
PY
  then ok "JSON manifests"; else bad "JSON manifests"; fi
  if python3 - <<'PYCODE'
from pathlib import Path
for path in Path('services/fastapi/app').glob('*.py'):
    compile(path.read_text(), str(path), 'exec')
PYCODE
  then ok "Python syntax"; else bad "Python syntax"; fi
else
  skip "Python syntax and JSON manifests (python3 unavailable)"
fi

if command -v node >/dev/null 2>&1; then
  if node --check frontend/public/assets/app.js && node --check frontend/public/assets/alpine-components.js; then ok "Frontend JavaScript syntax"; else bad "Frontend JavaScript syntax"; fi
else
  skip "Frontend JavaScript syntax (node unavailable)"
fi

if command -v php >/dev/null 2>&1; then
  PHP_FAIL=0
  while IFS= read -r file; do php -l "$file" >/dev/null || PHP_FAIL=1; done < <(find services/laravel-php -type f \( -name '*.php' -o -name artisan \))
  if [ "$PHP_FAIL" -eq 0 ]; then ok "PHP syntax"; else bad "PHP syntax"; fi
else
  skip "PHP syntax (php unavailable)"
fi

if command -v gofmt >/dev/null 2>&1; then
  if [ -z "$(GOTOOLCHAIN=local gofmt -l services/laravel-go/main.go services/laravel-go/routes/api.go 2>/dev/null)" ]; then ok "Go formatting"; else bad "Go formatting (run gofmt)"; fi
else
  skip "Go formatting (gofmt unavailable)"
fi
if command -v go >/dev/null 2>&1; then
  GO_VERSION="$(GOTOOLCHAIN=local go version 2>/dev/null | awk '{print $3}' | sed 's/^go//')"
  GO_MAJOR="${GO_VERSION%%.*}"
  GO_MINOR="$(printf '%s' "$GO_VERSION" | cut -d. -f2)"
  if [ "${GO_MAJOR:-0}" -gt 1 ] || { [ "${GO_MAJOR:-0}" -eq 1 ] && [ "${GO_MINOR:-0}" -ge 27 ]; }; then
    if (cd services/laravel-go && GOTOOLCHAIN=local go test ./...); then ok "Go compile/tests"; else bad "Go compile/tests"; fi
  else
    skip "Go compile/tests (Go 1.27+ required; found ${GO_VERSION:-unknown})"
  fi
else
  skip "Go compile/tests (go unavailable)"
fi

if command -v cargo >/dev/null 2>&1; then
  if (cd services/laravel-rust && cargo metadata --no-deps --format-version 1 >/dev/null); then ok "Cargo manifest"; else bad "Cargo manifest"; fi
  if (cd services/laravel-rust && cargo check); then ok "Rust compile"; else bad "Rust compile (toolchain/dependencies unavailable or compile error)"; fi
else
  skip "Rust checks (cargo unavailable)"
fi

if command -v docker >/dev/null 2>&1; then
  if docker compose config >/dev/null; then ok "Docker Compose configuration"; else bad "Docker Compose configuration"; fi
else
  skip "Docker Compose validation (docker unavailable)"
fi

printf '\nSummary: %s passed, %s failed, %s skipped.\n' "$PASS" "$FAIL" "$SKIP"
[ "$FAIL" -eq 0 ]
