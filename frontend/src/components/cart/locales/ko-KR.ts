// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Korean (ko-KR) strings for CartSidebar.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerCartKo } from './locales/ko-KR';
 *
 *   registerCartKo();
 *   setLocale('ko-KR');
 *
 * CartSidebar registers on module load. Locale selection stays with
 * the host (store config / request negotiation).
 */
export const cartKo: Dictionary = {
  'plugin.cart.title': '내 가방',
  'plugin.cart.loginView': '가방을 보려면 로그인하세요',
  'plugin.cart.login': '로그인',
  'plugin.cart.emptyTitle': '가방이 비어 있습니다',
  'plugin.cart.emptyHint': '상품을 추가해 쇼핑을 시작하세요',
  'plugin.cart.shopNow': '지금 쇼핑하기',
  'plugin.cart.saveForLaterTitle': '나중에 구매',
  'plugin.cart.savedForLaterHeading': '나중에 구매',
  'plugin.cart.moveToBag': '가방에 담기',
  'plugin.cart.remove': '삭제',
  'plugin.cart.subtotal': '소계 ({count}개 상품)',
  'plugin.cart.shippingNote': '배송비와 세금은 결제 시 계산됩니다',
  'plugin.cart.checkout': '결제하기',
  'plugin.cart.continueShopping': '계속 쇼핑하기',
  'plugin.cart.removedFromBag': '가방에서 삭제되었습니다',
  'plugin.cart.itemRemoved': '상품이 삭제되었습니다',
  'plugin.cart.savedForLater': '나중에 구매로 저장되었습니다',
  'plugin.cart.saveForLaterFailed': '나중에 구매로 저장하지 못했습니다',
  'plugin.cart.movedToBag': '가방에 담겼습니다',
  'plugin.cart.moveToBagFailed': '가방에 담지 못했습니다',
};

/** Register the ko-KR cart strings with the frontend i18n runtime. */
export function registerCartKo(): void {
  registerTranslations('ko-KR', cartKo);
}
