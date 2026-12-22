"use client";

import { useMemo,useRef,useState } from "react";
import Image from "next/image";
import { ArrowRight,FileImage,UploadCloud,X } from "lucide-react";
import LogoPreview3D from "./LogoPreview3D";
import ProductTypeGrid from "./ProductTypeGrid";
import QuoteForm from "./QuoteForm";
import { MAX_LOGO_FILE_MB,OTHER_CUSTOM_PRODUCT_TITLE,validateLogoFile,type CustomProductType } from "@/lib/custom-products/constants";

type Example={title:string;image:string;slug:string};
function formatBytes(bytes:number){return bytes>=1024*1024?`${(bytes/1024/1024).toFixed(1)} MB`:`${Math.ceil(bytes/1024)} KB`}
export default function CustomProductsClient({productTypes,examples=[]}:{productTypes:CustomProductType[];examples?:Example[]}){
 const [logoFile,setLogoFile]=useState<File|null>(null),[fileError,setFileError]=useState<string|null>(null),[isDragging,setIsDragging]=useState(false),[selectedIds,setSelectedIds]=useState<string[]>([]),[otherSelected,setOtherSelected]=useState(false);
 const fileInput=useRef<HTMLInputElement>(null);
 const selectedTypes=useMemo(()=>productTypes.filter(type=>selectedIds.includes(type.id)),[productTypes,selectedIds]);
 function acceptFile(file?:File){if(!file)return;const error=validateLogoFile(file);setFileError(error);if(!error)setLogoFile(file)}
 function toggleType(id:string){setSelectedIds(current=>current.includes(id)?current.filter(item=>item!==id):[...current,id])}
 return <section className="min-h-screen bg-white text-slate-900">
   <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
     <div className="grid items-center gap-8 lg:grid-cols-[1fr_.85fr]">
       <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#7C3AED]">Kurumsal çözümler</p><h1 className="mt-3 max-w-3xl text-3xl font-black tracking-tight leading-[1.12] sm:text-4xl lg:text-5xl">Firmanıza özel promosyon ve hediyelik ürünler</h1><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Markanızı ve etkinliklerinizi akılda kalıcı hale getiren 3D baskı ürünleri için ihtiyacınızı paylaşın. Logolu anahtarlık, eşantiyon, kurumsal hediye veya firmanıza özel ürün konseptlerini birlikte değerlendirelim.</p><a href="#teklif" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#7C3AED] px-5 text-sm font-bold text-white hover:bg-[#6D28D9]">Teklif talebi oluştur <ArrowRight size={18} aria-hidden/></a></div>
       {examples.length>0?<div><div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-100 bg-white p-2">{examples.map(e=><div key={e.slug} className="min-w-0"><div className="relative aspect-square overflow-hidden rounded-xl"><Image src={e.image} alt={e.title} fill sizes="(max-width:1024px) 28vw, 160px" className="object-contain"/></div></div>)}</div><p className="mt-2 text-xs text-slate-500">Kataloğumuzdan ürün örnekleri</p></div>:<div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:p-6"><h2 className="text-lg font-bold">İşletmenize uygun bir yaklaşım</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600"><li>Logolu anahtarlıklar ve marka eşantiyonları</li><li>Etkinlik ve kurumsal hediyelik ürünler</li><li>İhtiyaca göre özel tasarım ve üretim değerlendirmesi</li></ul></div>}
     </div>
     <div className="mt-8 grid gap-4 border-y border-slate-200 py-5 sm:grid-cols-3 sm:divide-x sm:gap-0 md:mt-10">
       {[["01","İhtiyacınızı paylaşın","Ürün türü, adet, marka veya etkinlik bilgisi."],["02","Tasarım ve üretim değerlendirmesi","Logo, malzeme ve üretilebilirliği birlikte değerlendirelim."],["03","Teklif alın","Teknik kapsam netleştiğinde ekibimiz teklif için iletişime geçer."]].map(([n,title,description])=><div key={n} className="flex gap-3 sm:px-4 sm:first:pl-0"><span className="shrink-0 text-lg font-black text-[#7C3AED]">{n}</span><div><h2 className="text-sm font-bold">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-600">{description}</p></div></div>)}
     </div>
     <div id="teklif" className="scroll-mt-28 mt-8 grid gap-6 lg:grid-cols-[.9fr_1fr] lg:items-start">
      <div className="space-y-6">
       <section className="rounded-2xl border border-slate-200 p-4 sm:p-5"><h2 className="text-xl font-bold">Ürün türünü seçin</h2><p className="mt-2 mb-4 text-sm leading-6 text-slate-600">Bir veya birden fazla ürün türü seçebilirsiniz. Farklı bir ürün düşünüyorsanız Diğer / Özel ürün seçeneğini işaretleyip notlarınızda açıklayın.</p>
       {productTypes.length>0&&<ProductTypeGrid types={productTypes} selectedIds={selectedIds} onToggle={toggleType}/>}<button type="button" aria-pressed={otherSelected} onClick={()=>setOtherSelected(value=>!value)} className={`mt-2 flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold ${otherSelected?"border-[#7C3AED] bg-purple-50 text-[#7C3AED]":"border-slate-200 bg-white text-slate-800 hover:border-purple-300"}`}><span aria-hidden className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${otherSelected?"border-[#7C3AED] bg-[#7C3AED] text-white":"border-slate-300"}`}>{otherSelected?"✓":""}</span>{OTHER_CUSTOM_PRODUCT_TITLE}</button>{!productTypes.length&&<p className="mt-2 text-xs text-slate-500">Standart türler şu anda yüklenemiyor; özel ürün talebinizi yine de açıklayabilirsiniz.</p>}</section>
       <section className="rounded-2xl border border-slate-200 p-4 sm:p-5"><h2 className="text-xl font-bold">Logo veya referans dosyası <span className="text-sm font-normal text-slate-500">(opsiyonel)</span></h2><p className="mt-2 text-sm leading-6 text-slate-600">PNG, JPG veya PDF · Maksimum {MAX_LOGO_FILE_MB} MB. Bir logonuz yoksa yine de teklif isteyebilirsiniz.</p>
       <input ref={fileInput} type="file" accept=".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,application/pdf" className="sr-only" tabIndex={-1} onChange={event=>{acceptFile(event.target.files?.[0]);event.currentTarget.value=""}}/>
       <div className={`mt-4 flex flex-col items-center gap-2 rounded-xl border border-dashed p-4 text-center ${isDragging?"border-[#7C3AED] bg-purple-50":"border-slate-300 bg-slate-50"}`} onDragEnter={e=>{e.preventDefault();setIsDragging(true)}} onDragOver={e=>{e.preventDefault();setIsDragging(true)}} onDragLeave={e=>{e.preventDefault();setIsDragging(false)}} onDrop={e=>{e.preventDefault();setIsDragging(false);acceptFile(e.dataTransfer.files?.[0])}}><UploadCloud size={25} aria-hidden className="text-[#7C3AED]"/><button type="button" onClick={()=>fileInput.current?.click()} className="min-h-11 rounded-lg border border-purple-200 bg-white px-4 text-sm font-bold text-[#7C3AED]">{logoFile?"Dosyayı değiştir":"Cihazdan dosya seç"}</button><span className="text-xs text-slate-500">veya buraya sürükleyin</span></div>
       {fileError&&<p role="alert" className="mt-3 text-sm font-semibold text-red-700">{fileError}</p>}
       {logoFile&&<><div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-3"><FileImage className="shrink-0 text-[#7C3AED]"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{logoFile.name}</p><p className="text-xs text-slate-500">{formatBytes(logoFile.size)}</p></div><button type="button" aria-label="Logo dosyasını kaldır" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100" onClick={()=>{setLogoFile(null);setFileError(null)}}><X size={19}/></button></div><div className="mt-3 h-48 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"><LogoPreview3D file={logoFile}/></div><p className="mt-2 text-xs text-slate-500">Temsili logo yerleşim önizlemesidir; nihai ürün tasarımı değildir.</p></>}
       </section>
      </div>
      <QuoteForm selectedTypes={selectedTypes} otherSelected={otherSelected} logoFile={logoFile}/>
     </div>
   </div>
 </section>
}
