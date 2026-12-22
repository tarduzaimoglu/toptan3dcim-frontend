import {parentCategoryKey} from "./category-taxonomy";
import type {Product} from "./types";

export const RECENT_PRODUCT_KEY="toptan_recent_products_v1";
export const RECENT_PRODUCT_LIMIT=12;
const LIMIT=6;
const identity=(p:Product)=>p.documentId||p.slug||p.id;

/** Select only active published catalogue records supplied by the server.
 * No identifiers are transmitted from recent-history storage. */
export function recommendProducts(current:Product,catalogue:Product[],recentSlugs:string[]=[]):Product[]{
 const unique=[...new Map(catalogue.filter(p=>p.slug&&identity(p)!==identity(current)&&p.slug!==current.slug).map(p=>[identity(p),p])).values()]
  .sort((a,b)=>(b.createdAtISO||"").localeCompare(a.createdAtISO||"")||(a.slug||"").localeCompare(b.slug||""));
 const result:Product[]=[];
 const seen=new Set<string>();
 function take(list:Product[],max:number){
   let added=0;
   for(const p of list){if(result.length>=LIMIT||added>=max)break;if(seen.has(identity(p)))continue;seen.add(identity(p));result.push(p);added++}
 }
 const parent=parentCategoryKey(current.category);
 take(unique.filter(p=>p.category===current.category),3);
 take(unique.filter(p=>p.category!==current.category&&parentCategoryKey(p.category)===parent),2);
 const bySlug=new Map(unique.map(p=>[p.slug,p]));
 take(recentSlugs.flatMap(slug=>{const p=bySlug.get(slug);return p?[p]:[]}),2);
 // Deterministic, diverse fallback: prefer categories/parents not yet shown,
 // then rotate remaining categories until the available slots are filled.
 while(result.length<LIMIT&&seen.size<unique.length){
   const usedParents=new Set(result.map(p=>parentCategoryKey(p.category)));
   const usedCategories=new Set(result.map(p=>p.category));
   const unused=unique.filter(p=>!seen.has(identity(p)));
   const next=unused.find(p=>!usedParents.has(parentCategoryKey(p.category)))||unused.find(p=>!usedCategories.has(p.category))||unused[0];
   if(!next)break;
   take([next],1);
 }
 return result;
}
export function parseRecentProducts(raw:string|null):string[]{
 try{const arr=JSON.parse(raw||"[]");return Array.isArray(arr)?[...new Set(arr.filter((v:unknown):v is string=>typeof v==="string"&&v.length>0&&v.length<=200))].slice(0,RECENT_PRODUCT_LIMIT):[];}catch{return []}
}
