import type {Metadata} from "next";
import {notFound} from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {BlocksRenderer} from "@strapi/blocks-react-renderer";
import {getGuide,getGuides,guidePath} from "@/lib/guides";

type Props={params:Promise<{slug:string}>};
const origin="https://toptan3dcim.com";
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const g=await getGuide((await params).slug);if(!g)notFound();
 const title=g.metaTitle||g.title+" | Toptan3Dcim",description=g.metaDescription||g.summary,url=guidePath(g.slug);
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"article",...(g.cover?{images:[g.cover]}:{})},twitter:{card:"summary_large_image",title,description,...(g.cover?{images:[g.cover]}:{})}};
}
export default async function GuidePage({params}:Props){
 const g=await getGuide((await params).slug);if(!g)notFound();
 const related=(await getGuides()).filter(x=>x.slug!==g.slug).slice(0,3);
 const canonical=origin+guidePath(g.slug);
 const json=[{"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.summary,mainEntityOfPage:canonical,author:{"@type":"Organization",name:"Toptan3Dcim"},publisher:{"@type":"Organization",name:"Toptan3Dcim"},...(g.cover?{image:new URL(g.cover,origin).href}:{}),...(g.publishedAt?{datePublished:g.publishedAt}:{}),...(g.updatedAt?{dateModified:g.updatedAt}:{})},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Ürün kataloğu",item:origin},{"@type":"ListItem",position:2,name:"Rehber",item:origin+"/rehber"},{"@type":"ListItem",position:3,name:g.title,item:canonical}]}];
 return <section className="mx-auto max-w-[1240px] px-4 py-7 sm:px-8 sm:py-12">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(json).replace(/</g,"\\u003c")}}/>
  <nav aria-label="Sayfa yolu" className="mb-5 flex flex-wrap gap-2 text-sm text-[#625D58]"><Link href="/">Ürün kataloğu</Link><span aria-hidden>/</span><Link href="/rehber">Rehber</Link><span aria-hidden>/</span><span className="font-semibold">{g.title}</span></nav>
  <article>
   <header className="grid items-center gap-7 border-b border-[#DFDAD1] pb-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
    <div><p className="mb-3 text-xs font-bold tracking-[.14em] text-[#503A61]">SİPARİŞ REHBERİ</p><h1 className="text-3xl font-bold leading-tight tracking-[-.035em] sm:text-5xl">{g.title}</h1><p className="mt-5 text-base leading-7 text-[#625D58] sm:text-lg">{g.summary}</p></div>
    {g.cover&&<figure><div className="relative aspect-[4/3] max-h-[380px] overflow-hidden rounded-2xl border border-[#DFDAD1] bg-white"><Image src={g.cover} alt={g.coverAlt} fill sizes="(max-width:1024px) 100vw, 50vw" priority className="object-contain p-5"/></div></figure>}
   </header>
   {g.sections&&<details className="mt-5 rounded-xl border border-[#DFDAD1] bg-[#FCFAF7] px-4 lg:hidden"><summary className="flex min-h-11 cursor-pointer items-center font-semibold text-[#503A61]">Bu rehberde</summary><ol className="space-y-3 pb-4 text-sm text-[#625D58]">{g.sections.map((s,i)=><li key={s.heading}><a href={"#bolum-"+(i+1)} className="hover:underline">{s.heading}</a></li>)}</ol></details>}
   <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
    <div className="min-w-0 max-w-[780px]">
     {g.sections?.map((s,i)=><section key={s.heading} id={"bolum-"+(i+1)} className="mb-8 scroll-mt-24 border-b border-[#DFDAD1] pb-7 last:border-b-0">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{s.heading}</h2>{s.paragraphs.map(p=><p key={p} className="mb-4 text-base leading-7 text-[#625D58]">{p}</p>)}
      {s.bullets&&<ul className="mb-5 list-disc space-y-2 pl-6 text-[#625D58]">{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}
      {s.links&&<div className="flex flex-wrap gap-x-5 gap-y-2">{s.links.map(l=><Link key={l.href} href={l.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#503A61] hover:underline">{l.label}<ArrowUpRight size={15} aria-hidden/></Link>)}</div>}
     </section>)}
     {g.blocks&&<div className="prose prose-slate max-w-none break-words text-[#625D58] leading-7 [&_h2]:mt-7 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-5 [&_h3]:font-semibold [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-2 [&_a]:text-[#503A61] [&_a]:underline"><BlocksRenderer content={g.blocks}/></div>}
    </div>
    <aside className="rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7] p-5 sm:p-6 lg:sticky lg:top-24">
     {g.sections&&<nav aria-label="Rehber içeriği" className="hidden lg:block"><h2 className="mb-3 text-lg font-bold">Bu rehberde</h2><ol className="space-y-3 border-b border-[#DFDAD1] pb-5 text-sm text-[#625D58]">{g.sections.map((s,i)=><li key={s.heading}><a href={"#bolum-"+(i+1)} className="hover:underline">{s.heading}</a></li>)}</ol></nav>}
     <h2 className="mb-3 mt-5 text-lg font-bold">Siparişinizi planlayın</h2><Link href="/" className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#503A61] px-3 text-center text-sm font-semibold text-white">Ürün kataloğu</Link><Link href="/custom-products" className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#503A61] px-3 text-center text-sm font-semibold text-[#503A61]">Firmanıza özel ürünler</Link>
    </aside>
   </div>
  </article>
  {related.length>0&&<section className="mt-10 border-t border-[#DFDAD1] pt-6"><h2 className="mb-4 text-2xl font-bold">Diğer rehberler</h2><ul className="grid gap-3 sm:grid-cols-3">{related.map(r=><li key={r.slug}><Link href={guidePath(r.slug)} className="block rounded-xl border border-[#DFDAD1] bg-[#FCFAF7] p-4 font-semibold text-[#503A61] hover:underline">{r.title}</Link></li>)}</ul></section>}
  <Link href="/rehber" className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-[#503A61] hover:underline">← Tüm rehberler</Link>
 </section>
}
