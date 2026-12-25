// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

/**
 * @shopverse/plugin-malaysia — Malaysia region pack.
 *
 * Registers a configurable SST TaxStrategy. See
 * shopverse-malaysia.module.ts.
 */

export { ShopverseMalaysiaPluginModule } from './shopverse-malaysia.module';
export {
  MALAYSIAN_STATES,
  isValidMalaysianPostcode,
  normalizeMalaysianPhone,
} from './malaysia-address';
