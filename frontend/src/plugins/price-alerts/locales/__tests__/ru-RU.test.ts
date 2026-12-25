// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsRuRU, registerPriceAlertsRuRU } from '../ru-RU';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts ru-RU dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsRuRU).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when ru-RU is active', () => {
    registerPriceAlertsRuRU();
    setLocale('ru-RU');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsRuRU[key]);
    }
    expect(t('plugin.priceAlerts.set', 'fallback')).toContain('10%');
  });

  it('falls back to the English default for a missing ru-RU key', () => {
    registerTranslations('ru-RU', {
      'plugin.priceAlerts.cta': priceAlertsRuRU['plugin.priceAlerts.cta'],
    });
    setLocale('ru-RU');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsRuRU['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
