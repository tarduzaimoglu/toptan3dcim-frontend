import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const origin='https://toptan3dcim.com';
const manifestPath='lib/products/catalog-media.json';
const output='public/catalog-media';
const hash=b=>createHash('sha256').update(b).digest('hex');
const normalize=u=>u.startsWith('/uploads/')?'/backend'+u:u.replace('https://kesiolabs-slave1.tail4be241.ts.net/uploads/','/backend/uploads/');
const request=async url=>{
 for(let attempt=0;attempt<3;attempt++){try{const r=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error(r.status);return r;}catch(e){if(attempt===2)throw e;await new Promise(r=>setTimeout(r,500*(attempt+1)));}}
};
const images=new Map();let products=0;
for(let page=1;;page++){
 const q=new URLSearchParams({'status':'published','filters[isActive][$eq]':'true','pagination[pageSize]':'100','pagination[page]':String(page),'sort':'order:asc','populate[0]':'image','populate[1]':'category_product','populate[2]':'variants.VariantImage'});
 const data=await (await request(origin+'/backend/api/products?'+q)).json();
 for(const p of data.data){products++;for(const m of [...(Array.isArray(p.image)?p.image:[p.image]),...(p.variants||[]).flatMap(v=>Array.isArray(v.VariantImage)?v.VariantImage:[v.VariantImage])])if(m?.url)images.set(normalize(m.url),m);}
 if(page>=data.meta.pagination.pageCount)break;
}
await mkdir(output,{recursive:true});
let previous={};try{previous=JSON.parse(await readFile(manifestPath,'utf8'));}catch{}
const manifest={}; let done=0, originals=0, cards=0, previews=0;
const entries=[...images.entries()].sort(([a],[b])=>a.localeCompare(b));
const render=async ([key,m])=>{
 const stamp=m.updatedAt||m.hash||key;
 const old=previous[key];
 if(old?.stamp===stamp&&old.card&&old.preview){try{await readFile('public'+old.card);await readFile('public'+old.preview);manifest[key]=old;cards+=old.cardBytes;previews+=old.previewBytes;originals+=old.sourceBytes;done++;return;}catch{}}
 // The original is read for offline generation only, never replaced.
 const bytes=Buffer.from(await (await request(new URL(key,origin))).arrayBuffer());
 const digest=hash(bytes);
 const create=async (size,quality)=>{
  const b=await sharp(bytes).rotate().resize({width:size,height:size,fit:'inside',withoutEnlargement:true}).webp({quality,effort:5}).toBuffer();
  const path='/catalog-media/'+digest.slice(0,20)+'-'+size+'-'+hash(b).slice(0,12)+'.webp';await writeFile('public'+path,b);return {path,bytes:b.length};
 };
 const [card,preview]=await Promise.all([create(500,83),create(1280,88)]);
 manifest[key]={stamp,sourceSha256:digest,sourceBytes:bytes.length,card:card.path,cardBytes:card.bytes,preview:preview.path,previewBytes:preview.bytes};
 originals+=bytes.length;cards+=card.bytes;previews+=preview.bytes;
 if(++done%20===0)console.log('processed',done,'/',entries.length);
};
let cursor=0;await Promise.all(Array.from({length:4},async()=>{while(cursor<entries.length){const i=cursor++;await render(entries[i]);}}));
await writeFile(manifestPath,JSON.stringify(Object.fromEntries(Object.entries(manifest).sort(([a],[b])=>a.localeCompare(b))),null,2)+'\n');
console.log(JSON.stringify({products,uniqueImages:images.size,originals,cards,previews}));
