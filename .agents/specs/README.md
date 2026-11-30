# Imagine Displays Dealer Portal Specifications

The Imagine Displays Dealer Portal (`id-dealer-app`) is a **software** project: a B2B SvelteKit web application where authorized dealers browse LED display products, view 5-tier pricing and technical specifications, download spec sheets, manage their business profile, and configure and track order requests.

## Specifications in Execution Order

1. [001-overview.md](./001-overview.md) — Project purpose, target users, shared platform (Google Cloud Run), security, 5-tier pricing visibility, delivery milestones, and quality gates.
2. [002-architecture-and-api.md](./002-architecture-and-api.md) — SvelteKit 5 runes architecture, Tailwind CSS v4 glassmorphic UI components, responsive desktop/mobile navigation, and `/api/[...path]` backend proxy.
3. [003-authentication-and-profile.md](./003-authentication-and-profile.md) — Better Auth email/password sign-in, session route protection, password change, dealer profile management, and tier change requests.
4. [004-panels-catalog.md](./004-panels-catalog.md) — LED panel series search and filtering by market/group, series details, active vs. legacy products, 5-tier pricing calculation, technical specs, and PDF spec sheet downloads.
5. [005-contact-and-support.md](./005-contact-and-support.md) — Pre-filled dealer contact form submission, one-click email copy, appointment address/phone details, and social media links.
6. [006-order-management.md](./006-order-management.md) — Configuring draft orders (products, quantities, display dimensions/cabinet grid, project notes), submitting requests to Imagine Displays, and tracking Configured, Pending, Active, and Historical orders.
7. [007-solutions-and-accessories.md](./007-solutions-and-accessories.md) — Complete Solutions (`/solutions`) and Accessories (`/accessories`) catalog routes and open questions to be determined.
