// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Simplified Chinese (zh-CN) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsZhCN } from './locales/zh-CN';
 *
 *   registerPriceAlertsZhCN();
 *   setLocale('zh-CN');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsZhCN: Dictionary = {
  'plugin.priceAlerts.cta': '降价时通知我',
  'plugin.priceAlerts.remove': '取消降价提醒',
  'plugin.priceAlerts.set': '提醒已设置！价格下跌 10% 时我们会通过邮件通知您。',
  'plugin.priceAlerts.removed': '降价提醒已取消',
};

/** Register the zh-CN price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsZhCN(): void {
  registerTranslations('zh-CN', priceAlertsZhCN);
}
