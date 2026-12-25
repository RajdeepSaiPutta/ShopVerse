// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  registerTranslations,
  resetTranslations,
  setLocale,
  t,
} from '@shopverse/sdk-frontend';
import { priceAlertsDeDE, registerPriceAlertsDeDE } from '../de-DE';

const KEYS = [
  'plugin.priceAlerts.cta',
  'plugin.priceAlerts.remove',
  'plugin.priceAlerts.set',
  'plugin.priceAlerts.removed',
] as const;

afterEach(() => {
  resetTranslations();
});

describe('priceAlerts de-DE dictionary', () => {
  it('covers all four widget keys', () => {
    expect(Object.keys(priceAlertsDeDE).sort()).toEqual([...KEYS].sort());
  });

  it('translates every key when de-DE is active', () => {
    registerPriceAlertsDeDE();
    setLocale('de-DE');
    for (const key of KEYS) {
      expect(t(key, 'English fallback')).toBe(priceAlertsDeDE[key]);
    }
    const setMessage = t('plugin.priceAlerts.set', 'fallback');
    expect(setMessage).toContain('10');
    expect(setMessage).toContain('%');
    expect(setMessage.toLowerCase()).toContain('e-mail');
  });

  it('falls back to the English default for a missing de-DE key', () => {
    registerTranslations('de-DE', {
      'plugin.priceAlerts.cta': priceAlertsDeDE['plugin.priceAlerts.cta'],
    });
    setLocale('de-DE');
    expect(t('plugin.priceAlerts.cta', 'Alert me when price drops')).toBe(
      priceAlertsDeDE['plugin.priceAlerts.cta'],
    );
    expect(t('plugin.priceAlerts.remove', 'Remove price alert')).toBe(
      'Remove price alert',
    );
  });
});
