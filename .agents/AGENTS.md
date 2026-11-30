# Imagine Displays Dealer Portal (`id-dealer-app`)

**Kind:** `software` — B2B SvelteKit 2 + Svelte 5 web application for authorized Imagine Displays dealers to browse LED display products, view 5-tier pricing and technical specifications, download PDF spec sheets, manage their business profile and tier change requests, submit support inquiries, and configure and track order requests.

## How to work here

- Check `.agents/specs/` before starting any feature or refactor so changes match the numbered specification requirements.
- Write all Svelte components in Svelte 5 runes mode (`$props`, `$state`, `$derived`) and reuse shared glassmorphic primitives in `src/lib/components/` and design tokens in `src/lib/styles/styles.ts`.
- Run `npm run check`, `npm run lint`, and `npm test` to verify your work before saying a task is done.
- Keep all backend communication routed through server load functions/form actions or the `/api/[...path]` proxy with forwarded cookies and headers.
- Working files (downloads, drafts, test data) go in `.agents/scratch/`, which git ignores.

## Specifications

The specs in `.agents/specs/` (`README.md` lists them in execution order: `001-overview.md` through `007-solutions-and-accessories.md`) define what this project must do. When a spec changes, revisit the skills with `/skills update` and the agents with `/agents update`.

## Stack & Environment

