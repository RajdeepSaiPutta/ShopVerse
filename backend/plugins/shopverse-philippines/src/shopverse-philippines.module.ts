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

const PLUGIN_ID = '@shopverse/plugin-philippines';

// Flat VAT at 12%. Category-based and zero-rated handling are roadmap.
const VAT_RATE = 0.12;

const philippinesVatStrategy: TaxStrategy = {
  meta: { id: 'philippines-vat', mode: 'single' },
  compute({ taxableAmount }) {
    const amount = Math.round(taxableAmount * VAT_RATE * 100) / 100;
    return Promise.resolve({ amount, rate: VAT_RATE });
  },
};

/**
 * shopverse-philippines — Philippines region pack.
 *
 * Registers a flat-VAT TaxStrategy (12%), moving Philippine tax
 * knowledge out of the kernel into a swappable pack. A fresh global
 * store ships without this entry (orders fall back to
 * StoreSettings.taxRate); a Philippines operator enables it in
 * backend/plugins.config.ts and disables the other region packs
 * (TaxStrategy is single-mode).
 *
 * Roadmap: category-based VAT, zero-rated and exempt handling,
 * BIR invoice format strategy, postal-code serviceability seed.
 */
@Injectable()
class ShopversePhilippinesBootstrap implements OnApplicationBootstrap {
  private readonly logger = new Logger('ShopversePhilippines');

  constructor(private readonly strategies: PluginStrategyRegistry) {}

  onApplicationBootstrap(): void {
    this.strategies.register('TaxStrategy', PLUGIN_ID, philippinesVatStrategy);
    this.logger.log(`Registered Philippines VAT TaxStrategy (${VAT_RATE * 100}%)`);
  }
}

@Module({
  providers: [ShopversePhilippinesBootstrap],
})
export class ShopversePhilippinesPluginModule {}
