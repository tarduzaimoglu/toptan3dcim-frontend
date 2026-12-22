"use client";

import {useEffect,useState} from "react";
import {ProductCard} from "./ProductCard";
import type {Product} from "@/lib/products/types";
import {recommendProducts,parseRecentProducts,RECENT_PRODUCT_KEY,RECENT_PRODUCT_LIMIT} from "@/lib/products/recommendations";

type Props={product:Product;catalogue:Product[];children:React.ReactNode};

function Recommendations({product,catalogue}:{product:Product;catalogue:Product[]}){
 const [recent,setRecent]=useState<string[]>([]);
 useEffect(()=>{
   try{
     const previous=parseRecentProducts(localStorage.getItem(RECENT_PRODUCT_KEY));
     const active=new Set(catalogue.map(p=>p.slug));
     const known=previous.filter(slug=>active.has(slug)&&slug!==product.slug);
     setRecent(known);
     const update=product.slug?[product.slug,...known].slice(0,RECENT_PRODUCT_LIMIT):known;
     localStorage.setItem(RECENT_PRODUCT_KEY,JSON.stringify(update));
   }catch{setRecent([])}
 },[product.slug,catalogue]);
 const suggestions=recommendProducts(product,catalogue,recent);
 if(!suggestions.length)return null;
 return <section id="oneriler" aria-labelledby="recommendations-heading" className="mt-12 scroll-mt-28 border-t border-[#DFDAD1] pt-8">
   <h2 id="recommendations-heading" className="mb-6 text-2xl font-semibold tracking-tight">İlginizi çekebilecek ürünler</h2>
   <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">{suggestions.map(p=><ProductCard key={p.documentId||p.id} product={p}/>)}</div>
 </section>
}
export default function ProductPageCatalog({product,catalogue,children}:Props){
 return <>{children}<Recommendations key={product.slug||product.id} product={product} catalogue={catalogue}/></>
}
