// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Korean (ko-KR) strings for PriceAlertWidget.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerPriceAlertsKo } from './locales/ko-KR';
 *
 *   registerPriceAlertsKo();
 *   setLocale('ko-KR');
 *
 * The plugin entry (../index.ts) registers on import. Locale selection
 * stays with the host (store config / request negotiation).
 */
export const priceAlertsKo: Dictionary = {
  'plugin.priceAlerts.cta': '가격이 내릴 때 알려 주세요',
  'plugin.priceAlerts.remove': '가격 알림 삭제',
  'plugin.priceAlerts.set': '알림이 설정되었습니다! 가격이 10% 하락하면 이메일로 알려 드릴게요.',
  'plugin.priceAlerts.removed': '가격 알림이 삭제되었습니다',
};

/** Register the ko-KR price-alert strings with the frontend i18n runtime. */
export function registerPriceAlertsKo(): void {
  registerTranslations('ko-KR', priceAlertsKo);
}
