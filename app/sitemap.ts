import type {MetadataRoute} from "next";
import {getBlogPosts,getProductSitemapEntries,getCatalogProducts} from "@/lib/strapi";
const origin="https://toptan3dcim.com";
const date=(value?:string)=>value&&Number.isFinite(Date.parse(value))?{lastModified:new Date(value)}:{};
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 if(process.env.VERCEL_ENV==="preview"||process.env.TOPTAN_PREVIEW==="1")return [];
 const [blogs,products,catalog]=await Promise.all([getBlogPosts().catch(()=>[]),getProductSitemapEntries(),getCatalogProducts()]);
 const routes=["/","/teklif-al","/custom-products","/contact","/corporate","/faq","/privacy-policy","/delivery-returns","/terms-of-use","/distance-selling"];
 return [...routes.map(path=>({url:origin+(path==="/"?"":path)})),...[...new Set<string>(catalog.map(p=>p.category).filter(Boolean))].sort().map(key=>({url:origin+"/products?cats="+encodeURIComponent(key)})),...blogs.filter(p=>p.slug).map(p=>({url:origin+"/blog/"+encodeURIComponent(p.slug),...date(p.updatedAt)})),...products.filter(p=>p.slug).map(p=>({url:origin+"/urunler/"+encodeURIComponent(p.slug),...date(p.updatedAt)}))];
}
