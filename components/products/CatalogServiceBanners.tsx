"use client";

import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";

const banners=[
 {href:"/teklif-al",label:"3D BASKI HİZMETİ",title:"Fikrini üretime dönüştür",copy:"STL modelini yükle, tahmini üretim bedelini incele.",cta:"Fiyat hesapla",image:"/catalog-banners/print.webp",color:"#F2EBFF",stage:"#F2EBFF",alt:"3D baskı üretim sürecine ait örnek görsel"},
 {href:"/custom-products",label:"KURUMSAL ÜRETİM",title:"Markanıza özel ürünler",copy:"Logo ve tasarım ihtiyaçlarınızı birlikte değerlendirelim.",cta:"Özel ürünleri incele",image:"/catalog-banners/custom.webp",color:"#FFF8EE",stage:"#fefefe",alt:"Papatya biçiminde örnek promosyon anahtarlığı"},
 {href:"/contact",label:"TOPTAN TALEPLER",title:"Aradığınız ürünü bulamadınız mı?",copy:"Ürün, adet ve ihtiyaçlarınızı bize iletin.",cta:"İletişime geç",image:"/catalog-banners/wholesale.webp",color:"#F4F2F7",stage:"linear-gradient(#dedee2,#f1f2f6)",alt:"Katalogdan örnek kırmızı sonsuz küp ürünleri"},
] as const;
export default function CatalogServiceBanners(){
 return <nav aria-label="Üretim ve toptan hizmetleri" className="no-scrollbar mb-4 mt-2 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:mb-5 lg:grid lg:grid-cols-3 lg:gap-4">
  {banners.map(b=><Link key={b.href} href={b.href} style={{backgroundColor:b.color}} onFocus={(event)=>{
      const card=event.currentTarget,rail=card.parentElement;
      if(rail&&rail.scrollWidth>rail.clientWidth+1){
        const offset=card.getBoundingClientRect().left-rail.getBoundingClientRect().left;
        rail.scrollTo({left:rail.scrollLeft+offset,behavior:"instant"});
      }
    }} className="group relative flex min-h-[150px] w-[calc(100%-22px)] shrink-0 snap-start overflow-hidden rounded-xl border border-[#E5E1EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:w-[calc(50%-8px)] lg:w-auto">
    <div className="relative z-10 flex min-w-0 basis-[64%] flex-col justify-center p-3 sm:p-4">
      <p className="text-[10px] font-semibold tracking-wide text-[#6D28D9]">{b.label}</p>
      <h2 className="mt-1 text-base font-semibold leading-tight tracking-tight text-[#171526] xl:text-xl">{b.title}</h2>
      <p className="mt-1.5 text-xs leading-snug text-[#596273]">{b.copy}</p>
      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] group-hover:underline">{b.cta}<ArrowUpRight size={14} aria-hidden/></span>
    </div>
    <div className="relative min-w-0 flex-1" style={{background:b.stage}}><Image src={b.image} alt={b.alt} fill sizes="(max-width:1024px) 35vw, 180px" className={b.href==="/teklif-al"?"object-cover":"object-contain"} /></div>
  </Link>)}
 </nav>
}
