# Vercel Distributed Compute Starter

A compact, multilingual starter that routes one static frontend to five independent HTTP services:

- Laravel PHP (FrankenPHP)
- Laravel Rust
- Laravel Go
- FastAPI (Python)
- Drogon (C++)

The frontend is plain HTML, CSS, and JavaScript, with a small HTMX example and Alpine.js CSP build. It includes English, Japanese, Nepali, Vietnamese, Simplified Chinese, and Korean UI text; system/light/dark appearance; and five color palettes. The “Run all services” action sends five same-origin requests concurrently with `Promise.allSettled()` so each service can succeed or fail independently.

> **Scope and reliability:** This is an executable starter/template, not a guarantee that errors can never occur. No software template can promise zero errors across all machines, runtime versions, dependencies, credentials, and cloud environments. The included checks validate the files and available toolchains; complete deployment verification still requires building and testing in your Vercel project.

## 1. Architecture

```text
Browser
  |
  |  GET /, /assets/*
  v
Vercel Container Function: web (Nginx)

Browser -- Promise.allSettled() --> Vercel service rewrites
                                    | /api/php/*      --> Laravel PHP
                                    | /api/rust/*     --> Laravel Rust
                                    | /api/go/*       --> Laravel Go
                                    | /api/fastapi/*  --> FastAPI
                                    ` /api/drogon/*   --> Drogon
```

Each backend is a separate container-backed Vercel service. The root `vercel.json` maps `/api/...` to the matching service and sends all other paths to the static web container. Each API exposes a lightweight health route and a deterministic `/compute` route used by the parallel demo. The sample workload is intentionally small and stateless; no database, Redis, or persistent local filesystem is required.

Vercel's Docker documentation describes container-backed services and the `services` plus `rewrites` configuration used here. It documents a default container port of `80`. The Container runtime is currently documented as beta, so confirm its availability and limits for your Vercel plan before production use. Do not change the service port without updating the relevant image entrypoint and listener configuration. See [References](docs/REFERENCES.md).

## 2. Repository layout

All paths below are relative to the repository root, `Vercel-Distributed-Compute/`.

```text
Vercel-Distributed-Compute/
├── vercel.json
├── docker-compose.yml
├── .env.example
├── .gitignore
├── README.md
├── LICENSE
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── nginx.local.conf
│   └── public/
│       ├── index.html
│       └── assets/
│           ├── alpine-components.js
│           ├── app.js
│           └── styles.css
├── services/
│   ├── laravel-php/
│   │   ├── Dockerfile
│   │   ├── Caddyfile
│   │   ├── composer.json
│   │   ├── artisan
│   │   ├── bootstrap/app.php
│   │   ├── public/index.php
│   │   └── routes/api.php
│   ├── laravel-rust/
│   │   ├── Dockerfile
│   │   ├── Cargo.toml
│   │   └── src/...
│   ├── laravel-go/
│   │   ├── Dockerfile
│   │   ├── go.mod
│   │   ├── main.go
│   │   └── routes/api.go
│   ├── fastapi/
│   │   ├── Dockerfile
│   │   ├── requirements.txt
│   │   └── app/main.py
│   └── drogon/
│       ├── Dockerfile
│       ├── CMakeLists.txt
│       └── src/main.cc
├── docs/
│   ├── ARCHITECTURE.md
│   ├── REFERENCES.md
│   ├── SECURITY.md
│   └── TECHNOLOGY-MAP.md
└── scripts/
    ├── check.sh
    └── smoke.sh
```

## 3. Run locally with Docker Compose

Requirements: Docker Engine or Docker Desktop with the Compose plugin.

```bash
cd Vercel-Distributed-Compute
cp .env.example .env
docker compose up --build
```

Open `http://localhost:8080`. Select a language, appearance, and palette, then press **Run all services**. The browser requests all five `/compute` endpoints concurrently and reports each result independently. The local Nginx configuration proxies the five API prefixes to the matching Compose services.

The sample `APP_KEY_DEV` is a throwaway local-development key only. Generate unique keys for every Laravel service before using it with real data. Never copy the sample key into a production environment.

Stop the stack:

```bash
docker compose down
```

## 4. Deploy to Vercel

1. Create a Git repository containing the entire folder; keep `vercel.json` at the repository root.
2. Open the supplied [Vercel project creation page](https://vercel.com/new?teamSlug=uchida16104s-projects) while signed in to the intended Vercel account/team.
3. Import the repository. Select the repository root as the project root. Do not create five separate Vercel projects: this template declares the six containers in one project.
4. Review the Docker/container service configuration and deploy. The deployment must build all six service roots.
5. Configure production environment variables for the Laravel services as described below, then redeploy.
6. Open the deployed frontend and run the five-service compute demo. Also test the five health URLs and five compute URLs directly.

The Vercel URL is an account/team action page. This template does not log in to your Vercel account, import the repository, create a project, or deploy on your behalf.

### Required Laravel environment variables

Set these separately for the `php`, `rust`, and `go` services where the Vercel service environment UI supports per-service variables:

| Variable | Production value |
|---|---|
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_KEY` | A newly generated, unique application key for that service |
| `APP_URL` | The public HTTPS URL that Vercel uses for this deployment |
| `CACHE_STORE` | `array` for PHP; `memory` for Rust/Go in this stateless demo |
| `SESSION_DRIVER` | `array` for PHP; `cookie` for Rust/Go in this stateless demo |
| `QUEUE_CONNECTION` | `sync` until an external queue is configured |
| `LOG_CHANNEL` | `stderr` where supported |

Generate keys using the official CLI for each framework/service. For PHP, run `php artisan key:generate --show` in the service directory. For Rust and Go, use the corresponding generated Laravel application's key command (`key:generate --show`) after building it. Do not reuse one key across services. If the selected CLI does not expose this command in the current beta release, generate a 32-byte base64 application key with a trusted local tool and follow that release's configuration documentation.

FastAPI and Drogon need no secrets for the demo. Add secrets through Vercel environment settings, never by committing `.env` files.

### Expected API endpoints

Each backend provides both a lightweight health route and a deterministic compute demonstration route. The compute route performs 100,000 iterations and returns the same checksum across all five runtimes; it is a comparison/demo workload, not a production benchmark.

| Service | Health | Compute demo |
|---|---|---|
| Laravel PHP | `/api/php/health` | `/api/php/compute` |
| Laravel Rust | `/api/rust/health` | `/api/rust/compute` |
| Laravel Go | `/api/go/health` | `/api/go/compute` |
| FastAPI | `/api/fastapi/health` | `/api/fastapi/compute` |
| Drogon | `/api/drogon/health` | `/api/drogon/compute` |

## 5. Validation

Run the portable static checks:

```bash
bash scripts/check.sh
```

After the stack starts, run endpoint smoke tests for all health and compute routes:

```bash
bash scripts/smoke.sh http://localhost:8080
```

A missing compiler/runtime is reported as `SKIP`; it is not misreported as a successful build. `scripts/check.sh` does not replace Docker image builds or a live Vercel deployment test.

## 6. Background workers and Vercel Daemons

The five backends in this starter are request/response HTTP services, so they use container-backed Vercel services, not Daemons. Vercel's Daemons guide describes a separate model for long-running background processes: the worker has no inbound HTTP/TCP endpoint, local data is ephemeral, and the beta has production-only and scaling limitations. Use a Daemon only for queue consumers or other background work connected through a broker such as managed Redis or a queue service. An HTTP API must remain a service/Function or run on a separately managed HTTP host.

See `docs/ARCHITECTURE.md` before adding persistent queues, databases, file uploads, or long-running jobs.

## 7. Technology-selection rule

The source request lists a very large ecosystem of overlapping frameworks, styling systems, browser APIs, runtimes, analytics, graphics, and security tools. They cannot all be installed and activated simultaneously while also keeping a minimal, deterministic template. Many are alternatives or have mutually competing DOM, CSS, router, state, and build assumptions.

This starter activates only the small set needed for its job: HTML/CSS/JavaScript, HTMX, Alpine.js CSP build, Nginx, and the five API backends. `docs/TECHNOLOGY-MAP.md` records the wider requested ecosystem, groups duplicates, and identifies where each category belongs. Add one implementation from each competing category only when a concrete feature requires it.

## 8. Important beta and version notes

Laravel Rust and Laravel Go are distinct Laravel framework implementations, not language modes inside Laravel PHP. Their official installation pages currently mark them as beta. Pin and test exact framework/runtime versions before production rollout. This starter uses the official Rust/Go framework package names and their native route APIs; if an upstream beta API changes, update the matching service without changing the frontend API contract.

Laravel PHP is constrained to `^13.0` and PHP `^8.3`. The Rust Docker build uses Rust `1.99`; the Go Docker build uses Go `1.27`, matching the current framework documentation examined when this template was prepared. Docker image tags and package repositories can change; build the images in CI before deploying. Vercel documents its Container runtime as beta; check current plan access, image limits, scaling behavior, and pricing before relying on it for production.

## License

MIT for the original starter files. Third-party frameworks and images retain their own licenses and terms.
