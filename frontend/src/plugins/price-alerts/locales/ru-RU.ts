// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Russian (ru-RU) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsRuRU } from './locales/ru-RU';
 *
 *   registerPriceAlertsRuRU();
 *   setLocale('ru-RU');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsRuRU: Dictionary = {
  'plugin.priceAlerts.cta': 'Сообщить о снижении цены',
  'plugin.priceAlerts.remove': 'Убрать оповещение о цене',
  'plugin.priceAlerts.set': 'Напишем на почту, когда цена снизится на 10%.',
  'plugin.priceAlerts.removed': 'Оповещение о цене удалено',
};

/** Register the ru-RU price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsRuRU(): void {
  registerTranslations('ru-RU', priceAlertsRuRU);
}
