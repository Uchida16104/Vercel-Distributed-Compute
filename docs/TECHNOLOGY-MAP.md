# Technology Map and Integration Policy

This inventory consolidates the technology names from the project brief. Repeated names and spelling variants are grouped, but the catalogue is intentionally broader than the executable starter. Listing a technology does **not** mean it is installed, compatible with every other entry, or required by this architecture.

The starter's active frontend stack is deliberately small: HTML5, CSS3, JavaScript, HTMX, Alpine.js CSP build, and native browser APIs. Select optional packages only when a feature requires them. Avoid loading competing view frameworks, CSS resets, component libraries, state managers, or build tools together without a tested integration plan.

## 1. Backend runtimes and server frameworks

- **PHP / Laravel:** Laravel PHP, PHP 8.3+, Composer, FrankenPHP, Caddy.
- **Rust / Laravel:** Laravel Rust, Rust, Tokio, Axum (framework internals), Cargo, serde, serde_json.
- **Go / Laravel:** Laravel Go, Go, `net/http`, goroutines, Go modules.
- **Python:** FastAPI, Python, ASGI, Uvicorn, PyScript, Pyodide.
- **C++:** Drogon, C++, C++17/C++20, CMake.
- **Additional language/runtime entries from the request:** C, C#, TypeScript, JavaScript, SQL, WGSL, GLSL, WAT, WASM, WebAssembly, WebAssembly JavaScript API, WebAssembly.instantiate, WebAssembly.compile, WebAssembly.Memory, WebAssembly.Table, SIMD, Atomics, SharedArrayBuffer, Web Workers, Emscripten, Binaryen, wasm-bindgen, wasm-pack, AssemblyScript, CheerpJ, Blazor WebAssembly, Uno Platform, JSrb, php.js.

## 2. HTML interaction, view layers, and application frameworks

- **HTML-first / server-driven:** HTML5, DOM, DOMParser, CSSOM, HTMX / htmx, Datastar, Alpine.js, `_hyperscript` / hyperscript, Unpoly, Stimulus, Turbo.
- **HTMX attribute/extension names supplied in the brief:** `hx-see`, `hx-ws`, `hx-multipart`, `hx-live`, `hx-pending`, `hx-preload`, `hx-history-cache`, `hx-head`, `hx-download`, `hx-targets`, `hx-upsert`, `hx-csp`, `hx-alpine-compat`.
- **Alpine.js plugins supplied in the brief:** Collapse, Focus, Intersect, Mask, Morph, Persist, Resize, Sort, Anchor.
- **Reactive / component view alternatives:** Vue.js, Petite-Vue, React, Preact, SolidJS, Svelte, Lit, Web Components, Custom Elements, Shadow DOM, HTML Templates, lit-html, HyperHTML.
- **Other frontend integration or authoring tools:** jQuery, Webix, SpreadJS, Monaco Editor, CodeMirror, Ace Editor, Visual Studio Code Marketplace, VS Code Extensions, Emmet, Datastar IDE Support, Tailwind CSS IntelliSense.

The `hx-*` labels above should be checked against the official HTMX core/extension documentation before use. Some are extension concepts, attributes used by third-party integrations, or project-specific names rather than guaranteed built-in HTMX features. Do not assume a named extension exists merely because an attribute-like name appears in an ecosystem list.

## 3. CSS systems, design tokens, component kits, and icons

- **Utility / token systems:** Tailwind CSS, Tailwind Browser, Tailwind Play CDN, Uno CSS / UnoCSS, UnoCSS Runtime, Windi CSS, Open Props.
- **Component frameworks:** daisyUI / DaisyUI, Bootstrap, Bootstrap Components, Bulma, UIkit, UIkit Components, Flowbite, Semantic UI, Fomantic UI, Web Awesome.
- **Minimal / classless stylesheets:** Pure.css, Simple.css, Blades CSS, Water.css, MVP.css, new.css, dev.css, Sakura, Writ, Tacit, Pico CSS / Pico.css, matcha.css, Materialize CSS.
- **Animation / transition stylesheets:** EaseMotion CSS / EaseMotionCSS, Animate.css, Hover.css, Magic Animations, Open Props Animations, transition.css.
- **Icons:** Iconify Icon, Lucide, Heroicons, Font Awesome, Tabler Icons, Material Icons.

These are mostly competing choices. Pick a single primary styling strategy and, at most, one compatible component library. This starter uses CSS custom properties and a small handwritten stylesheet to keep its theme behavior predictable; it does not load every listed CSS framework.

## 4. Graphics, visualization, animation, and media

