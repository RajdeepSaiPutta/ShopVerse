// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import 'reflect-metadata';
import type { TaxStrategy } from '@shopverse/sdk';
import { ShopverseSingaporePluginModule } from './shopverse-singapore.module';

function registeredStrategy(): TaxStrategy {
  const providers = Reflect.getMetadata(
    'providers',
    ShopverseSingaporePluginModule,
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
  expect(captured.id).toBe('@shopverse/plugin-singapore');
  return captured.strategy as TaxStrategy;
}

describe('Singapore GST TaxStrategy', () => {
  it('registers as a single-mode strategy', () => {
    const strategy = registeredStrategy();
    expect(strategy.meta).toEqual({ id: 'singapore-gst', mode: 'single' });
  });

  it('applies the 9% flat rate', async () => {
    const strategy = registeredStrategy();
    await expect(
      strategy.compute({ taxableAmount: 100, currency: 'SGD', shippingAddress: null, userId: null }),
    ).resolves.toEqual({
      amount: 9,
      rate: 0.09,
    });
  });

  it('rounds to cents', async () => {
    const strategy = registeredStrategy();
    await expect(
      strategy.compute({ taxableAmount: 10.555, currency: 'SGD', shippingAddress: null, userId: null }),
    ).resolves.toEqual({
      amount: 0.95,
      rate: 0.09,
    });
  });

  it('returns zero tax on a zero amount', async () => {
    const strategy = registeredStrategy();
    await expect(
      strategy.compute({ taxableAmount: 0, currency: 'SGD', shippingAddress: null, userId: null }),
    ).resolves.toEqual({
      amount: 0,
      rate: 0.09,
    });
  });
});
