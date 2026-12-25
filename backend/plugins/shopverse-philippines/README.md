# ShopVerse Philippines region pack

Registers a flat 12% VAT `TaxStrategy` for Philippines deployments. VAT is 12% on taxable sales in the Philippines. TaxStrategy is single-mode, so only one region pack may be active at a time.

## Enabling

In `backend/plugins.config.ts`:

1. Set this pack to `enabled: true`:

   ```ts
   {
     id: '@shopverse/plugin-philippines',
     source: 'workspace',
     workspacePath: './plugins/shopverse-philippines/src',
     enabled: true, // was false
   }
   ```

2. Set `enabled: false` on the other region packs (`@shopverse/plugin-india`, `@shopverse/plugin-us`, `@shopverse/plugin-singapore`).

With no region pack enabled, orders fall back to `StoreSettings.taxRate`.

## Money and locale notes

- Currency is PHP. Format amounts with `Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })`, or the frontend SDK `formatCurrency(amount, 'PHP', 'en-PH')`.
- Philippine addresses use 4-digit postal codes (for example `1000` for Manila). Validate the format in storefront address forms; this pack does not enforce it.

## Non-goals

Category-based VAT rates, zero-rated and exempt handling, and BIR invoice formatting are roadmap items. This pack registers the flat rate only.

## Tests

From this directory: `npm test` (jest over `src/*.spec.ts`).
