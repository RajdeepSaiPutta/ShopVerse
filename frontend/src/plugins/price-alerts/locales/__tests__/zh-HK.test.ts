// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsZhHK, registerPriceAlertsZhHK } from '../zh-HK';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts zh-HK dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsZhHK).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when zh-HK is active', () => {
    registerPriceAlertsZhHK();
    setLocale('zh-HK');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsZhHK[key]);
    }
    expect(t('plugin.priceAlerts.set', 'fallback')).toContain('10%');
  });

  it('falls back to the English default for a missing zh-HK key', () => {
    registerTranslations('zh-HK', {
      'plugin.priceAlerts.cta': priceAlertsZhHK['plugin.priceAlerts.cta'],
    });
    setLocale('zh-HK');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsZhHK['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
