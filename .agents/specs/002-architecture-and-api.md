# 002. Architecture and API Integration

Status: draft
Depends on: 001-overview

## Context

The dealer portal is a SvelteKit 2 + Svelte 5 web application compiled in runes mode and packaged with `@sveltejs/adapter-node`. It relies on an external backend service (`PUBLIC_API_URL`) for authentication, product data, spec sheet PDFs, profile updates, and order operations. A SvelteKit catch-all API route (`/api/[...path]`) proxies client and server requests to the backend API, while shared UI components and Tailwind CSS v4 glassmorphic utility styles provide a unified look across desktop and mobile devices.

```mermaid
flowchart LR
    Browser["Dealer Browser"] -->|"HTTPS"| SK["SvelteKit Server (Cloud Run :8080)"]
    SK -->|"hooks.server.ts / +page.server.ts"| Proxy["/api/[...path] Proxy & Direct Fetch"]
    Proxy -->|"HTTPS"| API["External Backend API (PUBLIC_API_URL)"]
```

## Goals

- Maintain a clean Svelte 5 runes-based component architecture with reusable input, card, and dialog primitives.
- Proxy `/api/*` requests reliably to `PUBLIC_API_URL` while preserving headers, cookies, query parameters, and request bodies.
- Provide responsive desktop top-bar navigation and mobile bottom-bar + drawer navigation across all authenticated pages.

## Non-goals

- Implementing backend database models or authentication token generation inside the SvelteKit server.
- Publishing `id-dealer-app` as a public npm component library (despite initial `sv create --template library` scaffolding in `package.json`).

## Requirements

1. **ARCH-01 (Framework & Compiler):** All first-party Svelte components must use Svelte 5 runes mode (`$props`, `$state`, `$derived`) enforced via `vite.config.ts`, with `@sveltejs/adapter-node` producing the production server build.
2. **ARCH-02 (Environment Configuration):** The application must configure backend and frontend origins via `PUBLIC_API_URL` and `PUBLIC_FRONTEND_URL` environment variables, defaulting in `Dockerfile` build arguments to the Cloud Run service URLs.
3. **ARCH-03 (API Proxy Route):** The catch-all route `src/routes/api/[...path]/+server.ts` must forward all HTTP methods, query strings, headers (excluding `host`), and request streams (`duplex: 'half'`) to `PUBLIC_API_URL`, returning the upstream status, headers, and body, or an HTTP `502 Bad Gateway` error if the backend cannot be reached.
4. **ARCH-04 (Navigation & Layout):** `src/routes/+layout.svelte` must render:
   - A fixed 80px desktop header (`md:flex`) with the Imagine Displays logo, dropdown menus for `Solutions`, `Panels` (with 10 market/group presets), and `Accessories`, direct links to `Orders` and `Contact Us`, and a `Log Out` button.
   - A fixed mobile bottom navigation bar (`md:hidden`) with `Home`, `Products` (toggling a bottom drawer for `Solutions`, `Panels`, `Accessories`), `Orders`, and `Contact`, plus a top-right mobile `Log Out` button.
   - The header, mobile navigation, and footer must be hidden on `/login` and `/forgot-password`.
5. **ARCH-05 (Shared UI Components & Design Tokens):** Shared UI elements in `src/lib/components/` (`Card.svelte`, `ProductCard.svelte`, `SelectInput.svelte`, `SubmissionDialog.svelte`, `TextInput.svelte`) and style tokens in `src/lib/styles/styles.ts` must use Bits UI primitives, Lucide icons, and Tailwind CSS v4 with `--site-red`, `--site-blue`, and `--site-background` theme variables.

## Done when

- All server load functions, form actions, and client fetches communicate with the backend API without CORS or cookie-forwarding failures.
- Desktop and mobile navigation menus render and navigate properly across all routes and hide on `/login`.
- `npm run build`, `npm run check`, and `npm run lint` succeed with zero errors.

## Open questions

- In `Dockerfile` line 19, `COPY --from=builder /app/node_modules node_modules?` includes a trailing `?` character; confirm whether that typo should be fixed to `node_modules/` during build polish.
- Confirm whether `svelte-package` and library packaging scripts (`prepack`, `publint`) in `package.json` should be retained or simplified for a standalone web app.
