// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import { parseCsvTable } from './csv';
import { fromWoo } from './woocommerce';

const HEADER =
  'ID,Type,SKU,Name,Published,Description,Regular price,Sale price,Categories,' +
  'Tags,Images,Stock,Parent,Attribute 1 name,Attribute 1 value(s)';

function run(rows: string) {
  return fromWoo(parseCsvTable(`${HEADER}\n${rows}`));
}

describe('fromWoo', () => {
  it('maps a simple product to a single default variant', () => {
    const { products } = run(
      '101,simple,MUG-1,Coffee Mug,1,"<p>A mug</p>",12.00,,Home > Kitchen,kitchen,https://img/mug.jpg,50,,,',
    );
    expect(products).toHaveLength(1);
    const p = products[0];
    expect(p.name).toBe('Coffee Mug');
    expect(p.slug).toBe('coffee-mug');
    expect(p.description).toBe('A mug');
    expect(p.category).toBe('Kitchen'); // leaf of "Home > Kitchen"
    expect(p.basePrice).toBe(12);
    expect(p.discountPct).toBe(0);
    expect(p.variants).toEqual([
      { size: 'One Size', color: 'Default', sku: 'MUG-1', stock: 50 },
    ]);
  });

  it('attaches variations to their variable parent by id and derives size', () => {
    const { products, skipped } = run(
      '200,variable,TEE,Graphic Tee,1,"<p>Tee</p>",,,Apparel > Shirts,cotton,https://img/tee.jpg,,,Size,Small | Large\n' +
        ',variation,TEE-S,,1,,21.00,18.00,,,,7,id:200,Size,Small\n' +
        ',variation,TEE-L,,1,,21.00,,,,,3,id:200,Size,Large',
    );

    expect(skipped).toBe(0);
    expect(products).toHaveLength(1);
    const p = products[0];
    expect(p.name).toBe('Graphic Tee');
    // Parent price is blank → adopt the first variation's (21 list, 18 sale).
    expect(p.basePrice).toBe(21);
    expect(p.discountPct).toBe(14); // (21-18)/21 ≈ 14%
    expect(p.variants).toEqual([
      { size: 'Small', color: 'Default', sku: 'TEE-S', stock: 7 },
      { size: 'Large', color: 'Default', sku: 'TEE-L', stock: 3 },
    ]);
  });

  it('skips a variation that references an unknown parent', () => {
    const { products, skipped, warnings } = run(
      ',variation,ORPHAN,,1,,9.99,,,,,1,id:999,Size,Small',
    );
    expect(products).toHaveLength(0);
    expect(skipped).toBe(1);
    expect(warnings.some((w) => w.includes('unknown parent'))).toBe(true);
  });

  it('treats Published=0 as inactive', () => {
    const { products } = run('1,simple,A,Hidden,0,,5.00,,Misc,,,,,,');
    expect(products[0].isActive).toBe(false);
  });

  it('falls back to woo-<ID> slugs and SKUs for names with no ASCII letters', () => {
    const { products, warnings } = run(
      '101,simple,,茶杯,1,,12,,,,,,,,\n' +
        '102,simple,,茶壶,1,,28,,,,,,,,\n' +
        '103,simple,BOX-7,礼盒,1,,35,,,,,,,,\n' +
        '104,simple,,Coffee Mug,1,,14,,,,,,,,',
    );
    expect(products.map((p) => p.slug)).toEqual([
      'woo-101',
      'woo-102',
      'woo-103',
      'coffee-mug',
    ]);
    expect(products.map((p) => p.variants[0].sku)).toEqual([
      'woo-101',
      'woo-102',
      'BOX-7',
      'coffee-mug',
    ]);
    expect(products.map((p) => p.name)).toEqual([
      '茶杯',
      '茶壶',
      '礼盒',
      'Coffee Mug',
    ]);
    expect(warnings).toEqual([]);
  });

  it('derives the same fallback slugs when rows arrive in reverse order', () => {
    const rows = [
      '101,simple,,茶杯,1,,12,,,,,,,,',
      '102,simple,,茶壶,1,,28,,,,,,,,',
      '104,simple,,Coffee Mug,1,,14,,,,,,,,',
    ];
    const slugByName = (products: ReturnType<typeof run>['products']) =>
      Object.fromEntries(products.map((p) => [p.name, p.slug]));
    const forward = slugByName(run(rows.join('\n')).products);
    const reversed = slugByName(run([...rows].reverse().join('\n')).products);
    expect(reversed).toEqual(forward);
    expect(forward['茶杯']).toBe('woo-101');
  });

  it('leaves the slug empty with a warning when no ID exists for a fallback', () => {
    const { products, warnings } = run(',simple,,茶杯,1,,12,,,,,,,,');
    expect(products[0].slug).toBe('');
    expect(products[0].variants[0].sku).toBe('');
    expect(
      warnings.some((w) => w.includes('no ID for a fallback')),
    ).toBe(true);
  });

  it('bumps a fallback slug that collides with an existing slug', () => {
    const { products } = run(
      '999,simple,OTHER-1,woo-101,1,,5,,,,,,,,\n' +
        '101,simple,,茶杯,1,,12,,,,,,,,',
    );
    expect(products.map((p) => p.slug)).toEqual(['woo-101', 'woo-101-2']);
    expect(products[1].variants[0].sku).toBe('woo-101-2');
  });
});
