// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { cartZhCN, registerCartZhCN } from '../zh-CN';

const KEYS = [
  'plugin.cart.title',
  'plugin.cart.loginView',
  'plugin.cart.login',
  'plugin.cart.emptyTitle',
  'plugin.cart.emptyHint',
  'plugin.cart.shopNow',
  'plugin.cart.saveForLaterTitle',
  'plugin.cart.savedForLaterHeading',
  'plugin.cart.moveToBag',
  'plugin.cart.remove',
  'plugin.cart.subtotal',
  'plugin.cart.shippingNote',
  'plugin.cart.checkout',
  'plugin.cart.continueShopping',
  'plugin.cart.removedFromBag',
  'plugin.cart.itemRemoved',
  'plugin.cart.savedForLater',
  'plugin.cart.saveForLaterFailed',
  'plugin.cart.movedToBag',
  'plugin.cart.moveToBagFailed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('cart zh-CN dictionary', () => {
  it('covers every cart key used by CartSidebar', () => {
    expect(Object.keys(cartZhCN).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when zh-CN is active', () => {
    registerCartZhCN();
    setLocale('zh-CN');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(cartZhCN[key]);
    }
  });

  it('fills the subtotal count placeholder', () => {
    registerCartZhCN();
    setLocale('zh-CN');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', { count: 3 }),
    ).toBe('小计（3 件）');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', {}),
    ).toBe('小计（{count} 件）');
  });

  it('falls back to the English default for a missing zh-CN key', () => {
    registerTranslations('zh-CN', {
      'plugin.cart.title': cartZhCN['plugin.cart.title'],
    });
    setLocale('zh-CN');
    expect(t('plugin.cart.title', 'My Bag')).toBe(cartZhCN['plugin.cart.title']);
    expect(t('plugin.cart.checkout', 'Proceed to Checkout')).toBe(
      'Proceed to Checkout',
    );
  });
});
