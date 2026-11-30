---
name: order-workflow
description: Use when implementing or updating the 4-stage B2B order lifecycle (Configured, Pending, Active, Order History) and draft order configurator on /orders.
---

# B2B Order Configuration & Lifecycle Workflow

Serves specifications: `001-overview.md` (`OVW-07`), `003-authentication-and-profile.md` (`AUTH-05`), `004-panels-catalog.md`, `006-order-management.md` (`ORD-01` through `ORD-05`).

## Steps

1. **Review `006-order-management.md`:**
   - Dealers do not pay online; they create draft **Configured Orders**, submit them to Imagine Displays as **Pending Orders**, and track **Active Orders** and **Order History**.
   - Confirm backend API endpoints and payload schemas on `PUBLIC_API_URL` before wiring persistence if any open questions in `006-order-management.md` remain.
2. **Lifecycle sections (`ORD-01`):**
   - Structure `src/routes/orders/+page.svelte` around the four status categories: `Configured Orders`, `Pending Orders`, `Active Orders`, and `Order History`.
3. **Draft order configurator (`ORD-02`, `ORD-03`):**
   - Support adding panel part numbers and quantities (from `ProductCard.svelte` or directly inside `/orders`), configuring display dimensions / cabinet grids (`width x height`), calculating estimated tier pricing, and entering project notes.
   - Allow dealers to edit items/quantities/dimensions/notes, save draft changes, or cancel/delete a `Configured Order`.
4. **Submit order request (`ORD-04`):**
   - Submit a valid `Configured Order` via `+page.server.ts` form action or `/api/[...path]` proxy to transition it to `Pending Orders`, and show `SubmissionDialog.svelte` confirmation feedback.
5. **Dashboard consistency (`ORD-05`, `AUTH-05`):**
   - Ensure order counts on `src/routes/+page.svelte` (`Total Orders`, `Active Orders`, `Pending Orders`) reflect the backend state.
6. **Verify:** Write Vitest server and browser tests covering all four states and run `./.agents/scripts/check.sh`.
