const assert = require('node:assert/strict');
const origin = process.env.CATALOG_TEST_ORIGIN || 'http://127.0.0.1:3210';
const canonical = 'https://toptan3dcim.com';
const entries = [
  ['minimalist-dag-kitap-ayraci','Minimalist Dağ Kitap Ayracı','3399157','Digidihey','islevsel','kitap ayracı',['minimalist-dag-kitap-ayraci','minimalist-dag-kitap-ayraci-el-olcek','minimalist-dag-kitap-ayraci-yuzey','minimalist-dag-kitap-ayraci-acili']],
  ['fotografli-kamera-anahtarlik', 'Fotoğraflı Kamera Anahtarlık', '1037621', 'ambiorix.m', 'kisiye-ozel-anahtarliklar', 'kamera', ['camera-keychain-v3','camera-keychain-v3-two-tone','camera-keychain-v3-detail']],
  ['katlanabilir-telefon-standi-anahtarlik', 'Katlanabilir Telefon Standı Anahtarlık', '1103425', 'Tinker Link', 'temali-anahtarliklar', 'telefon standı', ['foldable-phone-stand-v3','foldable-phone-stand-v3-detail']],
  ['manti-clicker-anahtarlik', 'Mantı Clicker Anahtarlık', '2856613', 'Ada &amp; K', 'hareketli-anahtarliklar-fidgets', 'mantı clicker', ['dumpling-clicker-v3','dumpling-clicker-v3-detail']],
  ['motor-ariza-lambasi-anahtarlik', 'Motor Arıza Lambası Anahtarlık', '680898', 'OrangeSs', 'arac-anahtarlik', 'motor arıza', ['check-engine-keychain-v1','check-engine-keychain-v1-detail']],
  ['tek-elle-kitap-sayfasi-tutucu', 'Tek Elle Kitap Sayfası Tutucu', '3470075', 'Tinker Link', 'islevsel', 'kitap sayfası', ['book-page-holder-v2','book-page-holder-v2-detail']],
  ['hareketli-iskelet-anahtarlik','Hareketli İskelet Anahtarlık','3232578','LukesWorkshopBuilds','hareketli-anahtarliklar-fidgets','iskelet',['hareketli-iskelet-anahtarlik-3d-baski-v2','hareketli-iskelet-anahtarlik-3d-baski-detay-v2']],
  ['doner-anahtarlik-teshir-standi','Döner Anahtarlık Teşhir Standı','194146','Wickieprints','standlar','teşhir standı',['doner-anahtarlik-teshir-standi-v3','doner-anahtarlik-teshir-standi-detay']],
  ['yedi-kancali-duvar-anahtar-askiligi','7 Kancalı Duvar Anahtar Askılığı','108490','beppedanna','islevsel','duvar anahtar askılığı',['yedi-kancali-duvar-anahtar-askiligi-v2','yedi-kancali-duvar-anahtar-askiligi-detay-v2']],
  ['kisiye-ozel-tr-plaka-anahtarlik','Kişiye Özel TR Plaka Anahtarlık','1138840','Plus3dLab','kisiye-ozel-anahtarliklar','tr plaka',['kisiye-ozel-tr-plaka-anahtarlik','kisiye-ozel-tr-plaka-anahtarlik-detay']],
  ['klavye-tusu-tipi-clicker-anahtarlik','Klavye Tuşu Tipi Clicker Anahtarlık','3560797','Duck','hareketli-anahtarliklar-fidgets','klavye tuşu',['klavye-tusu-tipi-clicker-anahtarlik-final-3d-baski-v2','klavye-tusu-tipi-clicker-anahtarlik-3d-baski-detay-v2']],
  ['kablo-duzenleyici-klips','Kablo Düzenleyici Klips','2325102','DaniTheDK','islevsel','kablo düzenleyici',['kablo-duzenleyici-klips-detay','kablo-duzenleyici-klips-kullanim']],
];
const plateMoq = { '680898': 49, '3470075': 20, '3530021': 3, '2401366': 47, '3232578': 24, '194146': 1, '108490': 7, '1138840': 17, '3560797': 45, '2325102': 48, '3399157': 47 };
const actualPhotos = {
 '3399157': [['minimalist-dag-kitap-ayraci','png'],['minimalist-dag-kitap-ayraci-el-olcek','png'],['minimalist-dag-kitap-ayraci-yuzey','png'],['minimalist-dag-kitap-ayraci-acili','png']],
 '1037621': [['fotografli-kamera-anahtarlik-fotograf','jpg'],['fotografli-kamera-anahtarlik-fotograf-detay','jpg']],
 '1103425': [['katlanabilir-telefon-standi-anahtarlik-fotograf','jpg'],['katlanabilir-telefon-standi-anahtarlik-fotograf-kullanim','jpg'],['katlanabilir-telefon-standi-anahtarlik-fotograf-katli','jpg']],
 '2856613': [['manti-clicker-feedback-v2','png'],['manti-clicker-anahtarlik-fotograf','jpg']],
 '680898': [['motor-ariza-lambasi-anahtarlik-fotograf','jpg','check-engine-keychain-source-comparison']],
 '3470075': [['book-page-holder-source-use','png'],['book-page-holder-source-batch','jpg']],
 '3530021': [['viral-hamam-bocegi-figur-creator-front','jpg'],['viral-hamam-bocegi-figur-creator-side','jpg']],
 '2401366': [['kapibara-figur-creator-group','jpg']],
 '3232578': [['hareketli-iskelet-anahtarlik-creator-cover','jpg'],['hareketli-iskelet-anahtarlik-creator-hand','jpg']],
 '194146': [['stand-feedback','png'],['doner-anahtarlik-teshir-standi-fotograf','png'],['doner-anahtarlik-teshir-standi-fotograf-detay','png']],
 '108490': [['yedi-kancali-duvar-anahtar-askiligi-fotograf','png'],['yedi-kancali-duvar-anahtar-askiligi-fotograf-detay','png']],
 '1138840': [['kisiye-ozel-tr-plaka-anahtarlik-fotograf','png'],['kisiye-ozel-tr-plaka-anahtarlik-fotograf-detay','png']],
 '3560797': [['klavye-tusu-tipi-clicker-creator-cover','jpg'],['klavye-tusu-tipi-clicker-creator-parts','jpg']],
 '2325102': [['kablo-duzenleyici-klips-detay','jpg'],['kablo-duzenleyici-klips-kullanim','jpg']],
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
  assert.equal(canonicalProducts.length, 93, 'Two temporarily hidden figures are excluded; all other records remain');
  const allUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(allUrls.length, 123, 'Expected 123 sitemap URLs');
  assert.ok(allUrls.includes(canonical+'/rehber/anahtarlik-teshir-standi-secimi'),'New stand guide in sitemap');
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
    assert.match(html,/(Tasarımcı|Tasarımcının|Tasarımcıya ait).*fotoğraf/i,'Creator photo disclosure '+path);
    assert.ok(!html.includes('Model görseli · 3D render'), 'No stale render disclosure '+path);
    if (['2856613','194146'].includes(id)) assert.ok(html.includes('yapay zekâ destekli kullanım görselleştirmesi'), 'Illustrative cover disclosure '+path);
    assert.ok(html.includes('WhatsApp ile teklif iste'), 'Quote flow '+path);
    const min = plateMoq[id] || 12;
    const input = html.match(/<input[^>]*id="product-quantity"[^>]*>/)?.[0] || '';
    assert.ok(input.includes('min="'+min+'"') && input.includes('value="'+min+'"'), 'Exact MOQ input '+path);
    assert.ok(html.includes(encodeURIComponent('Sipariş miktarı: '+min)), 'WhatsApp quote quantity '+path);
    const photos=actualPhotos[id]; assert.ok(photos?.length, 'Actual source photos mapped '+path);
    const primary=photos[0][0];
    assert.ok(html.includes('property="og:image" content="'+canonical+'/catalog-media/makerworld/'+primary+'-1280.webp"'), 'OG photo primary '+path);
    assert.ok(html.includes('name="twitter:image" content="'+canonical+'/catalog-media/makerworld/'+primary+'-1280.webp"'), 'Share image photo primary '+path);
    const imgTags=[...html.matchAll(/<img[^>]*>/g)].map(m=>m[0]);
    assert.ok(imgTags.some(x=>x.includes(primary+'-1280.webp')&&/alt="[^"]+"/.test(x)),'Primary display source photo with alt '+path);
    for(const [photo,ext,originalName=photo] of photos) {
      assert.ok(html.includes(photo+'-500.webp'),'Photo thumb assigned '+photo);
      if (photos.length > 1) assert.ok(imgTags.some(x=>x.includes(photo+'-500.webp')&&/alt="[^"]+"/.test(x)),'Photo thumbnail has actual alt '+photo);
      assert.ok(html.includes(originalName+'-original.'+ext),'Explicit zoom path retained '+photo);
      assert.ok(!imgTags.some(x=>x.includes(originalName+'-original.'+ext)),'Original not loaded in regular img tags '+photo);
      for(const [file,type] of [[originalName+'-original.'+ext,ext==='jpg'?'image/jpeg':'image/png'],[photo+'-1280.webp','image/webp'],[photo+'-500.webp','image/webp']]){
        const res=await get('/catalog-media/makerworld/'+file);assert.equal(res.headers.get('content-type')?.split(';')[0],type);assert.ok((await res.arrayBuffer()).byteLength>1000,'Actual source photo valid '+file);
      }
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>JSON.parse(m[1]));
    assert.ok(schemas.some(s=>s['@type']==='WebPage'&&s.name===title), 'Quote-only WebPage '+path);
    assert.ok(schemas.some(s=>s['@type']==='BreadcrumbList'), 'Breadcrumb '+path);
    assert.ok(!schemas.some(s=>s['@type']==='Offer'||s.offers||s.aggregateRating), 'No invented price, stock or reviews '+path);
    const categoryHtml = await (await get('/products?cats='+category+'&q='+encodeURIComponent(query))).text();
    assert.ok(categoryHtml.includes(path), 'Local record discoverable from catalogue category/search: '+path);
    assert.ok(categoryHtml.includes(primary+'-500.webp'), 'Catalogue exact creator photo thumbnail '+path);
    const rel = await (await get('/api/products/related?slug='+slug+'&page=1')).json();
    assert.ok(Array.isArray(rel.products)&&rel.products.every(p=>p.slug!==slug),'Related excludes self '+path);
    console.log('PASS actual photo PDP, canonical, quote, attribution, OG/share, thumbnail/display/original, category/search, related: '+path);
  }
  const all = await (await get('/products')).text();
  for (const [slug] of entries) assert.ok(all.includes('/urunler/'+slug),'Included in public list '+slug);
  console.log('PASS catalog product count '+canonicalProducts.length+'; 12 visible creator-photo records, unrelated products retained.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
