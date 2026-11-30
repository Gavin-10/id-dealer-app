---
name: product-pricing-card
description: Use when building or updating product catalog cards, 5-tier pricing calculations, technical specification groups, or PDF spec sheet downloads.
---

# Product Catalog & 5-Tier Pricing Cards

Serves specifications: `001-overview.md` (`OVW-02`), `004-panels-catalog.md` (`PNL-01` through `PNL-08`), `007-solutions-and-accessories.md` (`SOL-03`).

## Steps

1. **Domain types:** Check `src/lib/model/ledPanels.ts` (`DealerProductRetrieval`, `Products`, `CostCalculation`, `Series`). Keep TypeScript interfaces aligned with the backend API payloads.
2. **5-Tier pricing rule (`OVW-02`, `PNL-06`):**
   - Every authenticated user sees all 5 pricing tiers formatted as USD (`Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })`):
     - `Retail Price`: `landedCost * retailCoefficient`
     - `Tier 1 Price`: `landedCost * tierOneCoefficient`
     - `Tier 2 Price`: `landedCost * tierTwoCoefficient`
     - `Tier 3 Price`: `landedCost * tierThreeCoefficient`
     - `Preferred Tier Price`: `landedCost * prefferredCoefficient`
3. **Active vs. Legacy sorting (`PNL-05`):**
   - Separate active products (`status.status === 'Active'`) under `"Available Panels:"` from non-active products (`status.status !== 'Active'`) under `"Legacy Panels:"`.
4. **Technical specification groups (`PNL-07`):**
   - Keep specifications organized across the 7 standard groups in `src/lib/components/ProductCard.svelte` (Optical & LED, Video performance, Color & contrast, Electrical, Physical dimensions with `Diagonal (inches) * 25.4` mm conversion, Viewing & lifetime, Environmental & service).
5. **Spec sheet download (`PNL-08`):**
   - Enable the download button only when `product.hasSpecSheet === true`, fetching `${PUBLIC_API_URL}/resources/specSheet/${product.partNumber}` as a blob and saving as `${product.partNumber}.pdf`.
6. **Verify:** Add or update tests in `src/` and run `./.agents/scripts/check.sh`.