- **Framework:** SvelteKit 2 (`@sveltejs/kit`), Svelte 5 (runes mode enforced in `vite.config.ts`), TypeScript 6, `@sveltejs/adapter-node`
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`), Bits UI (`bits-ui`), Lucide icons (`@lucide/svelte`), custom theme tokens (`--site-red`, `--site-blue`, `--site-background`) in `src/routes/layout.css` and `src/lib/styles/styles.ts`
- **Authentication:** `better-auth/svelte` (`src/lib/client.ts`) + server session guard (`src/hooks.server.ts`)
- **Testing:** Vitest 4 (`server` Node environment project + `client` Playwright headless Chromium browser project)
- **Runtime & Deployment:** Node.js 24 Alpine Docker container listening on port `8080`, deployed to Google Cloud Run (`us-central1`) as service `dealer-site`
- **Environment Variables:**
  - `PUBLIC_API_URL` — External backend API base URL
  - `PUBLIC_FRONTEND_URL` — Public dealer portal base URL (used by Better Auth client)

## Commands

- **Install dependencies:** `npm ci` (or `npm install`)
- **Run dev server:** `npm run dev`
- **Type-check (Svelte + TypeScript):** `npm run check`
- **Lint & format check (Prettier + ESLint):** `npm run lint`
- **Auto-format:** `npm run format`
- **Run all tests (server + browser):** `npm test`
- **Run a single test file:** `npx vitest run <path/to/file.spec.ts>`
- **Run only server or client test project:** `npx vitest run --project server` or `npx vitest run --project client`
- **Build production bundle:** `npm run build`
- **Preview production build:** `npm run preview`

## Scripts

- `.agents/scripts/check.sh` — Runs the full quality gate (`npm run check`, `npm run lint`, and `npm test`). Run with `./.agents/scripts/check.sh`.
- `.agents/scripts/setup-env.sh` — Installs npm dependencies, creates a local `.env` template if missing, and syncs SvelteKit types. Run with `./.agents/scripts/setup-env.sh`.
- `.agents/scripts/verify-docker.sh` — Runs `./.agents/scripts/check.sh` and builds the production Node 24 Alpine Docker image (`id-dealer-app:verify`). Run with `./.agents/scripts/verify-docker.sh`.

## Layout

- `src/hooks.server.ts` — Better Auth session lookup and HTTP `302` route guard for all non-`/api` routes
- `src/lib/client.ts` — `createAuthClient` configured against `${PUBLIC_FRONTEND_URL}/api/auth`
- `src/lib/components/` — Reusable glassmorphic UI components (`Card.svelte`, `ProductCard.svelte`, `SelectInput.svelte`, `SubmissionDialog.svelte`, `TextInput.svelte`)
- `src/lib/model/` — TypeScript domain interfaces (`ledPanels.ts`, `profile.ts`)
- `src/lib/styles/styles.ts` — Shared Tailwind class constants (`button_style`, `glass_style`, `dialog_content`, etc.)
- `src/routes/+layout.svelte` & `+layout.server.ts` — Desktop top header (`md:flex`), mobile bottom bar + drawer (`md:hidden`), and footer (hidden on `/login`)
- `src/routes/+page.svelte` & `+page.server.ts` — Dealer dashboard, business profile display/edit (`?/updateInfo`), tier change request (`?/updateTier`), and catalog summary modules
- `src/routes/api/[...path]/+server.ts` — Catch-all proxy forwarding requests to `PUBLIC_API_URL`
- `src/routes/login/` — Email/password login page
- `src/routes/change-password/` — Password update page with `revokeOtherSessions: true`
- `src/routes/panels/` & `src/routes/panels/[series]/` — LED panel series search/filtering, active vs. legacy panels, 5-tier pricing calculation, grouped specs, and PDF spec sheet downloads
- `src/routes/contact-us/` — Pre-filled dealer inquiry form (`/api/extauth/dealer-form`), one-click email copy, and company contact cards
- `src/routes/orders/` — B2B order configuration and lifecycle tracking (`Configured Orders`, `Pending Orders`, `Active Orders`, `Order History`)
- `src/routes/solutions/` & `src/routes/accessories/` — Complete Solutions and Accessories catalog routes
- `.agents/` — Agent harness: `specs/`, `skills/`, `scripts/`, `agents/`, `rules/`, `guardrails/`, `workers/`, and `scratch/`

## Conventions

- All first-party `.svelte` files must use Svelte 5 runes (`$props`, `$state`, `$derived`); legacy Svelte 4 reactivity (`export let`, `$:`) is disallowed by compiler config.
- Product views must calculate and display all 5 pricing tiers (`Retail`, `Tier 1`, `Tier 2`, `Tier 3`, `Preferred`) in USD (`en-US`) from `landedCost` and `costCalculation` coefficients (`OVW-02`, `PNL-06`).
- Remove the unused library packaging step (`prepack` / `svelte-package` / `publint`) from `npm run build` in `package.json` when polishing the build, as this is a standalone web application rather than an npm library (`ARCH-02`).
- Server-to-backend requests in `+page.server.ts` must forward the incoming request `cookie` header so backend endpoints authenticate the dealer session.

## Boundaries (What Agents Must Never Do)

- Never bypass, disable, or weaken the Better Auth session guard in `src/hooks.server.ts`; every route except `/login` and `/api/*` requires an authenticated session (`OVW-05`, `AUTH-01`).
- Never hardcode credentials, API keys, session tokens, or override production Cloud Run URLs in tracked source files (`OVW-06`).
- Never run `deploy.sh` or `gcloud run deploy` without explicit user approval.
- Never implement direct payment capture/checkout flows or ATC admin/sales-rep approval screens in this repository (`001-overview.md`, `006-order-management.md`).
- Never implement speculative UI or mock data structures for `/solutions` or `/accessories` before their product schemas and backend endpoints are finalized (`007-solutions-and-accessories.md`).

## Gotchas

- **Dual Vitest projects:** `vite.config.ts` defines two test projects with `expect: { requireAssertions: true }` — `client` (`*.svelte.{test,spec}.{js,ts}` in headless Chromium via Playwright) and `server` (`*.{test,spec}.{js,ts}` in Node). Every test must execute at least one `expect(...)` assertion.
- **Known polish items in specs:**
  - `Dockerfile` line 19 has `COPY --from=builder /app/node_modules node_modules?` (trailing `?` typo).
  - `src/lib/model/profile.ts` defines `businessInfo: BusinessInfo`, while `src/routes/+page.svelte` reads `data.user?.business`, `data.user?.dba`, and comma-separated `data.user?.address`.
  - `src/routes/contact-us/+page.svelte` line 37 resets `data.user = result.data ?? null` after form submission, clearing the pre-filled user name and email.

@EXPERIENCE.md
