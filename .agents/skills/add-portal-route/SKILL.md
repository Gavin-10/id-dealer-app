---
name: add-portal-route
description: Use when adding or updating an authenticated SvelteKit route (+page.server.ts and +page.svelte) in the Imagine Displays Dealer Portal.
---

# Add or Update a Portal Route

Serves specifications: `001-overview.md` (`OVW-05`, `OVW-06`), `002-architecture-and-api.md` (`ARCH-01`, `ARCH-03`, `ARCH-04`, `ARCH-05`), `003-authentication-and-profile.md`, `005-contact-and-support.md`, `007-solutions-and-accessories.md`.

## Steps

1. **Check the route's specification** in `.agents/specs/` first. Do not build speculative UI for `/solutions` or `/accessories` unless their schemas in `007-solutions-and-accessories.md` are finalized.
2. **Rely on the session guard:** `src/hooks.server.ts` already enforces authentication for every route except `/login` and `/api/*` and populates `event.locals.user` and `event.locals.session`.
3. **Server load & form actions (`src/routes/<route>/+page.server.ts`):**
   - Use SvelteKit `PageServerLoad` and `Actions` types from `./$types`.
   - Call backend endpoints through `fetch('/api/...')` (which uses `src/routes/api/[...path]/+server.ts`) or `${PUBLIC_API_URL}/...`, forwarding the incoming `cookie` header:
     ```ts
     headers: {
       'Content-Type': 'application/json',
       cookie: request.headers.get('cookie') ?? ''
     }
     ```
4. **Page component (`src/routes/<route>/+page.svelte`):**
   - Write exclusively in Svelte 5 runes mode (`let { data } = $props()`, `let stateVar = $state(...)`, `let computed = $derived(...)`).
   - Reuse shared glassmorphic primitives from `src/lib/components/` (`Card.svelte`, `ProductCard.svelte`, `SelectInput.svelte`, `TextInput.svelte`, `SubmissionDialog.svelte`) and style constants from `src/lib/styles/styles.ts`.
   - For forms using `use:enhance`, preserve `data.user` or reload appropriately on reset so pre-filled user fields are not cleared.
5. **Verify:** Run `./.agents/scripts/check.sh` to execute `npm run check`, `npm run lint`, and `npm test`.
