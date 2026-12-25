import copy from './editorial-copy.json';

// Reviewed catalogue copy, scoped to product detail pages. Strapi remains the
// source of identity, stock, variants, prices and minimum order quantities.
const editorialCopy: Record<string, string[]> = copy;

export function reviewedProduct<T extends {slug:string;description?:string[];specs?:string[];bullets?:string[]}>(product:T):T {
  const replacement = editorialCopy[product.slug];
  if (!replacement) return product;
  const embedded: string[] = [];
  let technical = false;
  for (const raw of product.description || []) {
    const line = raw.trim();
    if (/^teknik bilgiler[:\s]*$/i.test(line)) { technical = true; continue; }
    if (technical && /^[^:]{2,45}:\s*\S/.test(line)) embedded.push(line);
    else technical = false;
  }
  const details = [...(product.specs || []), ...(product.bullets || []), ...embedded];
  const rows = new Map<string,string>();
  // Prefer the actual purchase form's single MOQ field. Never derive a new
  // number from outdated prose, nor promise a shipping date or colour stock.
  for (const raw of details) {
    const line = raw.trim();
    const match = /^([^:]{2,45}):\s*(\S.*)$/.exec(line);
    if (!match) continue;
    const key = match[1].trim().toLocaleLowerCase('tr-TR');
    let value = match[2].trim();
    if (/^(minimum sipariş|teslimat|paketleme|ürün içeriği|kullanım|teknik bilgiler|strapi)/.test(key)) continue;
    if (product.slug === 'hava-filtresi-anahtarlik' && (/tütsülük|premium|18cm/i.test(value) || /^ölç/.test(key))) continue;
    if (key === 'renkler') {
      value = value.replace(/[,;]?\s*özel renk seçeneği siparişe göre belirlenebilir\.?/i, '').trim().replace(/[;,]$/, '').trim();
      if (!value) continue;
      rows.set(key, 'Katalog renkleri: ' + value);
    } else if (/^(ürün tipi|malzeme|üretim yöntemi|ölçüler|yükseklik|tasarım|renk|gövde ölçüsü|fotoğraf alanı|mekanizma|baskı)$/.test(key)) {
      rows.set(key, match[1].trim() + ': ' + value);
    }
  }
  return {...product,description:replacement,specs:[...rows.values()],bullets:[]};
}
