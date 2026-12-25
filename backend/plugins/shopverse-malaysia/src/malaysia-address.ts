// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

/**
 * Malaysian address and phone helpers for storefront forms.
 *
 * Pure validators/normalizers shared by checkout address fields.
 * They do not talk to any carrier or verification service.
 */

/** States and federal territories, in address-form order. */
export const MALAYSIAN_STATES = [
  'Johor',
  'Kedah',
  'Kelantan',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Penang',
  'Perak',
  'Perlis',
  'Sabah',
  'Sarawak',
  'Selangor',
  'Terengganu',
  'Kuala Lumpur',
  'Labuan',
  'Putrajaya',
] as const;

/** Malaysian postcodes are five digits (for example 50450, Kuala Lumpur). */
export function isValidMalaysianPostcode(value: string): boolean {
  return /^\d{5}$/.test(value.trim());
}

/**
 * Normalize a Malaysian phone to `+60…` form, or null when invalid.
 * Accepts +60, 60, or local 0-prefixed input with spaces or dashes;
 * the national number must start with 1 and run 9–10 digits.
 */
export function normalizeMalaysianPhone(value: string): string | null {
  let rest = value.replace(/[\s()-]/g, '');
  if (rest.startsWith('+60')) rest = rest.slice(3);
  else if (rest.startsWith('60')) rest = rest.slice(2);
  else if (rest.startsWith('0')) rest = rest.slice(1);
  if (!/^1\d{8,9}$/.test(rest)) return null;
  return `+60${rest}`;
}
