"use client";

import Link from "next/link";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight} from "lucide-react";

const rails={
 left:{href:"/teklif-al",label:"3D BASKI HİZMETİ",title:"Fikrini üretime dönüştür.",subtitle:"3D baskı fiyat hesaplama",copy:"STL dosyanı yükle, üretim seçeneklerini belirle ve tahmini baskı bedelini incele.",topics:["Prototip","Özel parçalar","Üretim talepleri"],cta:"3D baskı fiyatı hesapla",image:"/catalog-rails/print.webp",alt:"3D baskı üretim sürecine ait örnek görsel"},
 right:{href:"/custom-products",label:"KURUMSAL ÜRETİM",title:"Markanıza özel ürünler.",subtitle:"Promosyon ve kurumsal hediyelik",copy:"Logo, renk ve tasarım ihtiyaçlarınıza göre toplu üretim talebinizi birlikte şekillendirelim.",topics:["Kurumsal hediyelik","Etkinlik ürünleri","Toplu üretim"],cta:"Özel ürün talebi oluştur",image:"/catalog-rails/custom.webp",alt:"Katalogdan örnek promosyon ürünleri"},
} as const;
export default function CatalogHouseRail({side}:{side:"left"|"right"}){
 const rail=rails[side];
 const dark=side==="left";
 const [visible,setVisible]=useState(false);
 const railRef=useRef<HTMLElement>(null);
 useEffect(()=>{
   const banner=document.querySelector(".store-catalog-banners");
   const header=document.querySelector(".store-header");
   if(!banner||!header)return;
   const media=window.matchMedia("(min-width:1900px) and (min-height:560px)");
   let frame=0,shown=false;
   function measure(){
     frame=0;
     if(!banner||!header)return;
     const next=media.matches&&banner.getBoundingClientRect().bottom<=Math.max(0,header.getBoundingClientRect().bottom)+.5;
     if(next===shown)return;
     shown=next;
     if(!next&&railRef.current?.contains(document.activeElement)){
       const fallback=Array.from(banner.querySelectorAll<HTMLAnchorElement>("a")).find(link=>link.getAttribute("href")===rail.href);
       fallback?.focus({preventScroll:true});
     }
     setVisible(next);
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
   window.addEventListener("scroll",schedule,{passive:true});
   window.addEventListener("resize",schedule,{passive:true});
   media.addEventListener("change",schedule);
   const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(schedule):null;
   observer?.observe(banner);observer?.observe(header);
   schedule();
   return()=>{window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule);observer?.disconnect();cancelAnimationFrame(frame)};
 },[rail.href]);
 return <aside ref={railRef} inert={!visible} aria-hidden={!visible} data-visible={visible} aria-label={rail.label} className={`store-house-rail store-house-rail-${side}`}>
   <Link href={rail.href} className={`store-house-card group border ${dark?"store-house-dark border-[#503A61] bg-[#503A61] text-[#F5F2ED]":"store-house-light border-[#DFDAD1] bg-[#F0E8DD] text-[#242322]"}`}>
     <div className="store-house-content p-3 pt-5"><div aria-hidden className="mb-3 h-[3px] w-8 rounded-full bg-[#A65332]"/>
       <p className={`text-[10px] font-semibold tracking-[.13em] ${dark?"text-[#D39A82]":"text-[#503A61]"}`}>{rail.label}</p>
       <h2 className="mt-3 store-house-title font-bold leading-[1.12] tracking-[-.04em]">{rail.title}</h2>
       <p className={`store-house-subtitle mt-3 font-semibold ${dark?"text-[#F3EEE7]":"text-[#503A61]"}`}>{rail.subtitle}</p>
       <p className={`store-house-copy mt-3 text-[13px] leading-5 ${dark?"text-[#E4DDE6]":"text-[#625D58]"}`}>{rail.copy}</p>
       <ul className={`store-house-topics mt-3 flex flex-wrap gap-1 ${dark?"text-[#F3EEE7]":"text-[#503A61]"}`}>{rail.topics.map(topic=><li key={topic} className="rounded-full border border-current/30 px-2 py-1 text-[11px] font-medium">{topic}</li>)}</ul>
     </div>
     <div className="store-house-visual mx-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg">
      {dark?<div className="relative min-h-0 flex-1 overflow-hidden"><Image src="/catalog-rails/print.webp" alt="3D baskı nozul ve üretim tablası" fill sizes="(max-width:2048px) 250px, 480px" className="object-cover object-[67%_58%]" /></div>:
       <div className="flex min-h-0 flex-1 flex-col divide-y divide-[#DFDAD1] bg-white"><div className="relative min-h-0 flex-1"><Image src="/catalog-rails/pink.webp" alt="Pembe fiyonk anahtarlık" fill sizes="(max-width:2048px) 250px, 480px" className="object-contain p-1" /></div><div className="relative min-h-0 flex-1"><Image src="/catalog-rails/blue.webp" alt="Mavi fiyonk anahtarlık" fill sizes="(max-width:2048px) 250px, 480px" className="object-contain p-1" /></div></div>}
     </div>
     <div className="mt-auto p-3 pb-4">
       <span className={`flex min-h-12 items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13px] leading-tight font-bold ${dark?"bg-[#F5F2ED] text-[#29252D]":"bg-[#503A61] text-white"}`}>{rail.cta}<ArrowUpRight size={16} aria-hidden className="shrink-0"/></span>
     </div>
   </Link>
 </aside>
}
