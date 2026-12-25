import { ensureCodes, generateCode, labelSheetHtml } from './labels';

describe('product labels', () => {
  it('makes readable SM- codes that avoid codes already in use', () => {
    const taken = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const code = generateCode(taken);
      expect(code).toMatch(/^SM-[A-HJ-KM-NP-Z2-9]{8}$/);
      expect(taken.has(code)).toBe(false);
      taken.add(code);
    }
  });

  it('gives codes only to products without a barcode, each one different, and saves them', async () => {
    const catalog = [
      { id: 1, name: 'Bolt', barcode: '7501031311309' },
      { id: 2, name: 'Nut', barcode: null },
      { id: 3, name: 'Washer', barcode: '  ' },
    ];
    const save = jest.fn(async () => undefined);

    const labelled = await ensureCodes(catalog, catalog, save);

    expect(labelled[0].barcode).toBe('7501031311309');
    expect(labelled[1].barcode).toMatch(/^SM-/);
    expect(labelled[2].barcode).toMatch(/^SM-/);
    expect(labelled[1].barcode).not.toBe(labelled[2].barcode);
    expect(save).toHaveBeenCalledTimes(2);
    expect(save).toHaveBeenCalledWith(2, { barcode: labelled[1].barcode });
    expect(save).toHaveBeenCalledWith(3, { barcode: labelled[2].barcode });
  });

  it('prints one label per product with its QR, name and code, and escapes the name', async () => {
    const html = await labelSheetHtml([
      { name: 'Bolt <M6>', barcode: 'SM-K7Q2M9XD' },
      { name: 'Nut & washer', barcode: '7501031311309' },
    ]);

    expect(html.match(/class="label"/g)).toHaveLength(2);
    expect(html.match(/<svg/g)).toHaveLength(2);
    expect(html).toContain('Bolt &lt;M6&gt;');
    expect(html).not.toContain('<M6>');
    expect(html).toContain('Nut &amp; washer');
    expect(html).toContain('SM-K7Q2M9XD');
  });
});
