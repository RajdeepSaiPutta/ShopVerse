# ShopVerse Malaysia region pack

Registers a configurable SST (Sales and Service Tax) `TaxStrategy` for Malaysia deployments. TaxStrategy is single-mode, so only one region pack may be active at a time.

## Enabling

In `backend/plugins.config.ts`:

1. Set this pack to `enabled: true`:

   ```ts
   {
     id: '@shopverse/plugin-malaysia',
     source: 'workspace',
     workspacePath: './plugins/shopverse-malaysia/src',
     enabled: true, // was false
   }
   ```

2. Set `enabled: false` on the other region packs (`@shopverse/plugin-india`, `@shopverse/plugin-us`).

With no region pack enabled, orders fall back to `StoreSettings.taxRate`.

## Rate configuration

The default SST rate is 8%. Override it without a rebuild by setting the `SHOPVERSE_MY_SST_RATE` environment variable (for example `0.06`). The strategy reads the variable on every compute call, so a restart is not needed. Missing, non-numeric, or negative values fall back to the default 8%.

## Money and locale notes

- Currency is MYR. Format amounts with `Intl.NumberFormat('ms-MY', { style: 'currency', currency: 'MYR' })`, or the frontend SDK `formatCurrency(amount, 'MYR', 'ms-MY')`. English (`en-MY`) formatting works through the same Intl path.
- Addresses use Malaysian state/federal-territory names (`MALAYSIAN_STATES` in `src/malaysia-address.ts`) and 5-digit postcodes. `isValidMalaysianPostcode` checks the format at form level.
- Phone numbers normalize to `+60…` form through `normalizeMalaysianPhone`. It accepts `+60`, `60`, or local `0`-prefixed input and leaves other country codes invalid.

## Non-goals

Sales-tax vs service-tax splits by category, SST-02 reporting formats, and state-based delivery rules are roadmap items. This pack registers the flat configurable rate plus address helpers only. No live payment-gateway credentials and no merchant accounts are involved; gateway integration stays out of scope.

## Tests

From this directory: `npm test` (jest over `src/*.spec.ts`).
