const assert = require('node:assert/strict');
const origin = process.env.CATALOG_TEST_ORIGIN || 'http://127.0.0.1:3210';
const canonical = 'https://toptan3dcim.com';
const entries = [
  ['fotografli-kamera-anahtarlik', 'Fotoğraflı Kamera Anahtarlık', '1037621', 'ambiorix.m', 'kisiye-ozel-anahtarliklar', 'kamera', ['camera-keychain-v3','camera-keychain-v3-two-tone','camera-keychain-v3-detail']],
  ['katlanabilir-telefon-standi-anahtarlik', 'Katlanabilir Telefon Standı Anahtarlık', '1103425', 'Tinker Link', 'temali-anahtarliklar', 'telefon standı', ['foldable-phone-stand-v3','foldable-phone-stand-v3-detail']],
  ['manti-clicker-anahtarlik', 'Mantı Clicker Anahtarlık', '2856613', 'Ada &amp; K', 'hareketli-anahtarliklar-fidgets', 'mantı clicker', ['dumpling-clicker-v3','dumpling-clicker-v3-detail']],
  ['motor-ariza-lambasi-anahtarlik', 'Motor Arıza Lambası Anahtarlık', '680898', 'OrangeSs', 'arac-anahtarlik', 'motor arıza', ['check-engine-keychain-v1','check-engine-keychain-v1-detail']],
  ['tek-elle-kitap-sayfasi-tutucu', 'Tek Elle Kitap Sayfası Tutucu', '3470075', 'Tinker Link', 'islevsel', 'kitap sayfası', ['book-page-holder-v2','book-page-holder-v2-detail']],
  ['viral-hamam-bocegi-figur','Viral Hamam Böceği Figürü','3530021','MHX Studio','viral-oyuncaklar','hamam böceği',['viral-hamam-bocegi-figur-3d-baski-v2','viral-hamam-bocegi-figur-3d-baski-detay-v2']],
  ['kapibara-figur','Kapibara Figürü','2401366','ZIXO3D','biblo-ev-dekorasyon','kapibara',['kapibara-figur-3d-baski-v2','kapibara-figur-3d-baski-detay-v2']],
  ['hareketli-iskelet-anahtarlik','Hareketli İskelet Anahtarlık','3232578','LukesWorkshopBuilds','hareketli-anahtarliklar-fidgets','iskelet',['hareketli-iskelet-anahtarlik-3d-baski-v2','hareketli-iskelet-anahtarlik-3d-baski-detay-v2']],
  ['doner-anahtarlik-teshir-standi','Döner Anahtarlık Teşhir Standı','194146','Wickieprints','standlar','teşhir standı',['doner-anahtarlik-teshir-standi-v3','doner-anahtarlik-teshir-standi-detay']],
  ['yedi-kancali-duvar-anahtar-askiligi','7 Kancalı Duvar Anahtar Askılığı','108490','beppedanna','islevsel','duvar anahtar askılığı',['yedi-kancali-duvar-anahtar-askiligi-v2','yedi-kancali-duvar-anahtar-askiligi-detay-v2']],
  ['kisiye-ozel-tr-plaka-anahtarlik','Kişiye Özel TR Plaka Anahtarlık','1138840','Plus3dLab','kisiye-ozel-anahtarliklar','tr plaka',['kisiye-ozel-tr-plaka-anahtarlik','kisiye-ozel-tr-plaka-anahtarlik-detay']],
  ['klavye-tusu-tipi-clicker-anahtarlik','Klavye Tuşu Tipi Clicker Anahtarlık','3560797','Duck','hareketli-anahtarliklar-fidgets','klavye tuşu',['klavye-tusu-tipi-clicker-anahtarlik-final-3d-baski-v2','klavye-tusu-tipi-clicker-anahtarlik-3d-baski-detay-v2']],
];
const plateMoq = { '680898': 49, '3470075': 20, '3530021': 3, '2401366': 47, '3232578': 24, '194146': 1, '108490': 7, '1138840': 17, '3560797': 45 };
const creatorPhotos = {
  '680898': [['check-engine-keychain-source-comparison','jpg','OrangeSs · Tasarımcı fotoğrafı. Küçük halka delikli model sol altta','Üç turuncu motor uyarısı simgesi']],
  '3470075': [['book-page-holder-source-use','png','Tinker Link · Tasarımcının kullanım fotoğrafı','Açık bir kitabın iki sayfasını'],['book-page-holder-source-batch','jpg','Tinker Link · Tasarımcı fotoğrafı','Farklı renklerde ve başparmak açıklıklarında']],
};
async function get(path) {
  const res = await fetch(origin + path);
  assert.equal(res.status, 200, path);
  return res;
}
async function main() {
  const sitemap = await (await get('/sitemap.xml')).text();
  const canonicalProducts = [...sitemap.matchAll(/<loc>(https:\/\/toptan3dcim\.com\/urunler\/[^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(canonicalProducts).size, canonicalProducts.length, 'Duplicate product sitemap entries');
  assert.equal(canonicalProducts.length, 93, 'All 86 existing plus 7 approved records must be present');
  const allUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(allUrls.length, 122, 'Expected 122 sitemap URLs');
  assert.equal(new Set(allUrls).size, allUrls.length, 'All sitemap URLs unique');
  for (const old of ['isme-ozel-anahtarlik','hareketli-stres-yildizi','cay-bardagi-anahtarlik','subaru-anahtarlik']) {
    assert.ok(canonicalProducts.includes(canonical+'/urunler/'+old), 'Existing record retained: '+old);
  }
  for (const [slug,title,id,author,category,query,images] of entries) {
    const path = '/urunler/'+slug;
    assert.ok(canonicalProducts.includes(canonical+path), 'Included in sitemap '+path);
    const html = await (await get(path)).text();
    assert.ok(html.includes(title), 'Product title '+path);
    assert.ok(html.includes('<link rel="canonical" href="'+canonical+path+'"'), 'Self-canonical '+path);
    assert.ok(html.includes('https://makerworld.com/en/models/'+id), 'Creator source '+path);
    assert.ok(html.includes(author), 'Creator credit '+path);
    assert.ok(html.includes('Model görseli · 3D render'), 'Render disclosure '+path);
    assert.ok(html.includes('WhatsApp ile teklif iste'), 'Quote flow '+path);
    const min = plateMoq[id] || 12;
    const input = html.match(/<input[^>]*id="product-quantity"[^>]*>/)?.[0] || '';
    assert.ok(input.includes('min="'+min+'"') && input.includes('value="'+min+'"'), 'Exact MOQ input '+path);
    assert.ok(html.includes(encodeURIComponent('Sipariş miktarı: '+min)), 'WhatsApp quote quantity '+path);
    for(const [photo,ext,caption,alt] of creatorPhotos[id] || []) {
      assert.ok(html.includes(photo+'-500.webp'), 'Supplementary thumbnail '+photo);
      assert.ok(html.includes(caption), 'Accurate creator photo caption '+photo);
      assert.ok(html.includes(alt), 'Accurate creator photo alt '+photo);
      for(const [suffix,type] of [['-original.'+ext,ext==='jpg'?'image/jpeg':'image/png'],['-1280.webp','image/webp'],['-500.webp','image/webp']]) {
        const response = await get('/catalog-media/makerworld/'+photo+suffix);
        assert.equal(response.headers.get('content-type')?.split(';')[0],type);
        assert.ok((await response.arrayBuffer()).byteLength>1000,'Photo valid '+photo+suffix);
      }
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>JSON.parse(m[1]));
    assert.ok(schemas.some(s=>s['@type']==='WebPage'&&s.name===title), 'Quote-only WebPage '+path);
    assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'), 'Breadcrumb '+path);
    assert.ok(!schemas.some(s=>s['@type']==='Offer'||s.offers||s.aggregateRating), 'No invented price, stock or reviews '+path);
    assert.ok(html.includes(images[0]+'-1280.webp'), 'Display image used '+path);
    for (const name of images) {
      for (const [suffix,type] of [['-original.png','image/png'],['-1280.webp','image/webp'],['-500.webp','image/webp']]) {
        const media = await get('/catalog-media/makerworld/'+name+suffix);
        assert.equal(media.headers.get('content-type')?.split(';')[0],type);
        assert.ok((await media.arrayBuffer()).byteLength>1000,'Non-empty product media '+name+suffix);
      }
    }
    const categoryHtml = await (await get('/products?cats='+category+'&q='+encodeURIComponent(query))).text();
    assert.ok(categoryHtml.includes(path), 'Local record discoverable from catalogue category/search: '+path);
    const rel = await (await get('/api/products/related?slug='+slug+'&page=1')).json();
    assert.ok(Array.isArray(rel.products)&&rel.products.every(p=>p.slug!==slug),'Related excludes self '+path);
    console.log('PASS PDP, canonical, quote, attribution, gallery/media, category/search, related: '+path);
  }
  const all = await (await get('/products')).text();
  for (const [slug] of entries) assert.ok(all.includes('/urunler/'+slug),'Included in public list '+slug);
  console.log('PASS catalog product count '+canonicalProducts.length+'; previous products retained; 7 approved additions (12 recent audited MakerWorld pages).');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
