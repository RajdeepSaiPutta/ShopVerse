// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import 'reflect-metadata';
import type { TaxStrategy } from '@shopverse/sdk';
import { ShopversePhilippinesPluginModule } from './shopverse-philippines.module';

function registeredStrategy(): TaxStrategy {
  const providers = Reflect.getMetadata(
    'providers',
    ShopversePhilippinesPluginModule,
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
  expect(captured.id).toBe('@shopverse/plugin-philippines');
  return captured.strategy as TaxStrategy;
}

const ctx = (taxableAmount: number) => ({
  taxableAmount,
  currency: 'PHP',
  shippingAddress: null,
  userId: null,
});

describe('Philippines VAT TaxStrategy', () => {
  it('registers as a single-mode strategy', () => {
    const strategy = registeredStrategy();
    expect(strategy.meta).toEqual({ id: 'philippines-vat', mode: 'single' });
  });

  it('applies the 12% flat rate', async () => {
    const strategy = registeredStrategy();
    await expect(strategy.compute(ctx(100))).resolves.toEqual({
      amount: 12,
      rate: 0.12,
    });
  });

  it('rounds to centavos', async () => {
    const strategy = registeredStrategy();
    await expect(strategy.compute(ctx(10.555))).resolves.toEqual({
      amount: 1.27,
      rate: 0.12,
    });
  });

  it('returns zero tax on a zero amount', async () => {
    const strategy = registeredStrategy();
    await expect(strategy.compute(ctx(0))).resolves.toEqual({
      amount: 0,
      rate: 0.12,
    });
  });
});
