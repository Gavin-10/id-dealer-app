# 006. Order Configuration and Management

Status: draft
Depends on: 001-overview, 002-architecture-and-api, 003-authentication-and-profile, 004-panels-catalog

## Context

Dealers do not check out or pay directly on the website. Instead, `/orders` serves as an order configuration and request management workspace. Dealers build and save draft **Configured Orders** (selecting products/part numbers, quantities, display dimensions or cabinet grids, and project notes), submit configured orders as order requests to Imagine Displays (**Pending Orders**), and track orders once processed and accepted by Imagine Displays (**Active Orders**) as well as completed past orders (**Order History**).

```mermaid
stateDiagram-v2
    [*] --> Configured: Dealer creates / edits draft order
    Configured --> Configured: Modify items, grid dimensions, or notes
    Configured --> [*]: Dealer cancels / deletes draft
    Configured --> Pending: Dealer sends order request to Imagine Displays
    Pending --> Active: Processed & accepted by Imagine Displays (ATC)
    Active --> History: Order fulfilled / completed
```

## Goals

- Replace the current `/orders` placeholder (`Cart` and `Placed Orders` stubs) with the four-stage B2B order workflow: `Configured Orders`, `Pending Orders`, `Active Orders`, and `Order History`.
- Allow dealers to create, save, edit, and delete multiple draft `Configured Orders` before submitting them.
- Support adding panel part numbers and quantities (from `ProductCard` or directly within the order configurator) along with display dimensions / cabinet grid (`width x height`) and project details or notes.
- Allow dealers to submit a `Configured Order` to Imagine Displays, transitioning it to `Pending Orders`, and inspect status and details across all four lifecycle categories.

## Non-goals

- Online payment capture, credit card processing, or automated shipping carrier checkout on the portal.
- Administrative approval or transition of `Pending Orders` to `Active Orders` inside this application (performed by Imagine Displays staff in the ATC system).

## Requirements

1. **ORD-01 (Order Lifecycle Sections):** `src/routes/orders/+page.svelte` must organize a dealer's orders into four distinct status sections:
   - **Configured Orders:** Draft orders the dealer is currently building and has not yet sent to Imagine Displays.
   - **Pending Orders:** Order requests submitted by the dealer and awaiting review/processing by Imagine Displays.
   - **Active Orders:** Orders processed and accepted by Imagine Displays that are currently in progress.
   - **Order History:** Completed or closed past orders.
2. **ORD-02 (Draft Order Configuration):** Dealers must be able to create and save multiple draft `Configured Orders`, where each order includes:
   - Selected panel products / part numbers and item quantities (added either from a product card in `/panels/[series]` or inside the `/orders` configurator);
   - Display dimensions / cabinet grid configuration (`width x height`) and calculated or estimated tier pricing based on the dealer's tier;
   - Custom project details, reference name, or notes for Imagine Displays.
3. **ORD-03 (Edit & Cancel Configured Orders):** While an order is in `Configured Orders` status, the dealer must be able to add or remove items, adjust quantities, dimensions, or notes, save changes, or cancel/delete the draft order.
4. **ORD-04 (Submit Order Request):** Dealers must be able to submit any valid `Configured Order` to Imagine Displays via the backend API, moving the order from `Configured Orders` to `Pending Orders` and displaying a confirmation dialog (`SubmissionDialog`).
5. **ORD-05 (Order Tracking & Details View):** For `Pending Orders`, `Active Orders`, and `Order History`, dealers must be able to view the order summary, submitted line items, cabinet grid/dimensions, pricing breakdown, submission/update timestamps, and current status, and the summary counts on the home profile dashboard (`Total Orders`, `Active Orders`, `Pending Orders`) must stay consistent with the backend state.

## Done when

- `/orders` displays `Configured Orders`, `Pending Orders`, `Active Orders`, and `Order History` loaded from the backend API.
- A dealer can create a draft configured order with panel part numbers, quantities, display dimensions/cabinet grid, and project notes, modify or delete it, and submit it as a pending order request to Imagine Displays.
- Automated tests cover creating, editing, canceling, and submitting a configured order and rendering each of the four order status views.

## Open questions

- Exact backend API endpoint paths and JSON request/response schemas on `PUBLIC_API_URL` for CRUD operations on `Configured Orders`, submitting a configured order to `Pending`, and listing orders by status.
- Whether `Pending Orders` can be withdrawn or amended by the dealer before Imagine Displays accepts them in the ATC project, or if cancellation of a `Pending Order` requires contacting support.
