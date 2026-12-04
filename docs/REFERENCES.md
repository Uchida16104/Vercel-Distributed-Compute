# Reference Review

All eight URLs supplied in the project brief were opened and reviewed on 4 December 2026. This document records the practical design decisions derived from those pages.

## 1. Laravel home

URL: <https://laravel.com/>

Laravel's current site distinguishes the PHP, Rust, and Go frameworks as separate framework offerings. The Rust and Go editions are not compiler switches or language bindings inside the PHP application. This starter therefore builds three independent Laravel services.

## 2. Laravel PHP

URL: <https://laravel.com/php>

The PHP framework provides the traditional Laravel application model. The PHP service in this starter uses Laravel 13 (`laravel/framework: ^13.0`) with PHP 8.3 or later, an API route file, and a stateless cache/session/queue configuration for the demo.

Official Laravel PHP features such as queues, jobs, retries, backoff, failed-job handling, and database-backed workers are appropriate for production workloads after a durable queue and storage layer are configured. They are not enabled in this no-database health-check template.

## 3. Laravel Rust

URL: <https://laravel.com/rust>

The Rust framework is a separate Rust-native Laravel implementation. Its official installation documentation marked it beta during this review and described the framework as built around the Rust async ecosystem (Tokio/Axum). The starter uses the `laravel-rust` crate, API routing, and the framework's server environment variables `SERVER_HOST` and `SERVER_PORT`; the container maps Vercel's `PORT` value to those variables.

## 4. Laravel Go

URL: <https://laravel.com/go>

The Go framework is a separate Go-native Laravel implementation. Its official installation documentation marked it beta during this review and identifies Go's `net/http` model. The starter constructs a Laravel Go `App` and passes it to Go's standard `http.Server`, using the Vercel `PORT` environment variable.

## 5. Vercel: Deploy Laravel PHP with Docker

URL: <https://vercel.com/kb/guide/laravel-php-with-docker>

The guide demonstrates deploying Laravel PHP in a container-backed Vercel service with FrankenPHP/Caddy. The key design choices adopted here are a Dockerfile in the PHP service root, the Laravel `public/` directory as the web root, and a stateless request-serving configuration. A real deployment still needs a valid production `APP_KEY`, public `APP_URL`, and external persistent services for any stateful features.

## 6. Vercel project creation page

URL: <https://vercel.com/new?teamSlug=uchida16104s-projects>

The supplied URL opens Vercel's project creation/import flow scoped to the named team slug. It is an account UI entry point, not a deployment API. The repository owner must sign in, import the Git repository, confirm the root directory, configure environment variables, and deploy. This template does not claim to have created a project in the user's account.

## 7. Vercel: Migrate Render Workers to Vercel Daemons

URL: <https://vercel.com/kb/guide/migrate-render-workers-to-vercel-daemons>

The guide concerns continuous/background processes, not HTTP APIs. Daemons require an externally reachable broker for communication, do not accept inbound HTTP/TCP traffic, and do not provide persistent local storage. The guide describes beta limitations such as production-only execution and the current scaling/lifecycle model. Therefore, the five HTTP backends here are Vercel container services; a Daemon is reserved for an optional queue worker connected through a managed broker.

## 8. Vercel Docker support

URL: <https://vercel.com/kb/guide/docker>

The guide documents Docker/container-backed services and shows a single project with multiple named services plus rewrites that send selected paths to those services. The `vercel.json` in this starter follows that pattern: one frontend container and five backend containers, each with a dedicated API prefix. The documented default container port is `80` unless the `PORT` environment variable is configured otherwise. The Container runtime is documented as beta; confirm current availability, quotas, scaling, and pricing before production rollout.

## Key implementation implications

- Five backends must be isolated as five HTTP services; they are not one process with five languages loaded together.
- The root Vercel project declares all services in one `vercel.json`; rewrites keep one browser origin and avoid a permissive CORS setup for the demo. Container-backed Functions scale based on traffic, so measure cold-start and fan-out latency in the target project.
- Parallel fan-out is performed with `Promise.allSettled()` in the browser. This is appropriate for independent health checks; durable background jobs need a queue/broker and persistent result storage.
- Vercel Daemons are not substitutes for request-serving APIs.
- No claim is made that a deployment has been created through the supplied Vercel import URL.

## Frontend CDN version pins

The starter pins HTMX 2.0.11 (the stable 2.x line shown by the npm package registry during this review) and Alpine.js CSP build 3.17.5. The HTMX 4.x line was marked `next` during the registry review, so this starter stays on the stable 2.x line. Review release status before upgrading.
