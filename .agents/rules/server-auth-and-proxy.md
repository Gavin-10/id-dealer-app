---
paths:
  - "src/hooks.server.ts"
  - "src/routes/**/+*.ts"
---

When editing `src/hooks.server.ts` or SvelteKit server endpoints/load functions (`+page.server.ts`, `+layout.server.ts`, `+server.ts`):
- Never weaken or bypass the Better Auth session check in `src/hooks.server.ts`; every route except `/login` and `/api/*` must require a valid session and redirect unauthenticated requests with HTTP `302` to `/login` (`OVW-05`, `AUTH-01`).
- Always forward the incoming `cookie` header (`request.headers.get('cookie') ?? ''`) when making authenticated requests to backend API endpoints (`OVW-06`, `ARCH-03`).
- Never hardcode credentials, API keys, or session secrets in server files.
