// Tests for @shopverse/sdk-frontend i18n runtime (see docs/plugins/i18n.md).
// Run from packages/sdk-frontend/: npm run build && node --test i18n.test.cjs
const { test, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const {
  t,
  setLocale,
  getLocale,
  registerTranslations,
  resetTranslations,
  formatCurrency,
} = require('./dist/index.js');

afterEach(() => {
  resetTranslations();
});

test('default locale returns the English fallback', () => {
  assert.equal(getLocale(), 'en-US');
  assert.equal(t('plugin.priceAlerts.cta', 'Alert me when price drops'), 'Alert me when price drops');
});

test('registered hi-IN keys translate and missing keys fall back', () => {
  registerTranslations('hi-IN', {
    'plugin.priceAlerts.cta': 'कीमत घटने पर सूचित करें',
  });
  setLocale('hi-IN');
  assert.equal(t('plugin.priceAlerts.cta', 'Alert me when price drops'), 'कीमत घटने पर सूचित करें');
  assert.equal(t('plugin.priceAlerts.remove', 'Remove price alert'), 'Remove price alert');
});

test('registerTranslations merges and overrides per key', () => {
  registerTranslations('de-DE', { 'plugin.priceAlerts.cta': 'alt', 'plugin.priceAlerts.remove': 'bleibt' });
  registerTranslations('de-DE', { 'plugin.priceAlerts.cta': 'neu' });
  setLocale('de-DE');
  assert.equal(t('plugin.priceAlerts.cta', 'fallback'), 'neu');
  assert.equal(t('plugin.priceAlerts.remove', 'fallback'), 'bleibt');
});

test('resetTranslations clears dictionaries and restores en-US', () => {
  registerTranslations('fr-FR', { 'plugin.priceAlerts.cta': 'Alertes' });
  setLocale('fr-FR');
  resetTranslations();
  assert.equal(getLocale(), 'en-US');
  assert.equal(t('plugin.priceAlerts.cta', 'Alert me when price drops'), 'Alert me when price drops');
});

test('formatCurrency formats with Intl and falls back on bad input', () => {
  assert.match(formatCurrency(1234.56, 'USD', 'en-US'), /\$1,234\.56/);
  assert.equal(formatCurrency(12.3, 'US', 'en-US'), 'US 12.30');
  assert.equal(formatCurrency(12.3, 'USD', 'not_a_locale!!'), 'USD 12.30');
});
