// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * French (fr) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsFr } from './locales/fr';
 *
 *   registerPriceAlertsFr();
 *   setLocale('fr');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsFr: Dictionary = {
  'plugin.priceAlerts.cta': 'Me prévenir quand le prix baisse',
  'plugin.priceAlerts.remove': 'Supprimer l’alerte de prix',
  'plugin.priceAlerts.set': 'Alerte définie ! Nous vous enverrons un e-mail quand le prix baissera de 10 %.',
  'plugin.priceAlerts.removed': 'Alerte de prix supprimée',
};

/** Register the fr price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsFr(): void {
  registerTranslations('fr', priceAlertsFr);
}
