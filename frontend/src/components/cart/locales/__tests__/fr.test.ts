// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { cartFr, registerCartFr } from '../fr';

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

describe('cart fr dictionary', () => {
  it('covers every cart key used by CartSidebar', () => {
    expect(Object.keys(cartFr).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when fr is active', () => {
    registerCartFr();
    setLocale('fr');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(cartFr[key]);
    }
  });

  it('fills the subtotal count placeholder', () => {
    registerCartFr();
    setLocale('fr');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', { count: 3 }),
    ).toBe('Sous-total (3 articles)');
    expect(
      t('plugin.cart.subtotal', 'Subtotal ({count} items)', {}),
    ).toBe('Sous-total ({count} articles)');
  });

  it('falls back to the English default for a missing fr key', () => {
    registerTranslations('fr', {
      'plugin.cart.title': cartFr['plugin.cart.title'],
    });
    setLocale('fr');
    expect(t('plugin.cart.title', 'My Bag')).toBe(cartFr['plugin.cart.title']);
    expect(t('plugin.cart.checkout', 'Proceed to Checkout')).toBe(
      'Proceed to Checkout',
    );
  });
});
