# ShopVerse Singapore region pack

Registers a flat 9% GST `TaxStrategy` for Singapore deployments. The rate has been 9% since 1 Jan 2024 (IRAS). TaxStrategy is single-mode, so only one region pack may be active at a time.

## Enabling

In `backend/plugins.config.ts`:

1. Set this pack to `enabled: true`:

   ```ts
   {
     id: '@shopverse/plugin-singapore',
     source: 'workspace',
     workspacePath: './plugins/shopverse-singapore/src',
     enabled: true, // was false
   }
   ```

2. Set `enabled: false` on the other region packs (`@shopverse/plugin-india`, `@shopverse/plugin-us`).

With no region pack enabled, orders fall back to `StoreSettings.taxRate`.

## Money and locale notes

- Currency is SGD. Format amounts with `Intl.NumberFormat('en-SG', { style: 'currency', currency: 'SGD' })`, or the frontend SDK `formatCurrency(amount, 'SGD', 'en-SG')`.
- Singapore addresses use 6-digit postal codes (for example `238801`). Validate the format in storefront address forms; this pack does not enforce it.

## Non-goals

Category-based GST rates, import GST and reverse-charge accounting, InvoiceNow e-invoicing, and postal-code serviceability are roadmap items. This pack registers the flat rate only.

## Tests

From this directory: `npm test` (jest over `src/*.spec.ts`).
