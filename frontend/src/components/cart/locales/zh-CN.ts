// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { registerTranslations } from '@shopverse/sdk-frontend';
import type { Dictionary } from '@shopverse/sdk-frontend';

/**
 * Simplified Chinese (zh-CN) strings for CartSidebar.
 *
 * Host registration example:
 *   import { setLocale } from '@shopverse/sdk-frontend';
 *   import { registerCartZhCN } from './locales/zh-CN';
 *
 *   registerCartZhCN();
 *   setLocale('zh-CN');
 *
 * CartSidebar registers on module load. Locale selection stays with
 * the host (store config / request negotiation).
 */
export const cartZhCN: Dictionary = {
  'plugin.cart.title': '我的购物袋',
  'plugin.cart.loginView': '登录后查看购物袋',
  'plugin.cart.login': '登录',
  'plugin.cart.emptyTitle': '购物袋是空的',
  'plugin.cart.emptyHint': '添加商品开始购物',
  'plugin.cart.shopNow': '立即购物',
  'plugin.cart.saveForLaterTitle': '稍后购买',
  'plugin.cart.savedForLaterHeading': '稍后购买',
  'plugin.cart.moveToBag': '移入购物袋',
  'plugin.cart.remove': '删除',
  'plugin.cart.subtotal': '小计（{count} 件）',
  'plugin.cart.shippingNote': '运费和税费在结账时计算',
  'plugin.cart.checkout': '去结账',
  'plugin.cart.continueShopping': '继续购物',
  'plugin.cart.removedFromBag': '已从购物袋中删除',
  'plugin.cart.itemRemoved': '商品已删除',
  'plugin.cart.savedForLater': '已保存到稍后购买',
  'plugin.cart.saveForLaterFailed': '保存到稍后购买失败',
  'plugin.cart.movedToBag': '已移入购物袋',
  'plugin.cart.moveToBagFailed': '移入购物袋失败',
};

/** Register the zh-CN cart strings with the frontend i18n runtime. */
export function registerCartZhCN(): void {
  registerTranslations('zh-CN', cartZhCN);
}