- **Graphics / 3D / GPU:** WebGL, WebGL2, WebGPU, WebGPU Shading Language, WGSL, GLSL, P5.js / p5.js, Processing.js, Three.js, Babylon.js, Deck.gl, regl, TWGL.js, glMatrix, Canvas API, OffscreenCanvas, ImageBitmap.
- **Charts / plotting / data visualization:** D3.js, Observable Plot, Apache ECharts, Plotly.js, Chart.js.
- **Motion / timeline / animation:** AOS, LottieFiles, Web Animations API, Motion One, Motion, GSAP, Anime.js, Popmotion, AutoAnimate, Framer Motion.
- **Audio / video / image / device media:** Web Audio API, WebCodecs, MediaStream API, MediaRecorder API, Web Bluetooth API, Web Serial API, WebUSB, WebHID, Web MIDI API, Web NFC API.

WebGPU, WebGL, Canvas, and native media APIs have different execution models and browser support. Feature-detect them and provide a fallback. Do not make the core administration UI depend on GPU capability.

## 5. Data science, machine learning, numerical computing, and tabular data

- **Numerics / scientific computing:** math.js, NumPy, SciPy, Pandas, scikit-learn, PyTorch, TensorFlow, TensorFlow.js, TensorFlow Lite.
- **Browser ML / model execution:** ONNX, ONNX Runtime Web, ONNX Runtime WebGPU, Transformers.js, MediaPipe, face-api.js, OpenCV.js, WebNN, WebGPU CTS, Pyodide.
- **Dataframes / query / analytics:** Apache Arrow, Apache Parquet, DuckDB-Wasm, SQL.js / sql.js, Arquero, Danfo.js, XGBoost, LightGBM.
- **CSV / spreadsheet / file parsing:** Papa Parse, SheetJS, ExcelJS, fflate, pako / pako.js, JSZip.

Heavy ML and numerical libraries increase startup time, memory use, and bundle size. Run large models in a dedicated backend or a Web Worker, and download model weights on demand. Use a server-side task queue for workloads that exceed browser resource or execution limits.

## 6. Networking, streaming, RPC, and serialization

- **Browser request / streaming APIs:** Fetch API, XMLHttpRequest, Streams API, Compression Streams API, WebSocket, WebSocketStream, WebTransport, WebRTC, Server-Sent Events, EventSource.
- **Application protocols / API styles:** REST API, GraphQL, JSON-RPC, Socket.IO, PeerJS, SimplePeer, Comlink, Partytown.
- **Serialization / binary formats:** JSON, Protocol Buffers, MessagePack, CBOR, Apache Avro, FlatBuffers, Cap'n Proto, Apache Arrow.

Use ordinary same-origin JSON over HTTPS for the starter's health checks. Adopt WebSockets, WebTransport, WebRTC, or binary schemas only when the application requires streaming, peer communication, or large structured payloads.

## 7. Cryptography, browser storage, and security controls

- **Crypto / transport:** Web Crypto API, SubtleCrypto, libsodium, OpenSSL, HTTPS, TLS, WSS, AES-GCM, ECDH, ECDSA, Ed25519, SHA-256, SHA-384.
- **Browser persistence / filesystem:** IndexedDB / indexeddb, localStorage, sessionStorage, Cache API, CacheStorage, OPFS, File System Access API, CouchDB, PouchDB.
- **Web security / validation:** OWASP, CSP, Trusted Types, DOMPurify, Zod, Ajv, JSON Schema, Subresource Integrity.
- **Security engineering / static analysis:** Semgrep, CodeQL.

Never implement cryptographic algorithms yourself. Do not place secrets in browser storage. Validate all external input on the server even when the frontend validates it first. Use an explicit threat model before enabling device APIs, filesystem access, or cross-origin integrations.

## 8. Performance, diagnostics, logging, and observability

- **Browser performance / lifecycle:** Performance API, PerformanceObserver, Resource Timing API, Navigation Timing API, MutationObserver, IntersectionObserver, ResizeObserver, Reporting API, Web Vitals / web-vitals.
- **Tracing / application monitoring:** OpenTelemetry, Sentry.
- **Metrics / logs / traces:** Prometheus, Grafana, Loki, Tempo, Jaeger.
- **Network telemetry / defensive monitoring:** Zeek, Suricata, Wireshark, tcpdump, eBPF, NetFlow, IPFIX, Wazuh, OSSEC, Falco, YARA, Sigma, ClamAV, IDS, IPS, SIEM, XDR.

