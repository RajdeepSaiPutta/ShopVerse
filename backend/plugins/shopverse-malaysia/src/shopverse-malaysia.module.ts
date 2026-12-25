// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import {
  Injectable,
  Logger,
  Module,
  OnApplicationBootstrap,
} from '@nestjs/common';
import { PluginStrategyRegistry } from '../../../src/common/plugin-strategy.registry';
import type { TaxStrategy } from '@shopverse/sdk';

const PLUGIN_ID = '@shopverse/plugin-malaysia';

// SST (Sales and Service Tax) default rate. Operators override it with
// the SHOPVERSE_MY_SST_RATE environment variable (for example 0.06);
// the strategy reads it per compute call so no restart is needed.
const DEFAULT_SST_RATE = 0.08;

function sstRate(): number {
  const raw = process.env.SHOPVERSE_MY_SST_RATE;
  if (raw === undefined || raw.trim() === '') return DEFAULT_SST_RATE;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_SST_RATE;
}

const malaysiaSstStrategy: TaxStrategy = {
  meta: { id: 'malaysia-sst', mode: 'single' },
  compute({ taxableAmount }) {
    const rate = sstRate();
    const amount = Math.round(taxableAmount * rate * 100) / 100;
    return Promise.resolve({ amount, rate });
  },
};

/**
 * shopverse-malaysia — Malaysia region pack.
 *
 * Registers a configurable SST TaxStrategy (default 8%), moving
 * Malaysian tax knowledge out of the kernel into a swappable pack. A
 * fresh global store ships without this entry (orders fall back to
 * StoreSettings.taxRate); a Malaysia operator enables it in
 * backend/plugins.config.ts and disables the other region packs
 * (TaxStrategy is single-mode).
 *
 * Roadmap: sales-tax vs service-tax split by category, SST-02
 * reporting format, state-based delivery rules.
 */
@Injectable()
class ShopverseMalaysiaBootstrap implements OnApplicationBootstrap {
  private readonly logger = new Logger('ShopverseMalaysia');

  constructor(private readonly strategies: PluginStrategyRegistry) {}

  onApplicationBootstrap(): void {
    this.strategies.register('TaxStrategy', PLUGIN_ID, malaysiaSstStrategy);
    this.logger.log(
      `Registered Malaysia SST TaxStrategy (${(sstRate() * 100).toFixed(2)}%)`,
    );
  }
}

@Module({
  providers: [ShopverseMalaysiaBootstrap],
})
export class ShopverseMalaysiaPluginModule {}
