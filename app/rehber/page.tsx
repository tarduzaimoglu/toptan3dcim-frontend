import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight,ArrowRight} from "lucide-react";
import {getGuides,guidePath} from "@/lib/guides";

export const metadata:Metadata={title:"Toptan 3D Baskı ve Sipariş Rehberi | Toptan3Dcim",description:"Toptan 3D baskı ürünlerini seçme, sipariş hazırlama ve kurumsal promosyon talepleri için pratik rehberler.",alternates:{canonical:"/rehber"},openGraph:{title:"Toptan 3D Baskı ve Sipariş Rehberi",description:"Toptan ürün seçimi ve sipariş hazırlığı için pratik rehberler.",url:"/rehber",type:"website"}};
export default async function GuideIndex(){
 const guides=await getGuides();
 return <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 sm:py-14">
  <nav aria-label="Sayfa yolu" className="mb-5 text-sm text-[#625D58]"><Link href="/" className="hover:underline">Ürün kataloğu</Link><span aria-hidden> / </span>Rehber</nav>
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFDAD1] pb-6">
   <div><p className="mb-3 text-xs font-bold tracking-[.14em] text-[#503A61]">TOPTAN3DCİM REHBER</p><h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Toptan 3D baskı ve sipariş rehberi</h1><p className="mt-3 max-w-xl leading-relaxed text-[#625D58]">Ürün seçimi, sipariş hazırlığı ve firmanıza özel üretim talepleri için pratik bilgiler.</p></div>
   <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#503A61]">Ürünleri keşfet <ArrowUpRight size={17} aria-hidden/></Link>
  </div>
  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
   {guides.map(g=><article key={g.slug} className="overflow-hidden rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7]"><Link href={guidePath(g.slug)} className="group block">
    {g.cover&&<div className="relative aspect-[4/3] bg-white"><Image src={g.cover} alt={g.coverAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-contain p-4"/></div>}
    <div className="p-5 sm:p-6"><p className="mb-2 text-xs font-semibold tracking-wide text-[#503A61]">SİPARİŞ REHBERİ</p><h2 className="text-xl font-bold tracking-tight group-hover:underline">{g.title}</h2><p className="mt-3 text-sm leading-6 text-[#625D58]">{g.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#503A61]">Rehberi oku <ArrowRight size={16} aria-hidden/></span></div>
   </Link></article>)}
  </div>
 </section>
}
