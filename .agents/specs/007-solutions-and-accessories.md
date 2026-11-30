# 007. Complete Solutions and Accessories Catalogs

Status: draft
Depends on: 001-overview, 002-architecture-and-api, 004-panels-catalog, 006-order-management

## Context

The dealer portal navigation (`+layout.svelte`) and home page (`+page.svelte`) link to two additional product categories alongside LED Panels: **Complete Solutions** (`/solutions`) and **Accessories** (`/accessories`). Both routes currently exist as placeholder headings (`<h1>The Solutions Page</h1>` and `<h1>Accessories Page</h1>`). Their specific product structures, filtering dimensions, and order configuration integration are planned for the third delivery milestone after existing features are polished and `/orders` is implemented.

## Goals

- Replace the placeholder pages at `/solutions` and `/accessories` with authenticated, glassmorphic catalog views matching the portal's design language.
- Integrate Complete Solutions and Accessories with the backend API (`PUBLIC_API_URL`) and allow dealers to include eligible items when configuring orders in `/orders`.

## Non-goals

- Implementing speculative UI or mock data structures for `/solutions` or `/accessories` before their product schemas and business rules are finalized.

## Requirements

1. **SOL-01 (Solutions Route & Navigation):** `src/routes/solutions/+page.svelte` (and its server load function) must be accessible from the desktop `Solutions` navigation dropdown, mobile `Products` drawer, and home page `"View Solutions"` module, protected by the Better Auth session guard.
2. **SOL-02 (Accessories Route & Navigation):** `src/routes/accessories/+page.svelte` (and its server load function) must be accessible from the desktop `Accessories` navigation dropdown, mobile `Products` drawer, and home page `"View Accessories"` module, protected by the Better Auth session guard.
3. **SOL-03 (Design & Pricing Consistency):** Once backend endpoints and schemas are defined, both catalog pages must use the portal's shared glassmorphic components (`Card`, `ProductCard`, `SelectInput`, `TextInput`) and follow the 5-tier pricing visibility rule (`OVW-02`) where applicable.

## Done when

- The product data schemas, filtering rules, and order configuration interactions for `/solutions` and `/accessories` are finalized, specified in detail, and implemented against `PUBLIC_API_URL`.

## Open questions

- **Complete Solutions (`/solutions`):** Still to be determined — whether Solutions are pre-packaged display bundles (by screen size, resolution, or vertical market), an interactive display configurator, or vertical market solution showcases, and what backend API endpoints provide them.
- **Accessories (`/accessories`):** Still to be determined — what accessory categories (controllers/processors, mounting hardware, cabling, spares), specifications, compatibility mappings to panel series, tier pricing coefficients, and backend API endpoints will be used.
