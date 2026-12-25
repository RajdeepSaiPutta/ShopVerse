// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * German (de-DE) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsDeDE } from './locales/de-DE';
 *
 *   registerPriceAlertsDeDE();
 *   setLocale('de-DE');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 * See README.md in this directory for the full setup guide.
 */
export const priceAlertsDeDE: Dictionary = {
  'plugin.priceAlerts.cta': 'Bei Preissenkung benachrichtigen',
  'plugin.priceAlerts.remove': 'Preisalarm entfernen',
  'plugin.priceAlerts.set': 'Alarm gesetzt! Wir senden Ihnen eine E-Mail, wenn der Preis um 10 % sinkt.',
  'plugin.priceAlerts.removed': 'Preisalarm entfernt',
};

/** Register the de-DE price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsDeDE(): void {
  registerTranslations('de-DE', priceAlertsDeDE);
}
