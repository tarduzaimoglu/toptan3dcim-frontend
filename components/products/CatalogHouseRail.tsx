import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";

const rails={
 left:{href:"/teklif-al",label:"3D BASKI HİZMETİ",title:"Fikrini üretime dönüştür",copy:"STL modelini yükle, tahmini üretim bedelini incele.",cta:"Fiyat hesapla",image:"/catalog-rails/print.webp",alt:"3D baskı üretim sürecine ait örnek görsel"},
 right:{href:"/custom-products",label:"KURUMSAL ÜRETİM",title:"Markanıza özel ürünler",copy:"Logo, renk ve tasarım ihtiyaçlarını birlikte konuşalım.",cta:"Özel ürünler",image:"/catalog-rails/custom.webp",alt:"Katalogdan örnek promosyon ürünleri"},
} as const;
export default function CatalogHouseRail({side}:{side:"left"|"right"}){
 const rail=rails[side];
 const dark=side==="left";
 return <aside aria-label={rail.label} className={`store-house-rail store-house-rail-${side}`}>
   <Link href={rail.href} className={`store-house-card group border ${dark?"store-house-dark border-[#503A61] bg-[#503A61] text-[#F5F2ED]":"store-house-light border-[#DFDAD1] bg-[#F0E8DD] text-[#242322]"}`}>
     <div className="p-3 pt-5"><div aria-hidden className="mb-3 h-[3px] w-8 rounded-full bg-[#A65332]"/>
       <p className={`text-[10px] font-semibold tracking-[.13em] ${dark?"text-[#D39A82]":"text-[#503A61]"}`}>{rail.label}</p>
       <h2 className="mt-3 store-house-title font-bold leading-[1.12] tracking-[-.04em]">{rail.title}</h2>
       <p className={`store-house-copy mt-3 text-[13px] leading-5 ${dark?"text-[#E4DDE6]":"text-[#625D58]"}`}>{rail.copy}</p>
     </div>
     <div className="store-house-visual mx-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg">
      {dark?<div className="relative min-h-0 flex-1 overflow-hidden"><Image src="/catalog-rails/print.webp" alt="Temsili 3D baskı üretim görseli" fill sizes="205px" className="object-cover object-[67%_58%]" /></div>:
       <div className="flex min-h-0 flex-1 flex-col divide-y divide-[#DFDAD1] bg-white"><div className="relative min-h-0 flex-1"><Image src="/catalog-rails/pink.webp" alt="Pembe fiyonk anahtarlık" fill sizes="205px" className="object-contain p-1" /></div><div className="relative min-h-0 flex-1"><Image src="/catalog-rails/blue.webp" alt="Mavi fiyonk anahtarlık" fill sizes="205px" className="object-contain p-1" /></div></div>}
     </div>
     <div className="mt-auto p-3 pb-4">
       <span className={`flex min-h-12 items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-bold ${dark?"bg-[#F5F2ED] text-[#29252D]":"bg-[#503A61] text-white"}`}>{rail.cta}<ArrowUpRight size={16} aria-hidden className="shrink-0"/></span>
     </div>
   </Link>
 </aside>
}
