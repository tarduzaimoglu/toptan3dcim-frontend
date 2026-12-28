// Presentation-only grouping of the published CMS categories. URLs still store
// the original CMS slugs, so existing links and catalogue history remain valid.
export type Category={key:string;label:string};
export type CategoryGroup={key:string;label:string;children:Category[]};
const groups: {key:string;label:string;leaves:Record<string,string>}[]=[
 {key:"keychains",label:"Anahtarlıklar",leaves:{"temali-anahtarliklar":"Temalı","hayvan-anahtarlik":"Hayvan","arac-anahtarlik":"Araç","logo-anahtarlik":"Logo","kisiye-ozel-anahtarliklar":"Kişiye Özel","hareketli-anahtarliklar-fidgets":"Hareketli","sevimli-tatlilar":"Tatlı","gym-anahtarlik":"Spor","dugun-and-nisan":"Hediyelik","turistik-hediyelikler":"Turistik"}},
 {key:"accessories",label:"Tokalar",leaves:{"bijuteri":"Saç aksesuarı"}},
 {key:"toys",label:"Oyuncaklar",leaves:{"viral-oyuncaklar":"Oyuncak"}},
 {key:"decor",label:"Dekorasyon",leaves:{"biblo-ev-dekorasyon":"Dekorasyon"}},
 {key:"stands",label:"Standlar",leaves:{"standlar":"Stand"}},
 {key:"functional",label:"İşlevsel",leaves:{"islevsel":"İşlevsel"}},
 {key:"pets",label:"Evcil Hayvan",leaves:{"evcil-hayvan-ueruenleri":"Evcil hayvan"}},
];
export function categoryLabel(key:string,fallback:string,slug?:string){
 if(slug==="donut-anahtarlik")return "Tatlı";
 for(const group of groups) if(Object.hasOwn(group.leaves,key)) return group.leaves[key];
 return fallback;
}
export function categoryGroups(categories:Category[]):CategoryGroup[]{
 const byKey=new Map(categories.map(c=>[c.key,c]));
 const consumed=new Set<string>();
 const result:CategoryGroup[]=[];
 for(const group of groups){
  const children=Object.entries(group.leaves).flatMap(([key,label])=>{
   if(!byKey.has(key))return [];
   consumed.add(key);
   return [{key:key==="gym-anahtarlik"?"ui-spor":key==="sevimli-tatlilar"?"ui-tatli":key,label}];
  });
  if(children.length)result.push({key:group.key,label:group.label,children});
 }
 for(const c of categories)if(!consumed.has(c.key)) result.push({key:c.key,label:c.label,children:[c]});
 return result;
}
function normalizeSelection(current:string[]){
 const next=new Set(current);
 if(next.delete("gym-anahtarlik")){next.add("ui-spor");next.add("ui-donut");}
 if(next.delete("sevimli-tatlilar"))next.add("ui-desserts");
 if(next.has("ui-tatli")||(next.has("ui-donut")&&next.has("ui-desserts"))){
  next.delete("ui-donut");next.delete("ui-desserts");next.add("ui-tatli");
 }
 return [...next];
}
export function selectedCategoryState(current:string[],keys:string[]):boolean|"mixed"{
 const selected=normalizeSelection(current);
 const all=keys.every(key=>selected.includes(key));
 if(all)return true;
 return keys.some(key=>selected.includes(key)||(key==="ui-tatli"&&(selected.includes("ui-donut")||selected.includes("ui-desserts"))))?"mixed":false;
}
export function toggleCategoryGroup(current:string[],keys:string[]){
 const selected=new Set(normalizeSelection(current));
 const all=keys.every(key=>selected.has(key));
 for(const key of keys){
  if(key==="ui-tatli"){selected.delete("ui-donut");selected.delete("ui-desserts");}
  if(all)selected.delete(key);else selected.add(key);
 }
 return [...selected];
}
// Two reviewed display leaves correct the donut's CMS misclassification while
// legacy CMS filter URLs retain their original exact membership.
export function categoryMatches(product:{category:string;slug?:string},key:string){
 if(key==="ui-spor")return product.category==="gym-anahtarlik"&&product.slug!=="donut-anahtarlik";
 if(key==="ui-tatli")return product.category==="sevimli-tatlilar"||product.slug==="donut-anahtarlik";
 if(key==="ui-donut")return product.slug==="donut-anahtarlik";
 if(key==="ui-desserts")return product.category==="sevimli-tatlilar";
 return product.category===key;
}

export function parentCategoryKey(category:string){
 return groups.find(group=>Object.hasOwn(group.leaves,category))?.key||category;
}


// Full, natural category headings for individual catalogue landing pages;
// compact labels on product cards and filter controls are deliberately unchanged.
const categoryHeadings:Record<string,string>={
 "temali-anahtarliklar":"Toptan Temalı Anahtarlıklar",
 "hayvan-anahtarlik":"Toptan Hayvan Figürlü Anahtarlıklar",
 "arac-anahtarlik":"Toptan Araç Anahtarlıkları",
 "logo-anahtarlik":"Toptan Logolu Anahtarlıklar",
 "kisiye-ozel-anahtarliklar":"Toptan Kişiye Özel Anahtarlıklar",
 "hareketli-anahtarliklar-fidgets":"Toptan Hareketli Anahtarlıklar",
 "sevimli-tatlilar":"Toptan Tatlı Temalı Anahtarlıklar",
 "gym-anahtarlik":"Toptan Spor Temalı Anahtarlıklar",
 "dugun-and-nisan":"Toptan Düğün ve Nişan Hediyelikleri",
 "turistik-hediyelikler":"Toptan Turistik Hediyelikler",
 "bijuteri":"Toptan Saç Aksesuarları",
 "viral-oyuncaklar":"Toptan Oyuncaklar",
 "biblo-ev-dekorasyon":"Toptan Dekoratif Ürünler",
 "standlar":"Toptan Standlar",
 "islevsel":"Toptan İşlevsel Ürünler",
 "evcil-hayvan-ueruenleri":"Toptan Evcil Hayvan Ürünleri",
 "ui-spor":"Toptan Spor Temalı Anahtarlıklar",
 "ui-tatli":"Toptan Tatlı Temalı Anahtarlıklar",
 "ui-desserts":"Toptan Tatlı Temalı Anahtarlıklar",
 "ui-donut":"Toptan Donut Anahtarlıklar",
};
export function catalogCategoryHeading(key:string,label?:string):string|undefined {
 return categoryHeadings[key]||(label?"Toptan "+label:undefined);
}
