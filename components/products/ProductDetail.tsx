'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/lib/products/types';
import { useCart, CART_MAX_QTY } from '@/components/cart/CartContext';
import { SHOW_PRICES } from '@/lib/config';
import { effectiveUnitPriceTRY } from '@/lib/pricing';

const money = (n: number) => n.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' });

function ProductImage({ src, alt, sizes, priority = false }: { src?: string; alt: string; sizes: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <span className="absolute inset-0 flex items-center justify-center bg-slate-50 p-4 text-center text-sm text-slate-400">Görsel mevcut değil</span>;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain p-1" onError={() => setFailed(true)} />;
}

export default function ProductDetail({ product, preview=false }: { product: Product; preview?:boolean }) {
  const { addItem, hydrated, warnings } = useCart();
  const [variantIndex, setVariantIndex] = useState(0);
  const variant = product.variants?.[variantIndex];
  const images = [...new Set([...(product.imageUrls || []), ...(product.variants || []).map(v => v.VariantImage?.url)].filter((s): s is string => !!s))];
  const [active, setActive] = useState(variant?.VariantImage?.url || images[0]);
  const sources = new Map((product.galleryImages || []).map(i => [i.original, i]));
  for (const v of product.variants || []) if (v.VariantImage?.url && !sources.has(v.VariantImage.url)) sources.set(v.VariantImage.url, { original: v.VariantImage.url, display: v.VariantImage.displayUrl || v.VariantImage.url, thumb: v.VariantImage.thumbUrl || v.VariantImage.url });
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoomButton = useRef<HTMLButtonElement>(null);
  const minQty = Math.max(1, Number(product.minQty) || 1);
  const [qtyText, setQtyText] = useState(String(minQty));
  const quantity = Math.min(CART_MAX_QTY, Math.max(minQty, Math.floor(Number(qtyText)) || minQty));
  const [added, setAdded] = useState(false);
  const intro=product.description?.find(p=>p.trim().length>=35&&p.trim().length<=420);
  const remainingDescription=(product.description||[]).filter(p=>p!==intro);
  const base = product.wholesalePrice;
  const priced = typeof base === 'number' && Number.isFinite(base) && base >= 0;
  const unitPrice = priced ? effectiveUnitPriceTRY(base, quantity) : undefined;
  useEffect(() => {
    if (zoom) dialog.current?.showModal();
    else if (dialog.current?.open) { dialog.current.close(); zoomButton.current?.focus(); }
  }, [zoom]);

  function add() {
    if ((SHOW_PRICES&&!priced) || !hydrated) return;
    setQtyText(String(quantity));
    addItem({ id: product.id, title: product.title, price: base, image: variant?.VariantImage?.url || product.imageUrl, qty: quantity, minQty,
      variant: variant ? { colorName: variant.ColorName } : null });
    setAdded(true);
  }

  return <>
    <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.12fr_1fr] lg:gap-12 xl:gap-16">
      <section aria-label="Ürün görselleri" className="min-w-0">
        <button ref={zoomButton} onClick={() => setZoom(true)} aria-label="Ürün görselini büyüt" disabled={!active} className="relative block aspect-square w-full overflow-hidden rounded-xl border border-[#DFDAD1] bg-white cursor-zoom-in">
          <ProductImage src={active ? sources.get(active)?.display || active : undefined} alt={product.title} priority sizes="(max-width: 1024px) 100vw, 50vw" />
          {active && <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs text-slate-600 shadow-sm">Büyüt ↗</span>}
        </button>
        {images.length > 1 && <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-2">{images.map((src, i) => <button key={src} aria-label={`${i + 1}. görsel`} aria-pressed={active === src} onClick={() => { setActive(src); const i = product.variants?.findIndex(v => v.VariantImage?.url === src) ?? -1; if (i >= 0) { setVariantIndex(i); setAdded(false); } }} className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border ${active === src ? 'border-[#503A61] ring-1 ring-[#503A61]' : 'border-slate-200'}`}>
          <ProductImage src={sources.get(src)?.thumb || src} alt={`${product.title}, görsel ${i + 1}`} sizes="80px" />
        </button>)}</div>}
      </section>
      <section className="min-w-0 bg-white lg:pt-2">
        {product.categoryTitle&&<p className="mb-2 text-sm font-medium text-[#503A61]">{product.categoryTitle}</p>}
        <h1 className="mb-4 text-2xl font-semibold leading-tight tracking-[-.04em] text-[#242322] sm:text-3xl xl:text-4xl">{product.title}</h1>
        {SHOW_PRICES && unitPrice !== undefined ? <div><p className="text-3xl font-bold text-[#503A61]">{money(unitPrice)} <span className="text-sm font-normal text-slate-500">/ adet</span></p><p className="mt-1 text-xs text-slate-500">KDV dahil</p></div> : null}
        {intro&&<p className="mt-2 max-w-xl text-sm leading-7 text-[#625D58]">{intro}</p>}
        <p className="mt-4 text-sm text-slate-600">Minimum sipariş: <strong>{minQty}</strong></p>
        {!!product.variants?.length && <fieldset className="mt-7"><legend className="mb-3 text-sm font-semibold">Renk: {variant?.ColorName}</legend><div className="flex flex-wrap gap-2">{product.variants.map((v, i) => <button key={`${v.ColorName}-${i}`} type="button" aria-pressed={i === variantIndex} onClick={() => {
          setVariantIndex(i); setActive(v.VariantImage?.url || images[0]); setAdded(false);
        }} className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${i === variantIndex ? 'border-[#503A61] ring-1 ring-[#503A61]' : 'border-slate-200'}`}><span className="h-5 w-5 rounded-full border border-slate-200" style={{ backgroundColor: v.ColorCode }} />{v.ColorName}</button>)}</div></fieldset>}
        <div className="mt-7"><label htmlFor="product-quantity" className="mb-2 block text-sm font-semibold">Sipariş miktarı</label><div className="flex items-center gap-3">
          <button aria-label="Miktarı azalt" onClick={() => { setQtyText(String(Math.max(minQty, quantity - 1))); setAdded(false); }} className="h-11 w-11 rounded-xl border border-slate-200">−</button>
          <input id="product-quantity" type="number" inputMode="numeric" min={minQty} max={CART_MAX_QTY} step={1} value={qtyText} onChange={e => { setQtyText(e.target.value); setAdded(false); }} onBlur={() => setQtyText(String(quantity))} className="h-11 w-24 rounded-xl border border-slate-200 text-center" />
          <button aria-label="Miktarı artır" onClick={() => { setQtyText(String(Math.min(CART_MAX_QTY, quantity + 1))); setAdded(false); }} className="h-11 w-11 rounded-xl border border-slate-200">+</button>
        </div></div>
        {SHOW_PRICES && priced && <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm"><p className="font-semibold">Kademeli birim fiyatlar</p><div className="mt-2 grid grid-cols-2 gap-2">{[500, 1000, 1500, 2000].filter(q => q >= minQty).map(q => <p key={q}>{q} adet: {money(effectiveUnitPriceTRY(base, q))}</p>)}</div><p className="mt-4 font-semibold">Ürün toplamı: {money(unitPrice! * quantity)}</p></div>}
        <a href={`https://wa.me/905465868005?text=${encodeURIComponent(`Merhaba, "${product.title}" hakkında bilgi almak istiyorum. Sipariş miktarı: ${quantity}${variant?.ColorName?" · Renk: "+variant.ColorName:""}`)}`} target="_blank" rel="noopener noreferrer" className="mt-6 flex min-h-12 items-center justify-center rounded-lg bg-[#503A61] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#3F2D4D]">WhatsApp ile teklif iste</a>
        <button onClick={add} disabled={(SHOW_PRICES&&!priced)||!hydrated} className="mt-3 min-h-12 w-full rounded-lg border border-[#DFDAD1] px-5 py-3 font-semibold text-[#242322] transition hover:bg-[#E9E2ED] disabled:cursor-not-allowed disabled:opacity-50">Sepete ekle</button>
        <p role="status" className="mt-2 text-sm text-slate-600">{warnings.length ? warnings.join(' ') : added ? 'Sepetiniz güncellendi.' : ''}</p>{preview&&<p className="mt-1 text-xs text-[#625D58]">Önizlemede sepet yalnızca bu tarayıcıda saklanır.</p>}
      </section>
    </div>
    <div className="mt-10 grid gap-8 border-t border-[#DFDAD1] pt-8 lg:grid-cols-[1.12fr_1fr]">
      {!!remainingDescription.length && <section><h2 className="mb-4 text-lg font-bold">Ürün açıklaması</h2><div className="space-y-3 text-sm leading-7 text-slate-600">{remainingDescription.map((p, i) => <p key={i}>{p}</p>)}</div></section>}
      {!!(product.specs?.length||product.bullets?.length) && <section><h2 className="mb-4 text-lg font-bold">Teknik bilgiler</h2><ul className="divide-y divide-[#DFDAD1] text-sm text-slate-600">{[...new Set([...(product.specs||[]),...(product.bullets||[])])].map((s, i) => <li className="py-2" key={i}>{s}</li>)}</ul></section>}
    </div>
    <dialog ref={dialog} onCancel={() => setZoom(false)} onClick={e => { if (e.target === e.currentTarget) setZoom(false); }} className="fixed inset-0 m-auto h-[90vh] w-[95vw] max-w-6xl rounded-2xl bg-white p-5 backdrop:bg-slate-950/80">
      <button autoFocus onClick={() => setZoom(false)} className="absolute right-4 top-3 z-10 rounded-full bg-white px-4 py-2 shadow" aria-label="Büyütülmüş görseli kapat">Kapat ×</button>
      <div className="relative h-full w-full">{zoom && <ProductImage src={active} alt={product.title} sizes="95vw" />}</div>
    </dialog>
  </>;
}