Instrument each backend separately, propagate a correlation/request ID through the gateway and service logs, and avoid high-cardinality metric labels. The starter keeps health payloads deliberately small and does not expose environment or configuration details.

## 9. Testing, linting, parsing, and build tooling

- **Testing:** Vitest, Jest, Playwright, Cypress, Web Test Runner, Property-Based Testing, Fuzz Testing.
- **Code quality / parsing:** ESLint, Prettier, Stylelint, PostCSS, Acorn, Meriyah, esprima, TypeScript Compiler.
- **Build systems / bundlers:** esbuild, Rolldown, Vite, Rollup, Webpack, Parcel, SWC, Babel.
- **Editors / syntax rendering / document parsing:** Shiki, Prism.js, Highlight.js, Marked, markdown-it, KaTeX, MathJax, PDF.js, PDF-Lib, jsPDF, Tesseract.js.
- **Templates / state / data-fetching / reactive utilities:** Mustache, Handlebars, Nunjucks, Redux, Zustand, Pinia, Jotai, Recoil, XState, RxJS, Immer, TanStack Query, SWR, Axios, Ky, ofetch.

## 10. Browser device, messaging, and identity APIs

- **Location / clipboard / notifications:** Geolocation API, Clipboard API, Notification API, Push API.
- **Offline / service lifecycle:** Service Workers, Background Sync API, Workbox.
- **Cross-context communication and locking:** Broadcast Channel API, MessageChannel, MessagePort, Web Locks API.
- **Authentication / credentials:** Web Authentication API, WebAuthn, Credential Management API.

Request device permissions only from a user gesture and explain why each permission is needed. Feature-detect and handle denial, browser incompatibility, and insecure-context failures.

## 11. PDF, OCR, computer vision, and file processing

PDF.js, PDF-Lib, jsPDF, Tesseract.js, OpenCV.js, MediaPipe, face-api.js, fflate, pako, JSZip, Papa Parse, SheetJS, ExcelJS.

Large files should be processed in Workers or on a backend. For sensitive documents, prefer local processing when practical, but explain that local browser processing does not by itself provide a complete data-loss-prevention guarantee.

## 12. Recommended activation matrix

| Concern | Activate in this starter | Keep optional until needed |
|---|---|---|
| Page and interaction | HTML5, CSS3, JavaScript, HTMX, Alpine.js CSP | Datastar, Unpoly, Stimulus, Turbo, Vue, React, Svelte, and other view frameworks |
| Styling | CSS custom properties and local CSS | Tailwind, Bootstrap, Bulma, daisyUI, UIkit, classless CSS alternatives |
| Parallel API calls | Fetch API, Promise concurrency | WebSocket, WebTransport, WebRTC, GraphQL, binary protocols |
| Backend | Five isolated HTTP services | Databases, caches, brokers, background worker pools |
| Persistence | None for the health demo | IndexedDB, CouchDB, PouchDB, SQL, object storage |
| Data science / GPU | None in the starter | Pyodide, ONNX Runtime, TensorFlow.js, WebGPU, visualization stacks |
| Security | CSP, security headers, server-side validation | DOMPurify for required HTML rendering, schema validators, SAST/DAST/SIEM tools |
| Observability | JSON health responses and platform logs | OpenTelemetry, Sentry, Prometheus, Grafana, Loki, Tempo, Jaeger |
| Testing | Portable syntax/manifest checks and curl smoke test | Full unit, integration, browser, property-based, fuzz, and load testing |

## 13. Why the full list is not imported into one page

Importing all listed tools would violate the stated goal of a minimal template and would create avoidable conflicts:

1. React, Vue, Svelte, SolidJS, Preact, Lit, Petite-Vue, Alpine.js, Stimulus, Turbo, Unpoly, and Datastar each manage some part of rendering, state, navigation, or DOM updates. Mixing all of them on the same nodes risks competing ownership and duplicate event handling.
2. Tailwind, Bootstrap, Bulma, UIkit, Semantic UI, Fomantic UI, Materialize, and classless frameworks define overlapping base styles, resets, components, and class conventions.
3. Browser APIs such as WebGPU, Web Bluetooth, Web Serial, and WebUSB have compatibility, permission, and secure-context requirements. They are not always available and cannot be treated as universal dependencies.
4. Python scientific stacks, GPU model runtimes, PDF/OCR libraries, and graphics engines can be large and should be split into lazy-loaded modules, Workers, or backend services.
5. The user-supplied `hx-*` names require individual provenance and version verification; they are not all guaranteed to be standard HTMX core attributes.

The sustainable strategy is to keep a stable API contract and activate extensions by capability rather than loading an entire technology catalogue at startup.
