'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/lib/products/types';
import { useCart, CART_MAX_QTY } from '@/components/cart/CartContext';
import { SHOW_PRICES } from '@/lib/config';
import { isLocalCatalogId } from '@/lib/products/local-catalog-id';
import { categoryLabel } from '@/lib/products/category-taxonomy';
import { ShoppingBag, ArrowUpRight, ZoomIn, Check } from 'lucide-react';
import { effectiveUnitPriceTRY } from '@/lib/pricing';

const money = (n: number) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' });

function ProductImage({ src, alt, sizes, priority = false, padding = "p-1" }: { src?: string; alt: string; sizes: string; priority?: boolean; padding?:string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <span className="absolute inset-0 flex items-center justify-center bg-slate-50 p-4 text-center text-sm text-slate-400">Görsel mevcut değil</span>;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={"object-contain "+padding} onError={() => setFailed(true)} />;
}

function ZoomImage({original,preview,alt}:{original?:string;preview?:string;alt:string}) {
  const [fallback,setFallback]=useState(false);
  if(!original||fallback)return <>
    <ProductImage src={preview} alt={alt} sizes="95vw" />
    {preview&&<p role="status" className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg bg-white/95 px-3 py-2 text-center text-xs text-[#625D58] shadow">Orijinal yüklenemedi; önizleme gösteriliyor.</p>}
  </>;
  return <Image src={original} alt={alt} fill sizes="95vw" className="object-contain p-1" onError={()=>setFallback(true)} />;
}

export default function ProductDetail({ product, preview=false }: { product: Product; preview?:boolean }) {
  const { addItem, hydrated, warnings, accountCart } = useCart();
  const accountQuoteOnly = accountCart && isLocalCatalogId(product.id);
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = product.variants?.[variantIndex];
  const images = [...new Set([...(product.imageUrls || []), ...(product.variants || []).map(v => v.VariantImage?.url)].filter((s): s is string => !!s))];
  const [active, setActive] = useState(variant?.VariantImage?.url || images[0]);
  const sources = new Map((product.galleryImages || []).map(i => [i.original, i]));
  for (const v of product.variants || []) if (v.VariantImage?.url && !sources.has(v.VariantImage.url)) sources.set(v.VariantImage.url, { original: v.VariantImage.url, display: v.VariantImage.displayUrl ?? "", thumb: v.VariantImage.thumbUrl ?? "" });
  const activeSource = active ? sources.get(active) : undefined;
  const activeAlt = activeSource?.alt || product.title;
  const activeCaption = activeSource?.caption;
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);
  const minQty = Math.max(1, Number(product.minQty) || 1);
  const [qtyText, setQtyText] = useState(String(minQty));
  const quantity = Math.min(CART_MAX_QTY, Math.max(minQty, Math.floor(Number(qtyText)) || minQty));
  const [added, setAdded] = useState(false);
  const descriptionLines=(product.description||[]).map(p=>p.trim()).filter(Boolean);
  const description:string[]=[],embeddedTechnical:string[]=[];
  let readingTechnical=false;
  for(const line of descriptionLines){
    if(/^teknik bilgiler[:\s]*$/i.test(line)){readingTechnical=true;continue;}
    if(readingTechnical&&/^[^:]{2,45}:\s*\S/.test(line)){embeddedTechnical.push(line);continue;}
    readingTechnical=false;description.push(line);
  }
  const first=description.find(p=>p.length>=35);
  const intro=first&&first.length<=420?first:first?.match(/^.{30,420}?[.!?](?:\s|$)/)?.[0].trim();
  const remainingDescription=description.flatMap(p=>p===intro?[]:intro&&p===first&&p.startsWith(intro)?[p.slice(intro.length).trim()].filter(Boolean):[p]);
  const detailLines=[...new Set([...(product.specs||[]),...(product.bullets||[]),...embeddedTechnical].map(p=>p.trim()).filter(Boolean))];
  const technical=detailLines.filter(line=>/^[^:]{2,45}:\s*\S/.test(line));
  const features=detailLines.filter(line=>!technical.includes(line)&&!description.includes(line));
  const hasDescription=remainingDescription.length>0||features.length>0;
  const base = product.wholesalePrice;
  const priced = typeof base === 'number' && Number.isFinite(base) && base >= 0;
  const unitPrice = priced ? effectiveUnitPriceTRY(base, quantity) : undefined;
  useEffect(() => {
    if (zoom) dialog.current?.showModal();
    else if (dialog.current?.open) { dialog.current.close(); zoomButton.current?.focus(); }
  }, [zoom]);

  function add() {
    if ((SHOW_PRICES&&!priced) || !hydrated || accountQuoteOnly) return;
    setQtyText(String(quantity));
    addItem({ id: product.id, title: product.title, price: base, image: variant?.VariantImage?.thumbUrl || product.imageThumbUrl, qty: quantity, minQty,
      variant: variant ? { colorName: variant.ColorName } : null });
    setAdded(true);
  }

  return <>
    <div className="grid items-start gap-4 lg:grid-cols-[1.05fr_.95fr] lg:gap-6">
      <section aria-label="Ürün görselleri" className="min-w-0 rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7] p-3 sm:p-5 lg:p-6">
        <button ref={zoomButton} onClick={() => setZoom(true)} aria-label="Ürün görselini büyüt" disabled={!active} className="relative block aspect-[4/3] max-h-[540px] w-full overflow-hidden rounded-xl border border-[#DFDAD1] bg-white cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#503A61]">
          <ProductImage src={active ? sources.get(active)?.display : undefined} alt={activeAlt} priority padding="p-3 sm:p-5" sizes="(max-width: 1024px) 100vw, 50vw" />
          {active && <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[#DFDAD1] bg-white/95 px-3 py-2 text-xs font-semibold text-[#625D58]"><ZoomIn size={16} aria-hidden/> Büyüt</span>}
        </button>
        {isLocalCatalogId(product.id)&&<p className="mt-2 text-xs text-[#625D58]">{activeCaption || (product.slug==='isme-ozel-anahtarlik'?'Örnek kişiselleştirme tasarımı · 3D render':'Model görseli · 3D render')}</p>}
        {images.length > 1 && <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto px-0.5 py-1">{images.map((src, i) => <button key={src} aria-label={`${i + 1}. görsel`} aria-pressed={active === src} onClick={() => { setActive(src); const i = product.variants?.findIndex(v => v.VariantImage?.url === src) ?? -1; if (i >= 0) { setVariantIndex(i); setAdded(false); } }} className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-white sm:h-20 sm:w-20 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#503A61] ${active === src ? 'border-[#503A61] ring-1 ring-[#503A61]' : 'border-slate-200'}`}>
          <ProductImage src={sources.get(src)?.thumb} alt={sources.get(src)?.alt || `${product.title}, görsel ${i + 1}`} sizes="80px" />
        </button>)}</div>}
      </section>
      <section className="min-w-0 rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7] p-5 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold leading-tight tracking-[-.04em] text-[#242322] break-words sm:text-3xl xl:text-4xl">{product.title}</h1>
        {product.categoryTitle&&<p className="mt-2 text-sm font-semibold text-[#503A61]">{categoryLabel(product.category,product.categoryTitle,product.slug)}</p>}
        {SHOW_PRICES && unitPrice !== undefined ? <div><p className="text-3xl font-bold text-[#503A61]">{money(unitPrice)} <span className="text-sm font-normal text-slate-500">/ adet</span></p><p className="mt-1 text-xs text-slate-500">KDV dahil</p></div> : null}
        {intro&&<p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#625D58] sm:text-[15px]">{intro}</p>}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-y border-[#DFDAD1] py-4"><p className="text-sm font-medium text-[#625D58]">Minimum sipariş</p><strong className="text-lg font-semibold text-[#242322]">{minQty}</strong></div>
        {!!product.variants?.length && <fieldset className="mt-5"><legend className="mb-2 text-sm font-semibold">Renk: {variant?.ColorName}</legend><div className="flex flex-wrap gap-2">{product.variants.map((v, i) => <button key={`${v.ColorName}-${i}`} type="button" aria-pressed={i === variantIndex} onClick={() => {
          setVariantIndex(i); setActive(v.VariantImage?.url || images[0]); setAdded(false);
        }} className={`flex min-h-11 items-center gap-2 rounded-lg border bg-white px-3 py-2 text-sm ${i === variantIndex ? 'border-[#503A61] ring-1 ring-[#503A61]' : 'border-slate-200'}`}><span className="h-5 w-5 rounded-full border border-slate-200" style={{ backgroundColor: v.ColorCode }} />{v.ColorName}</button>)}</div></fieldset>}
        <div className="mt-5"><label htmlFor="product-quantity" className="mb-2 block text-sm font-semibold">Sipariş miktarı</label><div className="flex items-center gap-3">
          <button aria-label="Miktarı azalt" onClick={() => { setQtyText(String(Math.max(minQty, quantity - 1))); setAdded(false); }} className="h-11 w-11 rounded-lg border border-[#DFDAD1] bg-white hover:bg-[#E9E2ED]">−</button>
          <input id="product-quantity" type="number" inputMode="numeric" min={minQty} max={CART_MAX_QTY} step={1} value={qtyText} onChange={e => { setQtyText(e.target.value); setAdded(false); }} onBlur={() => setQtyText(String(quantity))} className="h-11 w-24 rounded-lg border border-[#DFDAD1] bg-white text-center font-semibold" />
          <button aria-label="Miktarı artır" onClick={() => { setQtyText(String(Math.min(CART_MAX_QTY, quantity + 1))); setAdded(false); }} className="h-11 w-11 rounded-lg border border-[#DFDAD1] bg-white hover:bg-[#E9E2ED]">+</button>
        </div></div>
        {SHOW_PRICES && priced && <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm"><p className="font-semibold">Kademeli birim fiyatlar</p><div className="mt-2 grid grid-cols-2 gap-2">{[500, 1000, 1500, 2000].filter(q => q >= minQty).map(q => <p key={q}>{q} adet: {money(effectiveUnitPriceTRY(base, q))}</p>)}</div><p className="mt-4 font-semibold">Ürün toplamı: {money(unitPrice! * quantity)}</p></div>}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button onClick={add} disabled={(SHOW_PRICES&&!priced)||!hydrated||accountQuoteOnly} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#503A61] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3F2D4D] disabled:cursor-not-allowed disabled:opacity-50"><ShoppingBag size={18} aria-hidden/> Sepete ekle</button>
          <a href={"https://wa.me/905465868005?text="+encodeURIComponent("Merhaba, "+JSON.stringify(product.title)+" hakkında bilgi almak istiyorum. Sipariş miktarı: "+quantity+(variant?.ColorName?" · Renk: "+variant.ColorName:""))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-lg border border-[#503A61] bg-white px-3 py-3 text-center text-sm font-semibold text-[#503A61] hover:bg-[#E9E2ED]">WhatsApp ile teklif iste <ArrowUpRight size={16} aria-hidden className="shrink-0"/></a>
        </div>
        {accountQuoteOnly&&<p className="mt-2 text-sm text-[#625D58]">Bu ürün için doğrudan WhatsApp üzerinden teklif isteyebilirsiniz.</p>}
        <p role="status" className="mt-3 min-h-5 text-sm text-[#625D58]">{warnings.length?warnings.join(' '):added?<span className="inline-flex items-center gap-1.5 text-emerald-700"><Check size={16} aria-hidden/>Sepetiniz güncellendi.</span>:''}</p>{preview&&<p className="mt-1 text-xs text-[#625D58]">Önizlemede sepet yalnızca bu tarayıcıda saklanır.</p>}
      </section>
    </div>
    {(hasDescription||technical.length>0)&&<div className={"mt-6 grid items-start gap-4 lg:gap-6 "+(hasDescription&&technical.length?"lg:grid-cols-[1.1fr_.9fr]":"grid-cols-1")}>
      {hasDescription&&<section className="min-w-0 self-start rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7] p-5 sm:p-6 lg:p-8">
        {!!remainingDescription.length&&<><h2 className="mb-4 text-xl font-semibold tracking-tight">Ürün açıklaması</h2><div className="space-y-4 break-words text-sm leading-7 text-[#625D58] sm:text-[15px]">{remainingDescription.map((p,i)=><p key={i}>{p}</p>)}</div></>}
        {!!features.length&&<div className={remainingDescription.length?"mt-6 border-t border-[#DFDAD1] pt-5":""}><h2 className="mb-3 text-lg font-semibold tracking-tight">Öne çıkan özellikler</h2><ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#625D58] sm:text-[15px]">{features.map((line,i)=><li className="break-words" key={i}>{line}</li>)}</ul></div>}
      </section>}
      {!!technical.length&&<section className="min-w-0 self-start rounded-2xl border border-[#DFDAD1] bg-[#FCFAF7] p-5 sm:p-6 lg:p-8"><h2 className="mb-4 text-xl font-semibold tracking-tight">Teknik bilgiler</h2><div className="divide-y divide-[#DFDAD1] rounded-xl border border-[#DFDAD1] bg-white px-4 text-sm text-[#625D58]">{technical.map((line,i)=>{
        const split=line.match(/^([^:]{2,45}):\s*(\S[\s\S]*)$/);
        return split&&<div key={i} className="grid min-w-0 gap-1 py-3 sm:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] sm:gap-3"><span className="break-words font-semibold text-[#242322]">{split[1]}</span><span className="min-w-0 break-words leading-relaxed">{split[2]}</span></div>
      })}</div></section>}
    </div>}
    {product.sourceAttribution&&<aside className="mt-5 text-xs leading-relaxed text-[#625D58]"><p>{product.sourceAttribution.text}</p><p className="mt-1 flex flex-wrap gap-x-3 gap-y-1">{product.sourceAttribution.links.map(link=><a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#503A61]">{link.label}</a>)}</p></aside>}
    <dialog ref={dialog} onCancel={() => setZoom(false)} onClick={e => { if (e.target === e.currentTarget) setZoom(false); }} className="fixed inset-0 m-auto h-[90vh] w-[95vw] max-w-6xl rounded-2xl bg-white p-5 backdrop:bg-slate-950/80">
      <button autoFocus onClick={() => setZoom(false)} className="absolute right-4 top-3 z-10 rounded-full bg-white px-4 py-2 shadow" aria-label="Büyütülmüş görseli kapat">Kapat ×</button>
      <div className="relative h-full w-full">{zoom && <ZoomImage key={active} original={active} preview={active?sources.get(active)?.display:undefined} alt={activeAlt} />}{zoom && activeCaption && <p className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-lg bg-white/95 px-3 py-2 text-center text-xs text-[#625D58] shadow">{activeCaption}</p>}</div>
    </dialog>
  </>;
}
