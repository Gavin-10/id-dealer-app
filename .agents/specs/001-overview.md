# 001. Project Overview

Status: draft
Kind: software
Depends on: none

## Context

The Imagine Displays Dealer Portal (`id-dealer-app`) is a B2B web application built for authorized Imagine Displays dealers. It enables dealers to self-serve LED display product specifications, view tier-based pricing across all dealer tiers, download technical spec sheets, manage their business profile and tier requests, submit inquiries, and configure and track order requests without manual sales rep intervention for routine lookups. Administrative and sales rep approval workflows live in a separate internal system (the ATC project) and are served by an external backend API.

## Goals

- Provide authorized dealers with gated, authenticated access to Imagine Displays product catalogs, technical specifications, and downloadable PDF spec sheets.
- Display calculated pricing across all five pricing tiers (`Retail`, `Tier 1`, `Tier 2`, `Tier 3`, and `Preferred`) for products based on landed cost and tier coefficients.
- Allow dealers to manage their business profile, update account credentials, request dealer tier changes, and submit support inquiries.
- Enable dealers to configure draft order requests, submit them to Imagine Displays, and track order statuses (`Configured`, `Pending`, `Active`, and `Order History`).
- Deliver a responsive desktop and mobile experience using a consistent glassmorphic design language.

## Non-goals

- Direct online e-commerce checkout or payment processing (credit card/ACH); orders are configured and submitted as requests to Imagine Displays.
- Administrative or sales-rep management screens (such as approving tier requests, creating dealer accounts, or accepting pending orders), which belong to the separate ATC project.
- Unauthenticated public product browsing; all routes outside `/login` and `/api` require an active session.
- Backend database storage or business logic ownership within this repository; persistence is handled by the external backend API service (`PUBLIC_API_URL`).

## Requirements

1. **OVW-01 (Users & Roles):** The portal must serve authorized Imagine Displays dealers assigned to one of four dealer tiers (`tier1`, `tier2`, `tier3`, `preferred`), while sales reps and administrators may log in with valid accounts to view the same dealer-facing catalog and pricing.
2. **OVW-02 (Pricing Visibility):** Product views must display all 5 calculated prices (`Retail Price`, `Tier 1 Price`, `Tier 2 Price`, `Tier 3 Price`, and `Preferred Tier Price`) in USD currency format for every authenticated user.
3. **OVW-03 (Scale & Concurrency):** The application must support B2B dealer traffic of tens to hundreds of active dealers and up to 50 concurrent users via stateless container instances.
4. **OVW-04 (Platform & Deployment):** The application must build as a Node.js 24 Alpine Docker container listening on port `8080` and deploy to Google Cloud Run (`us-central1`) as the `dealer-site` service.
5. **OVW-05 (Authentication & Access Control):** Every application route except `/login`, `/forgot-password`, and `/api/*` must require a valid Better Auth session; unauthenticated requests must redirect with HTTP `302` to `/login`, and authenticated requests to `/login` or `/forgot-password` must redirect with HTTP `302` to `/`.
6. **OVW-06 (Data & Privacy):** The portal must protect B2B business profile information, pricing coefficients, and order configurations in transit over HTTPS and forward session cookies securely to the backend API without exposing credentials in client code.
7. **OVW-07 (Delivery Priority):** Work must proceed in this priority order:
   1. Polish and verify existing features (Authentication, Profile, Panels Catalog, Contact Us).
   2. Implement Order Configuration and Lifecycle Tracking (`/orders`).
   3. Define and implement Complete Solutions (`/solutions`) and Accessories (`/accessories`).
8. **OVW-08 (Quality & Verification):** All code must pass TypeScript and Svelte type-checking (`npm run check`), Prettier and ESLint checks (`npm run lint`), and Vitest server unit tests plus Playwright browser component tests (`npm test`).

## Done when

- Existing dealer portal flows (login, profile management, panel series browsing, spec sheet download, and contact form) pass all type, lint, and automated test checks.
- Order configuration and status tracking (`/orders`) and the remaining catalog sections (`/solutions`, `/accessories`) are specified and implemented against the backend API.
- The container image builds cleanly and deploys to Google Cloud Run.

## Open questions

- Detailed functional requirements and data models for `/solutions` and `/accessories` are still to be determined (tracked in `007-solutions-and-accessories.md`).
- Exact backend API endpoints and payload schemas for saving and submitting configured orders in `/orders` (tracked in `006-order-management.md`).
