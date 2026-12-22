// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import type { CsvTable } from './csv';
import type { MapResult, ShopVerseProduct, ShopVerseVariant } from './types';
import {
  deriveSizeColor,
  priceToBaseAndDiscount,
  splitList,
  stripHtml,
  toNumber,
  unique,
} from './normalize';

/**
 * Current Shopify exports renamed a few columns (URL handle, SKU, Price,
 * Option1 name/value). Read the canonical name first, then its alias, so
 * old and current exports map through the same code path.
 */
const HEADER_ALIASES: Record<string, string[]> = {
  Handle: ['URL handle'],
  'Variant SKU': ['SKU'],
  'Variant Price': ['Price'],
  'Option1 Name': ['Option1 name'],
  'Option1 Value': ['Option1 value'],
};

function cell(row: Record<string, string>, canonical: string): string {
  const direct = row[canonical] ?? '';
  if (direct !== '') return direct;
  for (const alias of HEADER_ALIASES[canonical] ?? []) {
    const value = row[alias] ?? '';
    if (value !== '') return value;
  }
  return '';
}

/**
 * Map a Shopify `products_export.csv` into ShopVerse products.
 *
 * Shopify emits ONE ROW PER VARIANT; product-level fields (Title, Body,
 * Vendor, Tags) appear only on the first row of a `Handle` and are blank on
 * subsequent rows, and extra image rows may carry only `Image Src`. So we
 * group by Handle, take product fields from the first populated row, and
 * collect variants + images across the group.
 */
export function fromShopify(table: CsvTable): MapResult {
  const warnings: string[] = [];
  let skipped = 0;

  // Preserve first-seen order of handles.
  const order: string[] = [];
  const groups = new Map<string, Record<string, string>[]>();
  for (const row of table.rows) {
    const handle = cell(row, 'Handle');
    if (!handle) {
      skipped++;
      continue;
    }
    let group = groups.get(handle);
    if (!group) {
      group = [];
      groups.set(handle, group);
      order.push(handle);
    }
    group.push(row);
  }

  const products: ShopVerseProduct[] = [];

  for (const handle of order) {
    const rows = groups.get(handle) ?? [];
    const titleRow = rows.find((r) => (r['Title'] ?? '') !== '') ?? rows[0];

    const name = titleRow['Title'] || handle;
    const description = stripHtml(titleRow['Body (HTML)'] ?? '');
    const brand = titleRow['Vendor'] ?? '';
    const category = titleRow['Product Category'] || titleRow['Type'] || '';
    const tags = splitList(titleRow['Tags']);
    const published = (titleRow['Published'] ?? '').toLowerCase();
    const isActive =
      published !== 'false' && published !== 'no' && published !== '0';
    const images = unique(
      rows.map((r) => r['Image Src'] ?? '').filter((s) => s.length > 0),
    );

    const variants: ShopVerseVariant[] = [];
    const prices: { base: number; disc: number }[] = [];

    rows.forEach((r, idx) => {
      const hasVariant =
        cell(r, 'Variant SKU') !== '' ||
        cell(r, 'Variant Price') !== '' ||
        cell(r, 'Option1 Value') !== '';
      if (!hasVariant) return;

      const { size, color } = deriveSizeColor([
        { name: cell(r, 'Option1 Name'), value: cell(r, 'Option1 Value') },
        { name: r['Option2 Name'] ?? '', value: r['Option2 Value'] ?? '' },
        { name: r['Option3 Name'] ?? '', value: r['Option3 Value'] ?? '' },
      ]);
      const { basePrice, discountPct } = priceToBaseAndDiscount(
        toNumber(cell(r, 'Variant Price')),
        toNumber(r['Variant Compare At Price']),
      );
      const sku = cell(r, 'Variant SKU') || `${handle}-${idx + 1}`;
      const stock = Math.max(0, Math.trunc(toNumber(r['Variant Inventory Qty'])));

      variants.push({ size, color, sku, stock });
      prices.push({ base: basePrice, disc: discountPct });
    });

    if (variants.length === 0) {
      skipped++;
      warnings.push(`"${handle}" has no variants — skipped.`);
      continue;
    }

    const base = prices[0].base;
    const disc = prices[0].disc;
    if (prices.some((p) => p.base !== base || p.disc !== disc)) {
      warnings.push(
        `"${handle}" has variants priced differently; ShopVerse uses one price ` +
          `per product — used the first variant ($${base}, ${disc}% off).`,
      );
    }

    products.push({
      name,
      slug: handle,
      description,
      brand,
      category,
      basePrice: base,
      discountPct: disc,
      images,
      tags,
      isActive,
      variants,
    });
  }

  return { products, warnings, skipped };
}
