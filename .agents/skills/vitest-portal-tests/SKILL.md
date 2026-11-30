---
name: vitest-portal-tests
description: Use when writing or debugging Vitest server unit tests (*.spec.ts) and Playwright browser component tests (*.svelte.spec.ts) in this repository.
---

# Writing & Running Portal Tests

Serves specifications: `001-overview.md` (`OVW-08`), `003-authentication-and-profile.md`, `004-panels-catalog.md`, `006-order-management.md`.

## Steps

1. **Choose the right Vitest project (`vite.config.ts`):**
   - **Browser component tests (`client` project):** Name files `src/**/*.svelte.spec.ts` (or `.svelte.test.ts`), excluding `src/lib/server/**`. Runs in headless Chromium via `@vitest/browser-playwright` and `vitest-browser-svelte`.
   - **Server/logic unit tests (`server` project):** Name files `src/**/*.spec.ts` (or `.test.ts`) without `.svelte.`. Runs in Node environment.
2. **Assertions required:**
   - `vite.config.ts` enforces `expect: { requireAssertions: true }`. Every test case must execute at least one `expect(...)` call or it will fail.
3. **Svelte 5 component testing pattern:**
   - Use `render` from `vitest-browser-svelte` and `page` locators from `vitest/browser` (see `src/lib/vitest-examples/Welcome.svelte.spec.ts` for reference).
4. **Run targeted tests during development:**
   - Single file: `npx vitest run <path/to/file.spec.ts>`
   - Server project only: `npx vitest run --project server`
   - Client project only: `npx vitest run --project client`
5. **Run the full verification gate:**
   - Execute `./.agents/scripts/check.sh` to run `npm run check`, `npm run lint`, and `npm test`.
