// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Hong Kong Traditional Chinese (zh-HK) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsZhHK } from './locales/zh-HK';
 *
 *   registerPriceAlertsZhHK();
 *   setLocale('zh-HK');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsZhHK: Dictionary = {
  'plugin.priceAlerts.cta': '降價時通知我',
  'plugin.priceAlerts.remove': '取消降價提示',
  'plugin.priceAlerts.set': '提醒已設定！價格下跌 10% 時，我們會以電郵通知您。',
  'plugin.priceAlerts.removed': '降價提示已取消',
};

/** Register the zh-HK price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsZhHK(): void {
  registerTranslations('zh-HK', priceAlertsZhHK);
}
