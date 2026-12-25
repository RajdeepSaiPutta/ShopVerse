// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { cartKo, registerCartKo } from '../ko-KR';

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

describe('cart ko-KR dictionary', () => {
  it('covers every cart key used by CartSidebar', () => {
    expect(Object.keys(cartKo).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when ko-KR is active', () => {
    registerCartKo();
    setLocale('ko-KR');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(cartKo[key]);
    }
  });

  it('fills the subtotal count placeholder', () => {
    registerCartKo();
    setLocale('ko-KR');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', { count: 3 }),
    ).toBe('소계 (3개 상품)');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', {}),
    ).toBe('소계 ({count}개 상품)');
  });

  it('falls back to the English default for a missing ko-KR key', () => {
    registerTranslations('ko-KR', {
      'plugin.cart.title': cartKo['plugin.cart.title'],
    });
    setLocale('ko-KR');
    expect(t('plugin.cart.title', 'My Bag')).toBe(cartKo['plugin.cart.title']);
    expect(t('plugin.cart.checkout', 'Proceed to Checkout')).toBe(
      'Proceed to Checkout',
    );
  });
});
