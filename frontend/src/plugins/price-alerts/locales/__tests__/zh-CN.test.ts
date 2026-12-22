// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsZhCN, registerPriceAlertsZhCN } from '../zh-CN';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts zh-CN dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsZhCN).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when zh-CN is active', () => {
    registerPriceAlertsZhCN();
    setLocale('zh-CN');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsZhCN[key]);
    }
    expect(t('plugin.priceAlerts.set', 'fallback')).toContain('10%');
  });

  it('falls back to the English default for a missing zh-CN key', () => {
    registerTranslations('zh-CN', {
      'plugin.priceAlerts.cta': priceAlertsZhCN['plugin.priceAlerts.cta'],
    });
    setLocale('zh-CN');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsZhCN['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
