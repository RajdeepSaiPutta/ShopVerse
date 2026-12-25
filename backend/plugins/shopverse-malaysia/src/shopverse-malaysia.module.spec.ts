// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import 'reflect-metadata';
import type { TaxStrategy } from '@shopverse/sdk';
import { ShopverseMalaysiaPluginModule } from './shopverse-malaysia.module';
import {
  MALAYSIAN_STATES,
  isValidMalaysianPostcode,
  normalizeMalaysianPhone,
} from './malaysia-address';

function registeredStrategy(): TaxStrategy {
  const providers = Reflect.getMetadata(
    'providers',
    ShopverseMalaysiaPluginModule,
  ) as Array<new (registry: unknown) => { onApplicationBootstrap(): void }>;
  const captured: { kind?: string; id?: string; strategy?: TaxStrategy } = {};
  const fakeRegistry = {
    register(kind: string, id: string, strategy: TaxStrategy) {
      captured.kind = kind;
      captured.id = id;
      captured.strategy = strategy;
    },
  };
  const Bootstrap = providers[0];
  new Bootstrap(fakeRegistry).onApplicationBootstrap();
  expect(captured.kind).toBe('TaxStrategy');
  expect(captured.id).toBe('@shopverse/plugin-malaysia');
  return captured.strategy as TaxStrategy;
}

const ctx = (taxableAmount: number) => ({
  taxableAmount,
  currency: 'MYR',
  shippingAddress: null,
  userId: null,
});

afterEach(() => {
  delete process.env.SHOPVERSE_MY_SST_RATE;
});

describe('Malaysia SST TaxStrategy', () => {
  it('registers as a single-mode strategy at the default 8% rate', async () => {
    const strategy = registeredStrategy();
    expect(strategy.meta).toEqual({ id: 'malaysia-sst', mode: 'single' });
    await expect(strategy.compute(ctx(100))).resolves.toEqual({
      amount: 8,
      rate: 0.08,
    });
  });

  it('rounds to sen and returns zero on a zero amount', async () => {
    const strategy = registeredStrategy();
    await expect(strategy.compute(ctx(10.555))).resolves.toEqual({
      amount: 0.84,
      rate: 0.08,
    });
    await expect(strategy.compute(ctx(0))).resolves.toEqual({
      amount: 0,
      rate: 0.08,
    });
  });

  it('honors the SHOPVERSE_MY_SST_RATE override and falls back on bad values', async () => {
    const strategy = registeredStrategy();
    process.env.SHOPVERSE_MY_SST_RATE = '0.06';
    await expect(strategy.compute(ctx(100))).resolves.toEqual({
      amount: 6,
      rate: 0.06,
    });
    process.env.SHOPVERSE_MY_SST_RATE = 'not-a-number';
    await expect(strategy.compute(ctx(100))).resolves.toEqual({
      amount: 8,
      rate: 0.08,
    });
    process.env.SHOPVERSE_MY_SST_RATE = '-1';
    await expect(strategy.compute(ctx(100))).resolves.toEqual({
      amount: 8,
      rate: 0.08,
    });
  });
});

describe('Malaysian address helpers', () => {
  it('lists 13 states and 3 federal territories', () => {
    expect(MALAYSIAN_STATES).toHaveLength(16);
    expect(MALAYSIAN_STATES).toContain('Selangor');
    expect(MALAYSIAN_STATES).toContain('Kuala Lumpur');
  });

  it('validates five-digit postcodes', () => {
    expect(isValidMalaysianPostcode('50450')).toBe(true);
    expect(isValidMalaysianPostcode(' 10300 ')).toBe(true);
    expect(isValidMalaysianPostcode('5045')).toBe(false);
    expect(isValidMalaysianPostcode('504501')).toBe(false);
    expect(isValidMalaysianPostcode('abcde')).toBe(false);
  });

  it('normalizes Malaysian phone numbers to +60 form', () => {
    expect(normalizeMalaysianPhone('+60 12-345 6789')).toBe('+60123456789');
    expect(normalizeMalaysianPhone('0123456789')).toBe('+60123456789');
    expect(normalizeMalaysianPhone('60123456789')).toBe('+60123456789');
    expect(normalizeMalaysianPhone('12345')).toBeNull();
    expect(normalizeMalaysianPhone('+44 20 7946 0958')).toBeNull();
  });
});
