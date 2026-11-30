# 004. LED Panels Catalog

Status: draft
Depends on: 001-overview, 002-architecture-and-api

## Context

The LED Panels Catalog (`/panels` and `/panels/[series]`) is the core product discovery and specification tool in the dealer portal. Dealers browse Imagine Displays panel series, filter by indoor/outdoor group and vertical market application, view series descriptions and ideal applications, inspect individual active and legacy panel part numbers with full technical specifications and 5-tier pricing, and download PDF spec sheets.

## Goals

- Enable fast filtering and text search of LED panel series by series name, vertical market, and indoor/outdoor group.
- Present detailed series overview pages separating active panels from legacy panels.
- Calculate and display all five pricing tiers alongside complete cabinet, optical, electrical, and environmental specifications for each panel part number.
- Provide one-click PDF spec sheet downloads when available for a part number.

## Non-goals

- Editing product specifications, landed costs, or tier coefficients from within the dealer portal (managed in the ATC system).

## Requirements

1. **PNL-01 (Series List Loading):** `src/routes/panels/+page.server.ts` must read optional `market` and `group` URL query parameters and fetch the list of panel series from `${PUBLIC_API_URL}/series`.
2. **PNL-02 (Series Filtering & Search):** `src/routes/panels/+page.svelte` must filter displayed series client-side by:
   - Case-insensitive substring match on `seriesModel` via the search input;
   - Selected vertical market from 8 options: `All Markets`, `Commercial`, `Education`, `Government`, `House of Worship`, `Residential`, `Visitor Experience`, `Virtual Production/Cinema` (matching entries in `series.applications`);
   - Selected group from 3 options: `All Groups`, `Indoor`, `Outdoor` (matching `series.group.group`);
   - A `Clear` button that resets `searchVal` to `""`, `selectedMarket` to `"All Markets"`, and `selectedGroup` to `"All Groups"` and re-runs the filter.
3. **PNL-03 (Series Grid Display):** Each matching series must render a `Card` linking to `/panels/{seriesModel}` showing the series photo, `seriesModel` title, subtitle `"{_count.products} panels in this series!"`, and `shortDescription`, or `"No Panels Available"` when no series match.
4. **PNL-04 (Series Detail Loading):** `src/routes/panels/[series]/+page.server.ts` must fetch series product data from `/api/extauth/products/{series}` typed as `DealerProductRetrieval`.
5. **PNL-05 (Series Detail Layout):** `src/routes/panels/[series]/+page.svelte` must display:
   - The series hero banner image (`photoUrl`);
   - General series descriptions (`!isVerticalMarket`);
   - Vertical market application blurbs (`isVerticalMarket`) under `"Ideal Applications In:"`;
   - `"Available Panels:"` for products where `status.status === "Active"`;
   - `"Legacy Panels:"` for products where `status.status !== "Active"`.
6. **PNL-06 (5-Tier Pricing Calculation):** `ProductCard.svelte` must compute and display all 5 prices in USD currency (`en-US`, `USD`) by multiplying `product.landedCost` by the respective `costCalculation` coefficients:
   - `Retail Price`: `landedCost * retailCoefficient`
   - `Tier 1 Price`: `landedCost * tierOneCoefficient`
   - `Tier 2 Price`: `landedCost * tierTwoCoefficient`
   - `Tier 3 Price`: `landedCost * tierThreeCoefficient`
   - `Preferred Tier Price`: `landedCost * prefferredCoefficient`
7. **PNL-07 (Technical Specification Groups):** `ProductCard.svelte` must display the panel's `partNumber`, `status.status`, and grouped specifications:
   - Optical & LED: `Pixel Pitch`, `LED Type`, `Group`, `Brightness`, `Cabinet Aspect Ratio`
   - Video performance: `Frame Rates`, `Refresh Rate`, `Total Pixels`, `Bit Depth`
   - Color & contrast: `Color Temperature`, `Contrast Ratio`, `Gray Scale / Colors`
   - Electrical: `Power Consumption - Avg (W)`, `Power Consumption - Max (W)`, `Input Voltage Range (V)`
   - Physical dimensions: `Height (mm)`, `Width (mm)`, `Depth (mm)`, `Diagonal (mm)` (converted from `Diagonal (inches) * 25.4`), `Weight per Cabinet (Lbs)`, `Weight per Cabinet (kg)`
   - Viewing & lifetime: `Dimming Capability`, `Lifetime (hours)`, `Viewing Angle (H/V)`
   - Environmental & service: `Operating Temperature C`, `Storage Temperature`, `Ingress Protection (Front/Rear)`, `Serviceability`
8. **PNL-08 (Spec Sheet Download):** `ProductCard.svelte` must enable the `Download` button when `product.hasSpecSheet` is `true` (and disable it otherwise), fetching `${PUBLIC_API_URL}/resources/specSheet/${product.partNumber}` as a blob and triggering a browser download named `${product.partNumber}.pdf`.

## Done when

- Navigating to `/panels` with or without URL query parameters filters the series list accurately, and `Clear` restores the full list.
- Navigating to `/panels/[series]` displays series descriptions, market applications, active panels, legacy panels, all 5 tier prices, technical details, and working PDF spec sheet downloads.

## Open questions

- Whether a quick action (e.g., "Add to Configured Order" or "Configure Order with this Panel") should be added directly to `ProductCard.svelte` once `/orders` (`006-order-management.md`) is implemented.
