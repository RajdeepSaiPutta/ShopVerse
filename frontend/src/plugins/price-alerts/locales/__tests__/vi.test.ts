// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsVi, registerPriceAlertsVi } from '../vi';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts vi dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsVi).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when vi is active', () => {
    registerPriceAlertsVi();
    setLocale('vi');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsVi[key]);
    }
    expect(t('plugin.priceAlerts.set', 'fallback')).toContain('10%');
  });

  it('falls back to the English default for a missing vi key', () => {
    registerTranslations('vi', {
      'plugin.priceAlerts.cta': priceAlertsVi['plugin.priceAlerts.cta'],
    });
    setLocale('vi');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsVi['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
