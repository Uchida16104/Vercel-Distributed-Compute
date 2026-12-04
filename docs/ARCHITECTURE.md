# Architecture and Operational Boundaries

## Request flow

`vercel.json` defines six container roots in one Vercel project. Rewrites route API paths to one backend service each. The final catch-all rewrite sends non-API routes to the Nginx frontend. Keep API routes more specific than the catch-all rule.

The frontend calls the five backend URLs concurrently with `Promise.allSettled()`. This is client-side fan-out: the browser starts each fetch without waiting for the previous one. Results are collected independently. A backend timeout or HTTP error is shown on its own card and does not reject the entire batch.

The sample UI fans out five deterministic compute requests (100,000 iterations each) and collects the JSON results independently. Lightweight health endpoints are also available for diagnostics. This is not a general distributed task scheduler, transaction coordinator, or exactly-once execution system. For production jobs, define idempotency keys, retry policy, cancellation, deadlines, result storage, and failure handling explicitly.

## Service contract

All backends expose same-origin GET endpoints for `/health` and `/compute`. The health response is a small JSON status payload:

```json
{
  "service": "service-name",
  "status": "ok"
}
```

The compute response contains `service`, `status`, `iterations`, and `checksum`; each runtime uses the same integer calculation so the checksums can be compared. For 100,000 iterations, the expected checksum is `796757`. Additional diagnostic metadata is allowed. Keep the public route prefixes stable even if the internal implementation changes:

- `/api/php/*`
- `/api/rust/*`
- `/api/go/*`
- `/api/fastapi/*`
- `/api/drogon/*`

All routes in this demo are stateless. Do not store important data in a container's local filesystem. Attach an external database or object store for persistence.

## HTTP services versus background workers

Use Vercel container services for backends that must accept HTTP requests. Use a Vercel Daemon only for background workers that do not need inbound HTTP/TCP traffic and communicate through an external broker/queue. The Daemon beta has deployment and lifecycle constraints; verify current Vercel docs before relying on it for production workloads.

For durable jobs, a recommended flow is:

1. HTTP API validates and persists a job record or publishes a queue message.
2. A worker consumes the message from a managed queue/broker.
3. The worker writes output and status to a durable database or object store.
4. The frontend polls an API endpoint or subscribes to an event channel for progress.

Do not use local container files as the source of truth.

## Concurrency and capacity

Parallel requests do not automatically make one task faster. Each service must have available CPU, memory, and concurrency capacity. A request fan-out to five runtimes can create five cold starts and may be slower than a single service for small jobs. Measure end-to-end latency and per-service duration before optimizing.

For CPU-bound work, avoid blocking the event loop in asynchronous runtimes. Use bounded worker pools, explicit concurrency limits, and queue backpressure. For large payloads, use object storage and pass signed URLs or object identifiers rather than copying large blobs through all five APIs.

## Vercel container considerations

- Container-backed services are HTTP request handlers and can scale with traffic; the documented default port is `80` unless `PORT` is configured otherwise.
- The project should not depend on long-lived in-memory state surviving scale-to-zero or instance replacement.
- Keep health routes lightweight and independent of slow third-party dependencies.
- Logs should go to standard output/error and be collected by the platform.
- Test container build, startup, health, timeout, and graceful shutdown behavior in the target environment.

## Laravel application settings

The PHP API uses a stateless cache/session/queue configuration for this demo. The Rust and Go services are also configured with in-memory cache, cookie sessions, and synchronous queue defaults. These are not persistent multi-instance stores. Configure a managed database, cache, and queue before enabling features that depend on them.

Set unique `APP_KEY` values and the correct public `APP_URL` for each Laravel service. Laravel Rust and Go are beta framework implementations; check their release notes and generated starter structure before upgrading.
