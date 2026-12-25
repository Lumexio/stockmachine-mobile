import QRCode from 'qrcode';

// No 0/O/1/I/L, so a code printed under the QR can be read and typed by hand.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

type Labelled = { id: number; name: string; barcode?: string | null };

/** A new product code ("SM-" + 8 characters) that no product in `taken` uses yet. */
export function generateCode(taken: Set<string>): string {
  for (;;) {
    // shortcut: Math.random is fine for labels (not secrets); 31^8 codes make a clash with the catalog unlikely.
    const code = `SM-${Array.from({ length: 8 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('')}`;
    if (!taken.has(code)) return code;
  }
}

/**
 * Gives every product in `selected` a barcode, saving new ones through `save` (the store's update, which queues
 * offline). Products that already have a barcode keep it. Returns the products with their codes.
 */
export async function ensureCodes<T extends Labelled>(
  selected: T[],
  catalog: Labelled[],
  save: (id: number, dto: { barcode: string }) => Promise<void>,
): Promise<Array<T & { barcode: string }>> {
  const taken = new Set(catalog.map((p) => p.barcode?.trim()).filter((code): code is string => !!code));
  const result: Array<T & { barcode: string }> = [];
  for (const product of selected) {
    let code = product.barcode?.trim();
    if (!code) {
      code = generateCode(taken);
      taken.add(code);
      await save(product.id, { barcode: code });
    }
    result.push({ ...product, barcode: code });
  }
  return result;
}

/** The QR for a code, as an SVG string (shown with SvgXml, and inlined in the printed sheet). */
export function qrSvg(code: string): Promise<string> {
  return QRCode.toString(code, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** A printable sheet: three labels per row, each with the QR, the product name and the code. */
export async function labelSheetHtml(products: Array<{ name: string; barcode: string }>): Promise<string> {
  const labels = await Promise.all(
    products.map(
      async (p) => `<div class="label">${await qrSvg(p.barcode)}<div class="name">${escapeHtml(p.name)}</div><div class="code">${escapeHtml(p.barcode)}</div></div>`,
    ),
  );
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  @page { margin: 10mm; }
  body { margin: 0; font-family: sans-serif; }
  .sheet { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
  .label { border: 1px dashed #999; padding: 3mm; text-align: center; break-inside: avoid; height: 40mm; box-sizing: border-box; }
  .label svg { width: 26mm; height: 26mm; }
  .name { font-size: 10pt; font-weight: bold; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .code { font-size: 9pt; font-family: monospace; }
</style></head><body><div class="sheet">${labels.join('')}</div></body></html>`;
}
