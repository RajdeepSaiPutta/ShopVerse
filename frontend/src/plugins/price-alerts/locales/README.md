# Price alert locales: registration guide

Dictionaries in this directory translate the four `plugin.priceAlerts.*`
strings used by `PriceAlertWidget.tsx`: the two button labels (`cta`,
`remove`) and the two confirmation toasts (`set`, `removed`).

## Register a dictionary

The plugin entry (`../index.ts`) registers the bundled `de-DE` dictionary
on load. To use another dictionary from host code, register it yourself
through `@shopverse/sdk-frontend` and select the locale:

```ts
import { setLocale } from '@shopverse/sdk-frontend';
import { registerPriceAlertsDeDE } from './de-DE';

registerPriceAlertsDeDE();
setLocale('de-DE');
```

Later `registerTranslations` calls merge over earlier keys for a locale,
so a host can override individual strings without forking the dictionary.

## Locale selection stays with the host

Registering a dictionary does not change the active locale. The host
(store config, request init, or user preference) calls `setLocale` —
see the SSR note in `packages/sdk-frontend/src/i18n.ts` for the current
single-default-locale model.

## English fallback

Every widget call passes an English default:
`t('plugin.priceAlerts.cta', 'Alert me when price drops')`. If the active
locale has no translation for a key, the widget shows that English text.
Missing keys never render raw key names.

## Adding a locale

1. Copy `de-DE.ts` to `<locale>.ts` and translate the four keys. Keep the
   `10` threshold and the email mention in the `set` confirmation.
2. Export a `register…` helper that calls `registerTranslations`.
3. Import and call it from `../index.ts` (or register from host code).
4. Add cases under `__tests__/` mirroring `de-DE.test.ts`: key coverage,
   active-locale translation, threshold text, missing-key fallback.
