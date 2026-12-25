// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsFr, registerPriceAlertsFr } from '../fr';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts fr dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsFr).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when fr is active', () => {
    registerPriceAlertsFr();
    setLocale('fr');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsFr[key]);
    }
    const setMessage = t('plugin.priceAlerts.set', 'fallback');
    expect(setMessage).toContain('10');
    expect(setMessage).toContain('%');
  });

  it('falls back to the English default for a missing fr key', () => {
    registerTranslations('fr', {
      'plugin.priceAlerts.cta': priceAlertsFr['plugin.priceAlerts.cta'],
    });
    setLocale('fr');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsFr['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
