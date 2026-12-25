// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Vietnamese (vi) strings for CartSidebar.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerCartVi } from './locales/vi';
 *
 *   registerCartVi();
 *   setLocale('vi');
 *
 * CartSidebar registers on module load. Locale selection stays with
 * the host (store config / request negotiation).
 */
export const cartVi: Dictionary = {
  'plugin.cart.title': 'Túi của tôi',
  'plugin.cart.loginView': 'Đăng nhập để xem túi',
  'plugin.cart.login': 'Đăng nhập',
  'plugin.cart.emptyTitle': 'Túi của bạn đang trống',
  'plugin.cart.emptyHint': 'Thêm sản phẩm để bắt đầu',
  'plugin.cart.shopNow': 'Mua sắm ngay',
  'plugin.cart.saveForLaterTitle': 'Lưu để mua sau',
  'plugin.cart.savedForLaterHeading': 'Đã lưu để mua sau',
  'plugin.cart.moveToBag': 'Chuyển vào túi',
  'plugin.cart.remove': 'Xóa',
  'plugin.cart.subtotal': 'Tạm tính ({count} sản phẩm)',
  'plugin.cart.shippingNote': 'Phí vận chuyển và thuế được tính khi thanh toán',
  'plugin.cart.checkout': 'Tiến hành thanh toán',
  'plugin.cart.continueShopping': 'Tiếp tục mua sắm',
  'plugin.cart.removedFromBag': 'Đã xóa khỏi túi',
  'plugin.cart.itemRemoved': 'Đã xóa sản phẩm',
  'plugin.cart.savedForLater': 'Đã lưu để mua sau',
  'plugin.cart.saveForLaterFailed': 'Lưu để mua sau thất bại',
  'plugin.cart.movedToBag': 'Đã chuyển vào túi',
  'plugin.cart.moveToBagFailed': 'Chuyển vào túi thất bại',
};

/** Register the vi cart strings with the frontend i18n runtime. */
export function registerCartVi(): void {
  registerTranslations('vi', cartVi);
}
