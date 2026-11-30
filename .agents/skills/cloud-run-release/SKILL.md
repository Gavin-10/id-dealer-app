---
name: cloud-run-release
description: Use when preparing or verifying a production build and Docker container image for Google Cloud Run deployment (dealer-site).
---

# Cloud Run Build & Release Verification

Serves specifications: `001-overview.md` (`OVW-04`, `OVW-08`), `002-architecture-and-api.md` (`ARCH-01`, `ARCH-02`).

## Steps

1. **Audit `package.json` and `Dockerfile`:**
   - Confirm `@sveltejs/adapter-node` is configured in `svelte.config.ts` and `vite.config.ts`.
   - Ensure `npm run build` runs `vite build` cleanly (without unnecessary npm library packaging steps if removed per `002-architecture-and-api.md`).
   - Verify `Dockerfile` builds on `node:24-alpine`, sets `PUBLIC_API_URL` and `PUBLIC_FRONTEND_URL`, copies `/app/build` and `/app/node_modules` cleanly (fixing any `node_modules?` typo), exposes `PORT=8080`, and runs `CMD ["node", "build"]`.
2. **Run the quality & container verification script:**
   - Call `./.agents/scripts/verify-docker.sh` (which runs `./.agents/scripts/check.sh` followed by `docker build -t id-dealer-app:verify .`).
3. **Deployment boundary:**
   - Never run `deploy.sh` or `gcloud run deploy dealer-site --source .` without explicit user approval in the current turn.
