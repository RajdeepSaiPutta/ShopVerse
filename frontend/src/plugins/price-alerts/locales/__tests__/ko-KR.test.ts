// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsKo, registerPriceAlertsKo } from '../ko-KR';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts ko-KR dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsKo).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when ko-KR is active', () => {
    registerPriceAlertsKo();
    setLocale('ko-KR');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsKo[key]);
    }
    expect(t('plugin.priceAlerts.set', 'fallback')).toContain('10%');
  });

  it('falls back to the English default for a missing ko-KR key', () => {
    registerTranslations('ko-KR', {
      'plugin.priceAlerts.cta': priceAlertsKo['plugin.priceAlerts.cta'],
    });
    setLocale('ko-KR');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsKo['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
