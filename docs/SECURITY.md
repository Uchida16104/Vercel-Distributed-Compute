# Security Baseline

This starter is a small public health-check demo. It is not a complete production security architecture.

## Secrets and environment

- Never commit `.env`, API tokens, private keys, database credentials, or signing secrets.
- Replace the local-only key configured by `docker-compose.yml` before using real data.
- Generate a different `APP_KEY` for each Laravel service.
- Keep `APP_DEBUG=false` in production.
- Do not put secrets in frontend JavaScript, HTML, CSS, `VITE_*` values, or browser storage.
- Add secrets through the hosting platform's environment-variable interface.

## Browser security

The Nginx configuration sends basic security headers, including a Content Security Policy, `X-Content-Type-Options`, and `Referrer-Policy`. The frontend pins CDN package versions and limits script sources to the listed CDNs. For a stricter supply-chain posture, vendor the reviewed JS bundles into the repository, verify their hashes, remove CDN hosts from the CSP, and deploy them as same-origin assets.

The frontend writes backend responses with `textContent` or formatted JSON in `<pre>` elements. Keep this behavior; do not interpolate untrusted service output into `innerHTML`. Sanitize untrusted HTML with a maintained sanitizer such as DOMPurify only when rendering HTML is genuinely required.

The Alpine CSP build is used to avoid relying on runtime `eval`-based expression evaluation. Do not replace it with the standard Alpine CDN build while keeping a restrictive `script-src` policy unless the CSP is intentionally changed and reviewed.

## Network and APIs

- Same-origin routing avoids the need for permissive CORS in this template.
- Add authentication and authorization before exposing non-health business endpoints.
- Apply request-size limits, validation, rate limiting, deadlines, and per-user quotas to real APIs.
- Do not expose internal diagnostics, stack traces, secrets, or environment values in health responses.
- Validate forwarded headers and trusted proxy ranges before relying on client IP or scheme information.
- Use HTTPS in production and use TLS for external service connections.

## Data and cryptography

The demo does not persist application data. When persistence is introduced, use managed databases/object storage, encrypted transport, least-privilege credentials, backups, retention policies, and access controls. Use a well-reviewed cryptographic library; do not invent cryptographic primitives or hard-code encryption keys.

## Dependency and deployment hygiene

Pin and review production dependencies. Generate and commit reproducible lockfiles (`composer.lock`, `Cargo.lock`, `go.sum`, Python lock file) after building in a controlled environment. Run vulnerability scanning, static analysis, tests, and container-image scanning in CI. Rebuild images when base-image security updates are released.
