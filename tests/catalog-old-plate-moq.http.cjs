const assert = require('node:assert/strict');
const origin = process.env.CATALOG_TEST_ORIGIN || 'http://127.0.0.1:3228';
const cms = process.env.CATALOG_TEST_CMS_ORIGIN || 'http://127.0.0.1:1338';
const changes = {
 'volkswagen-anahtarlik':{id:'367',doc:'bvb6z8v04tuw5gtwda1cr787',min:14},
 'audi-anahtarlik':{id:'364',doc:'a32v4zhz3qqwexs65ktuiomk',min:16},
 'hyundai-anahtarlik':{id:'366',doc:'tb69gbcozrzd1ztqmda8xbfx',min:15},
 'opel-anahtarlik':{id:'360',doc:'wmmz97730k8wlj578p9bvfxy',min:16},
 'hareketli-stres-yildizi':{id:'makerworld-372777',doc:'makerworld-372777',min:9},
};
const locals = {
 'isme-ozel-anahtarlik':12,'hareketli-stres-yildizi':9,'fotografli-kamera-anahtarlik':12,
 'katlanabilir-telefon-standi-anahtarlik':12,'manti-clicker-anahtarlik':12,
 'motor-ariza-lambasi-anahtarlik':49,'tek-elle-kitap-sayfasi-tutucu':20,
 'viral-hamam-bocegi-figur':3,'kapibara-figur':47,'hareketli-iskelet-anahtarlik':24,
 'doner-anahtarlik-teshir-standi':1,'yedi-kancali-duvar-anahtar-askiligi':7,
 'kisiye-ozel-tr-plaka-anahtarlik':17,'klavye-tusu-tipi-clicker-anahtarlik':45,
};
async function get(url) { const r=await fetch(url); assert.equal(r.status,200,url); return r; }
async function main(){
 const raw=await (await get(cms+'/api/products?status=published&filters[isActive][$eq]=true&pagination[pageSize]=100&fields[0]=slug&fields[1]=minQty&fields[2]=title')).json();
 assert.equal(raw.data.length,79,'All 79 active CMS products');
 const expected=new Map(raw.data.map(p=>[p.slug,{min:Number(p.minQty??1),title:p.title,id:String(p.id),doc:p.documentId}]));
 for(const [slug,v] of Object.entries(changes)){if(slug==='hareketli-stres-yildizi')continue;const p=expected.get(slug);assert.equal(p.id,v.id);assert.equal(p.doc,v.doc);assert.equal(p.min,12,'CMS unchanged; explicit quote overlay'); p.min=v.min;}
 for(const [slug,min] of Object.entries(locals))expected.set(slug,{min,...(changes[slug]||{})});
 assert.equal(expected.size,93);
 const sitemap=await (await get(origin+'/sitemap.xml')).text();const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.equal(locs.length,122);assert.equal(new Set(locs).size,122);
 const names=[...expected.keys()];
 async function inspect(slug){const item=expected.get(slug);const html=await (await get(origin+'/urunler/'+slug)).text();const input=html.match(/<input[^>]*id="product-quantity"[^>]*>/)?.[0]||'';assert.ok(input.includes('min="'+item.min+'"')&&input.includes('value="'+item.min+'"'),'Exact PDP quantity '+slug+' expected '+item.min);assert.ok(html.includes(encodeURIComponent('Sipariş miktarı: '+item.min)),'Exact WhatsApp default '+slug);assert.ok(locs.includes('https://toptan3dcim.com/urunler/'+slug),'Sitemap '+slug);}
 for(let i=0;i<names.length;i+=5)await Promise.all(names.slice(i,i+5).map(inspect));
 for(const [slug,v] of Object.entries(changes)){
  const title=expected.get(slug).title||'Hareketli Stres Yıldızı';
  const q=encodeURIComponent(title);
  const list=await (await get(origin+'/products?q='+q)).text();assert.ok(list.includes('/urunler/'+slug),'Catalogue card '+slug);
  assert.ok(list.includes('Min. sipariş:')&&list.includes('>'+v.min+'</span>'),'Catalogue new MOQ '+slug);
  const rel=await (await get(origin+'/api/products/related?slug=tek-elle-kitap-sayfasi-tutucu&cats=&q='+q+'&sort=minqty_asc&page=1')).json();
  const p=rel.products.find(p=>p.slug===slug);assert.ok(p,'Related API scoped result '+slug);assert.equal(p.minQty,v.min,'Related MOQ '+slug);
  console.log('PASS exact new MOQ '+slug+' '+v.min+' PDP/card/related/WhatsApp');
 }
 console.log('PASS all 93 product quote inputs and WhatsApp defaults, five legacy targeted overrides; 81 unchanged existing, seven approved additions, CMS baseline retained; 122 unique sitemap URLs.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
