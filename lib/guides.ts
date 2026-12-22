import {strapiFetch,getMediaUrl,getMediaThumbUrl} from "@/lib/strapi";
import type {BlocksContent} from "@strapi/blocks-react-renderer";

export type GuideSection={heading:string;paragraphs:string[];bullets?:string[];links?:{label:string;href:string}[]};
export type Guide={
 slug:string;title:string;summary:string;cover?:string;coverAlt:string;publishedAt?:string;updatedAt?:string;
 sections?:GuideSection[];blocks?:BlocksContent;metaTitle?:string;metaDescription?:string;
};
export const FIRST_GUIDE_SLUG="toptan-3d-baski-anahtarlik-siparisi";
const initial:Guide={
 slug:FIRST_GUIDE_SLUG,title:"Toptan 3D Baskı Anahtarlık Siparişi Nasıl Planlanır?",
 summary:"Ürün çeşidi, renk, minimum sipariş miktarı ve özel tasarım ihtiyaçlarını netleştirerek toptan anahtarlık talebinizi hazırlayın.",
 cover:"/catalog-media/8a9a77dbfe352292ae41-1280-22c8b3fc811f.webp",coverAlt:"Toptan3Dcim kataloğundaki papatya anahtarlık",
 updatedAt:"2026-12-23",
 sections:[
  {heading:"1. Satış veya etkinlik amacınızı belirleyin",paragraphs:["Mağaza satışında tekrar talep edilebilecek çeşitleri düşünmek, etkinlikte ise katılımcı sayısı ve hediye amacını baştan belirlemek işinizi kolaylaştırır. Ürün yelpazesini geniş tutmadan önce hangi temaların hedef kitlenize uyduğunu değerlendirin."],links:[{label:"Araç anahtarlıkları",href:"/products?cats=arac-anahtarlik"},{label:"Temalı anahtarlıklar",href:"/products?cats=temali-anahtarliklar"},{label:"Düğün ve nişan hediyelikleri",href:"/products?cats=dugun-and-nisan"}]},
  {heading:"2. Ürün başına miktarı ve renkleri netleştirin",paragraphs:["Her ürünün katalog detayında minimum sipariş miktarı gösterilir. Renk seçenekleri ürüne göre değişebildiği için sipariş listenizi seçtiğiniz ürün ve renk üzerinden hazırlayın. Paketli ürünlerde ürün adındaki paket içeriğini ayrıca kontrol edin; minimum sipariş miktarını her zaman tekil ürün sayısı olarak yorumlamayın.","Birden fazla çeşit istiyorsanız toplam adet yerine her model ve renk için ayrı miktar yazmanız teklifin kapsamını daha anlaşılır hale getirir."],bullets:["Ürün adı veya katalog bağlantısı","Renk seçeneği (varsa)","Her ürün/renk için talep edilen miktar"]},
  {heading:"3. Katalog ürünü mü, markanıza özel tasarım mı?",paragraphs:["Mevcut katalog ürünlerinin yanı sıra, firmanıza özel promosyon ürünleri için ayrı talep formunu kullanabilirsiniz. Logo veya görsel referansınız, hedef miktarınız ve kullanım amacınız varsa bunları açıklamanıza ekleyin.","Özel tasarımın uygulanabilirliği, renk seçenekleri ve üretim kapsamı teknik değerlendirme sonucunda netleşir. Henüz kesinleşmemiş tercihlerinizi belirtmeniz de yeterlidir."],links:[{label:"Firmanıza özel ürün talebi",href:"/custom-products"}]},
  {heading:"4. Teklif talebinizi tek listede iletin",paragraphs:["Katalogdaki ürün detaylarından seçtiğiniz renk ve miktarı sepete ekleyebilirsiniz. Sepet, ödeme işlemi oluşturmak yerine ürün listenizi WhatsApp üzerinden sipariş talebi olarak hazırlamanızı sağlar. Mesajı göndermeden önce ürün adlarını, renkleri ve miktarları kontrol edin.","Fiyat, üretim kapsamı ve teslimat koşulları sipariş talebiniz değerlendirilirken netleşir. Sabit bir fiyat veya teslimat süresi varsaymak yerine talebinizle birlikte varsa hedef tarihinizi paylaşın."],links:[{label:"Ürün kataloğu",href:"/"},{label:"İletişim",href:"/contact"}]},
 ]
};
const normalize=(x:any):Guide=>({
 slug:String(x.Slug||x.slug||""),title:String(x.Title||x.title||""),summary:String(x.Summary||x.summary||""),
 cover:getMediaThumbUrl(x.CoverImage||x.coverImage)||getMediaUrl(x.CoverImage||x.coverImage)||undefined,
 coverAlt:x.CoverImage?.alternativeText||x.Title||x.title||"",
 updatedAt:x.updatedAt,publishedAt:x.publishedAt,blocks:Array.isArray(x.Content||x.content)?x.Content||x.content:undefined,
 metaTitle:x.seo?.metaTitle,metaDescription:x.seo?.metaDescription
});
export async function getGuides():Promise<Guide[]>{
 const posts:Guide[]=[];
 try{
  for(let page=1;;page++){
   const q=new URLSearchParams({"status":"published","fields[0]":"Title","fields[1]":"Slug","fields[2]":"Summary","fields[3]":"updatedAt","fields[4]":"publishedAt","populate[0]":"CoverImage","pagination[pageSize]":"100","pagination[page]":String(page),"sort":"publishedAt:desc"});
   const res=await strapiFetch<any>("/api/blog-posts?"+q,{revalidate:300,next:{tags:["guides"]}});
   posts.push(...(res.data||[]).map(normalize).filter((p:Guide)=>p.slug&&p.title));
   if(page>=(res.meta?.pagination?.pageCount||1))break;
  }
 }catch{/* Source-controlled article remains available if CMS is temporarily unavailable. */}
 if(!posts.some(p=>p.slug===initial.slug))posts.push(initial);
 return posts.sort((a,b)=>Date.parse(b.publishedAt||b.updatedAt||"")-Date.parse(a.publishedAt||a.updatedAt||""));
}
export async function getGuide(slug:string):Promise<Guide|null>{
 try{
  const q=new URLSearchParams({"status":"published","filters[Slug][$eq]":slug,"populate[0]":"CoverImage","pagination[pageSize]":"1"});
  const res=await strapiFetch<any>("/api/blog-posts?"+q,{revalidate:300,next:{tags:["guides"]}});
  if(res.data?.[0])return normalize(res.data[0]);
 }catch{/* A known local article can still be served. */}
 return slug===initial.slug?initial:null;
}
export const guidePath=(slug:string)=>"/rehber/"+encodeURIComponent(slug);
