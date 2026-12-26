const assert = require('node:assert/strict');
const origin = process.env.CATALOG_TEST_ORIGIN || 'http://127.0.0.1:3234';
const hidden = ['kapibara-figur','viral-hamam-bocegi-figur'];
const visible = {'tek-elle-kitap-sayfasi-tutucu':20,'yedi-kancali-duvar-anahtar-askiligi':7,'doner-anahtarlik-teshir-standi':1};
const get = async(path,status=200)=>{const response=await fetch(origin+path,{headers:{'User-Agent':'Googlebot'}});assert.equal(response.status,status,path);return response.text()};
(async()=>{
 const catalogue=await get('/');
 assert.ok(catalogue.includes('>\u0130\u015flevsel</span>'),'Functional category visible at top level');
 for(const slug of hidden){
  assert.ok(!catalogue.includes('/urunler/'+slug),'Hidden figure omitted from list '+slug);
  const page=await get('/urunler/'+slug,404);
  assert.ok(page.includes('noindex'),'Hidden route has noindex '+slug);
  await get('/api/products/related?slug='+slug,404);
 }
 const functional=await get('/products?cats=islevsel');
 for(const slug of Object.keys(visible).slice(0,2))assert.ok(functional.includes('/urunler/'+slug),'Functional product '+slug);
 const stands=await get('/products?cats=standlar');
 assert.ok(stands.includes('/urunler/doner-anahtarlik-teshir-standi'),'Stand retained');
 for(const [slug,min] of Object.entries(visible)){
  const page=await get('/urunler/'+slug);
  const input=page.match(/<input[^>]*id="product-quantity"[^>]*>/)?.[0]||'';
  assert.ok(input.includes('min="'+min+'"')&&input.includes('value="'+min+'"'),'PDP MOQ retained '+slug);
  assert.ok(page.includes(encodeURIComponent('Sipari\u015f miktar\u0131: '+min)),'WhatsApp default retained '+slug);
  assert.ok(!page.includes('Min. sipari\u015f:'),'Recommended cards omit MOQ '+slug);
  const related=JSON.parse(await get('/api/products/related?slug='+slug+'&cats=&page=1'));
  assert.ok(related.products.every(p=>!hidden.includes(p.slug)),'Related excludes hidden figures '+slug);
 }
 for(const q of ['kapibara','hamam b\u00f6ce\u011fi']){
  const html=await get('/products?q='+encodeURIComponent(q));
  for(const slug of hidden)assert.ok(!html.includes('/urunler/'+slug),'Search excludes hidden '+slug);
 }
 assert.ok(!catalogue.includes('Min. sipari\u015f:'),'Card MOQ intentionally absent');

 const galleryCovers={'isme-ozel-anahtarlik':['name-keychain-feedback','Th3D.br','name-keychain-v1-original.png'],'manti-clicker-anahtarlik':['manti-clicker-feedback-v2','Ada &amp; K','manti-clicker-anahtarlik-fotograf-original.jpg'],'doner-anahtarlik-teshir-standi':['stand-feedback','Wickieprints','doner-anahtarlik-teshir-standi-fotograf-original.png']};
 for(const [slug,[stem,credit,legacy]] of Object.entries(galleryCovers)){
  const pdp=await get('/urunler/'+slug);
  assert.ok(pdp.includes('property="og:image" content="https://toptan3dcim.com/catalog-media/makerworld/'+stem+'-1280.webp"'),'New cover as share image '+slug);
  assert.ok(pdp.includes('g\u00f6rselle\u015ftirmesi')&&pdp.includes('yapay zek\u00e2')||pdp.includes('Yapay zek\u00e2'),'Illustration disclosure '+slug);
  assert.ok(pdp.includes(credit)&&pdp.includes(legacy),'Original gallery and source credit retained '+slug);
  const productImages=[...pdp.matchAll(/<img[^>]*>/g)].map(m=>m[0]);
  assert.ok(productImages.some(tag=>tag.includes(stem+'-1280.webp')),'Display cover '+slug);
  assert.ok(!productImages.some(tag=>tag.includes(stem+'-original.png')),'Original only for explicit zoom '+slug);
  for(const [suffix,format] of [['-original.png','image/png'],['-1280.webp','image/webp'],['-500.webp','image/webp']]){
   let r=await fetch(origin+'/catalog-media/makerworld/'+stem+suffix); assert.equal(r.status,200); assert.equal(r.headers.get('content-type')?.split(';')[0],format); assert.ok((await r.arrayBuffer()).byteLength>1000);
  }
  const cards=await get('/products?q='+encodeURIComponent({'isme-ozel-anahtarlik':'isme','manti-clicker-anahtarlik':'mant\u0131','doner-anahtarlik-teshir-standi':'te\u015fhir stand\u0131'}[slug]));
  assert.ok(cards.includes(stem+'-500.webp'),'Card thumbnail '+slug);
 }

 const xml=await get('/sitemap.xml');
 const locs=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 if(!process.env.CATALOG_TEST_PREVIEW){
  assert.equal(locs.length,120);assert.equal(new Set(locs).size,120);
  assert.equal(locs.filter(x=>x.includes('/urunler/')).length,92);
  for(const slug of hidden)assert.ok(!locs.includes('https://toptan3dcim.com/urunler/'+slug),'Hidden figure omitted from sitemap');
  assert.ok(locs.includes('https://toptan3dcim.com/products?cats=islevsel'));
 }
 console.log('PASS catalogue functional filter, 2 hidden direct/search/related/sitemap, retained stand, preserved PDP/WhatsApp MOQ, no card MOQ, three new disclosed covers and intact original gallery');
})().catch(e=>{console.error(e);process.exitCode=1});