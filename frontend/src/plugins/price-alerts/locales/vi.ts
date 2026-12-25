// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Vietnamese (vi) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsVi } from './locales/vi';
 *
 *   registerPriceAlertsVi();
 *   setLocale('vi');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsVi: Dictionary = {
  'plugin.priceAlerts.cta': 'Thông báo khi giá giảm',
  'plugin.priceAlerts.remove': 'Xóa cảnh báo giá',
  'plugin.priceAlerts.set': 'Đã đặt cảnh báo! Chúng tôi sẽ gửi email khi giá giảm 10%.',
  'plugin.priceAlerts.removed': 'Đã xóa cảnh báo giá',
};

/** Register the vi price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsVi(): void {
  registerTranslations('vi', priceAlertsVi);
}
