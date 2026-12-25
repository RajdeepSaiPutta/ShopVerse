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

const PLUGIN_ID = '@shopverse/plugin-singapore';

// Flat GST at 9% (since 1 Jan 2024, per IRAS). Category-based rates and
// reverse-charge handling are roadmap.
const GST_RATE = 0.09;

const singaporeTaxStrategy: TaxStrategy = {
  meta: { id: 'singapore-gst', mode: 'single' },
  compute({ taxableAmount }) {
    const amount = Math.round(taxableAmount * GST_RATE * 100) / 100;
    return Promise.resolve({ amount, rate: GST_RATE });
  },
};

/**
 * shopverse-singapore — Singapore region pack.
 *
 * Registers a flat-GST TaxStrategy (9%), moving Singapore tax knowledge
 * out of the kernel into a swappable pack. A fresh global store ships
 * without this entry (orders fall back to StoreSettings.taxRate); a
 * Singapore operator enables it in backend/plugins.config.ts and
 * disables the other region packs (TaxStrategy is single-mode).
 *
 * Roadmap: category-based GST, import GST and reverse-charge handling,
 * InvoiceNow e-invoicing format, postal-code serviceability seed.
 */
@Injectable()
class ShopverseSingaporeBootstrap implements OnApplicationBootstrap {
  private readonly logger = new Logger('ShopverseSingapore');

  constructor(private readonly strategies: PluginStrategyRegistry) {}

  onApplicationBootstrap(): void {
    this.strategies.register('TaxStrategy', PLUGIN_ID, singaporeTaxStrategy);
    this.logger.log(`Registered Singapore GST TaxStrategy (${GST_RATE * 100}%)`);
  }
}

@Module({
  providers: [ShopverseSingaporeBootstrap],
})
export class ShopverseSingaporePluginModule {}
