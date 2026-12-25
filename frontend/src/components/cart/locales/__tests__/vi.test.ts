// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { cartVi, registerCartVi } from '../vi';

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

describe('cart vi dictionary', () => {
  it('covers every cart key used by CartSidebar', () => {
    expect(Object.keys(cartVi).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when vi is active', () => {
    registerCartVi();
    setLocale('vi');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(cartVi[key]);
    }
  });

  it('fills the subtotal count placeholder', () => {
    registerCartVi();
    setLocale('vi');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', { count: 3 }),
    ).toBe('Tạm tính (3 sản phẩm)');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', {}),
    ).toBe('Tạm tính ({count} sản phẩm)');
  });

  it('falls back to the English default for a missing vi key', () => {
    registerTranslations('vi', {
      'plugin.cart.title': cartVi['plugin.cart.title'],
    });
    setLocale('vi');
    expect(t('plugin.cart.title', 'My Bag')).toBe(cartVi['plugin.cart.title']);
    expect(t('plugin.cart.checkout', 'Proceed to Checkout')).toBe(
      'Proceed to Checkout',
    );
  });
});
