---
paths:
  - "src/**/*.svelte"
---

When editing Svelte components in `src/`:
- Use Svelte 5 runes mode exclusively (`$props`, `$state`, `$derived`); never use Svelte 4 `export let` or `$:` syntax (`ARCH-01`).
- Reuse shared glassmorphic primitives in `src/lib/components/` (`Card.svelte`, `ProductCard.svelte`, `SelectInput.svelte`, `TextInput.svelte`, `SubmissionDialog.svelte`) and style constants in `src/lib/styles/styles.ts` (`ARCH-05`).
- Product pricing displays must calculate and show all 5 tiers (`Retail Price`, `Tier 1 Price`, `Tier 2 Price`, `Tier 3 Price`, `Preferred Tier Price`) in USD currency format (`OVW-02`, `PNL-06`).
- Never implement speculative UI or mock data on `/solutions` or `/accessories` until their specifications in `.agents/specs/007-solutions-and-accessories.md` are finalized.
