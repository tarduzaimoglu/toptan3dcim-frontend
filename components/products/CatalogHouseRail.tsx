"use client";

import Link from "next/link";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight} from "lucide-react";

const rails={
 left:{href:"/teklif-al",label:"3D BASKI HİZMETİ",title:"Fikrini üretime dönüştür.",copy:"Prototip, özel parçalar ve adetli üretim için 3D modelinizi yükleyin; malzeme ve adet tercihlerinize göre tahmini baskı bedelini görün.",short:"Prototip ve özel parça üretimi.",section:"3D baskı fiyatı hesaplama",steps:["STL modelini yükle.","Malzeme, renk ve adedi seç.","Tahmini baskı bedelini gör."],note:"Nihai teklif, modelin incelenmesiyle netleşir.",cta:"3D baskı fiyatı hesapla",image:"/catalog-rails/printer-campaign.webp",alt:"3D yazıcı ve baskı tablası"},
 right:{href:"/custom-products",label:"KURUMSAL ÜRETİM",title:"Markanıza özel ürünler.",copy:"Logolu anahtarlıklar, fuar ve etkinlik hediyeleri, özgün promosyon ürünleri. Markanızın renk ve tasarım ihtiyaçlarına göre toplu üretim talebinizi oluşturun.",short:"Kurumsal promosyon ve hediyelik ürünler.",section:"İhtiyacınıza göre üretim",steps:["Ürün fikrinizi anlatın.","Logo veya referansınızı ekleyin.","Tahmini adedi paylaşın."],note:"Talebiniz ekibimiz tarafından değerlendirilir.",cta:"Özel ürün talebi oluştur",image:"/catalog-rails/corporate-campaign.webp",alt:"Örnek tasarım konsepti: renkli boş 3D baskı anahtarlıklar"},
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
   <Link href={rail.href} className={`store-house-card store-campaign group ${dark?"store-campaign-print":"store-campaign-custom"}`}>
     <header className="store-campaign-intro">
       <div aria-hidden className="store-campaign-rule"/>
       <p className="store-campaign-eyebrow">{rail.label}</p>
       <h2 className="store-campaign-title">{rail.title}</h2>
       <p className="store-campaign-body store-campaign-long">{rail.copy}</p>
       <p className="store-campaign-body store-campaign-short">{rail.short}</p>
     </header>
     <div className="store-campaign-photo">
       <Image src={rail.image} alt={rail.alt} fill sizes="(max-width:2048px) 250px, 500px" className="store-campaign-image" />
     </div>
     <section className="store-campaign-detail">
       {!dark&&<p className="store-campaign-concept">Tasarım örneği</p>}
       <h3>{rail.section}</h3>
       <ol>{rail.steps.map((step,i)=><li key={step}><span aria-hidden>{String(i+1).padStart(2,"0")}</span><span>{step}</span></li>)}</ol>
     </section>
     <div className="store-campaign-footer">
       <p>{rail.note}</p>
       <span className="store-campaign-cta">{rail.cta}<ArrowUpRight size={19} aria-hidden className="shrink-0"/></span>
     </div>
   </Link>
 </aside>
}
