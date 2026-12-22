"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import {
  useCart,
  CART_MIN_QTY,
  CART_MAX_QTY,
} from "@/components/cart/CartContext";
import {
  vatInclusiveAmount,
  shippingFeeFor,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
} from "@/lib/pricing";
import { buildCartRequestUrl } from "@/lib/products/cart-whatsapp";
import { SHOW_PRICES, PRICE_HIDDEN_TEXT } from "@/lib/config";

const WHATSAPP_PHONE = "905465868005";

const formatTry = (n: number) =>
  new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(n);

function escapeHtml(str: string) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildPrintableHtml(payload: {
  items: Array<{
    title: string;
    qty: number;
    unitBase: number;
    unitEffective: number;
    discountPerUnit: number;
    total: number;
  }>;
  subtotal: number;
  vatInfo: number;
  grandTotal: number;
  savings: number;
  shippingFee: number;
  shippingText: string;
  freeShippingHint?: string;
}) {
  const now = new Date();
  const dateStr = now.toLocaleString("tr-TR");

  const rows = payload.items
    .map((x) => {
      const hasDiscount = x.discountPerUnit > 0;
      return `
      <tr>
        <td>${escapeHtml(x.title)}</td>
        <td style="text-align:right;">${x.qty}</td>
        <td style="text-align:right;">
          ${
            hasDiscount
              ? `${escapeHtml(formatTry(x.unitEffective))}<br/><span style="color:#64748b;font-size:11px;text-decoration:line-through;">${escapeHtml(
                  formatTry(x.unitBase)
                )}</span>`
              : `${escapeHtml(formatTry(x.unitBase))}`
          }
        </td>
        <td style="text-align:right;">${escapeHtml(formatTry(x.total))}</td>
      </tr>`;
    })
    .join("");

  const hintLine = payload.freeShippingHint
    ? `<div class="row"><span>Ücretsiz kargo</span><span>${escapeHtml(payload.freeShippingHint)}</span></div>`
    : "";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="color-scheme" content="light" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>toptan3dcim - Sepet Özeti</title>
  <style>
    *{box-sizing:border-box}
    body{font-family:Arial,Helvetica,sans-serif;padding:24px;color:#0f172a;background:#fff}
    h1{margin:0 0 4px;font-size:22px}
    .meta{margin:0 0 18px;color:#334155;font-size:12px}
    table{width:100%;border-collapse:collapse;margin-top:12px}
    th,td{border:1px solid #e2e8f0;padding:10px;font-size:12px;vertical-align:top}
    th{background:#f8fafc;text-align:left}
    .totals{margin-top:14px;display:flex;justify-content:flex-end}
    .box{width:360px;border:1px solid #e2e8f0;border-radius:10px;padding:12px}
    .row{display:flex;justify-content:space-between;font-size:12px;padding:6px 0}
    .sep{height:1px;background:#e2e8f0;margin:6px 0}
    .big{font-size:14px;font-weight:700}
    .save{color:#047857;font-weight:700}
    .note{margin-top:12px;color:#475569;font-size:11px}
    @media print { body{padding:18px} }
  </style>
</head>
<body>
  <h1>toptan3dcim - Sepet Özeti</h1>
  <p class="meta">Tarih: ${escapeHtml(dateStr)}</p>

  <table>
    <thead>
      <tr>
        <th>Ürün</th>
        <th style="text-align:right;">Adet</th>
        <th style="text-align:right;">Birim</th>
        <th style="text-align:right;">Satır Toplam</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>

  <div class="totals">
    <div class="box">
      <div class="row"><span>Ara Toplam (indirimli, KDV dahil)</span><span><b>${escapeHtml(formatTry(payload.subtotal))}</b></span></div>
      <div class="row"><span>KDV (fiyatlara dahildir)</span><span>${escapeHtml(formatTry(payload.vatInfo))}</span></div>
      <div class="row"><span>İndirim Kazancı</span><span class="save">${escapeHtml(formatTry(payload.savings))}</span></div>
      <div class="row"><span>Kargo</span><span><b>${escapeHtml(payload.shippingText)}</b></span></div>
      ${hintLine}
      <div class="sep"></div>
      <div class="row big"><span>Genel Toplam</span><span>${escapeHtml(formatTry(payload.grandTotal))}</span></div>
    </div>
  </div>
  <div class="note">Not: Bu belge otomatik olarak oluşturulmuştur.</div>
</body>
</html>`;
}

export default function CartPage() {
  const {
    items,
    qtyCount,
    clear,
    setQty,
    inc,
    dec,
    remove,
    unitPriceOf,
    discountPerUnitOf,
    effectiveUnitPriceOf,
    lineTotalOf,
    cartTotal,
    warnings,
    hydrated,
  } = useCart();

  const [qtyDraft, setQtyDraft] = React.useState<Record<string, string>>({});
  const varietyCount = items.length;

  const mapped = items.map((it) => {
    const id = it.id;
    const title = it.product?.title ?? "Ürün";
    const qty = Number(it.qty ?? it.product.minQty ?? CART_MIN_QTY);

    const unitBase = unitPriceOf(id);
    const disc = discountPerUnitOf(id);
    const unitEffective = effectiveUnitPriceOf(id);
    const total = lineTotalOf(id);

    return { id, title, qty, variant:it.variant?.colorName, unitBase, discountPerUnit: disc, unitEffective, total, minQty: it.product.minQty };
  });

  const subtotal = cartTotal;
  const vatInfo = vatInclusiveAmount(subtotal);
  const shippingFee = shippingFeeFor(subtotal);
  const grandTotal = subtotal + shippingFee;

  const undiscountedSubtotal = mapped.reduce((sum, x) => sum + x.unitBase * x.qty, 0);
  const savings = Math.max(0, undiscountedSubtotal - subtotal);

  const isFreeShipping = shippingFee === 0;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingText = isFreeShipping ? "Ücretsiz" : formatTry(SHIPPING_FEE);

  const freeShippingHint = isFreeShipping
    ? "Koşul sağlandı"
    : `${formatTry(remainingForFree)} daha ekle`;

  const freeShipProgress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  const router = useRouter();
  const paymentsEnabled = SHOW_PRICES && process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";
  const requestUrl=buildCartRequestUrl(mapped.map(({title,qty,variant})=>({title,qty,variant})));

  const handleCardPayment = () => {
    if (items.length === 0) return;
    router.push("/checkout");
  };

  const handleWhatsAppOrder = () => {
    if (items.length === 0 || !SHOW_PRICES) return;

    // 1. WhatsApp Mesajını Hazırla
    // NOT: Fiyatlı otomatik mesaj metni SHOW_PRICES=false iken devre dışı;
    // lib/config.ts içinde SHOW_PRICES=true yapılınca eski haliyle geri döner.
    const message = SHOW_PRICES
      ? (() => {
          const lines = mapped
            .map((x, i) => {
              const hasDisc = x.discountPerUnit > 0;
              const unitText = hasDisc
                ? `${formatTry(x.unitEffective)} (indirimli) | ${formatTry(x.unitBase)} (liste)`
                : `${formatTry(x.unitBase)}`;
              return `${i + 1}) ${x.title} — ${x.qty} adet — Birim: ${unitText} — Satır: ${formatTry(x.total)}`;
            })
            .join("\n");

          return (
            `Merhaba, sepet özetimi iletiyorum.\n\n` +
            `${lines}\n\n` +
            `Ara Toplam (indirimli, KDV dahil): ${formatTry(subtotal)}\n` +
            `KDV (fiyatlara dahildir): ${formatTry(vatInfo)}\n` +
            `İndirim Kazancı: ${formatTry(savings)}\n` +
            `Kargo: ${shippingText}\n` +
            `Genel Toplam: ${formatTry(grandTotal)}\n\n` +
            `Not: PDF dosyasını bu mesaja ek olarak göndereceğim.`
          );
        })()
      : "";

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    
    // 2. WhatsApp'ı YENİ SEKMEDE aç (Tarayıcı engeline takılmamak için linki hemen tetikliyoruz)
    const waWindow = window.open(url, "_blank");
    if (!waWindow) {
        // Eğer popup engelleyici window.open'ı durdurursa manuel link yöntemi
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 3. PDF Penceresini 1 saniye sonra aç (WhatsApp penceresinin açılışını bozmaması için)
    // NOT: Fiyat detaylı yazdırılabilir föy SHOW_PRICES=false iken üretilmiyor;
    // lib/config.ts içinde SHOW_PRICES=true yapılınca eski haliyle geri döner.
    if (SHOW_PRICES) {
      setTimeout(() => {
          const html = buildPrintableHtml({
            items: mapped,
            subtotal,
            vatInfo,
            grandTotal,
            savings,
            shippingFee,
            shippingText,
            freeShippingHint: isFreeShipping ? undefined : freeShippingHint,
          });

          const printWindow = window.open("", "_blank", "width=900,height=700");
          if (printWindow) {
            printWindow.document.open();
            printWindow.document.write(html);
            printWindow.document.close();
            setTimeout(() => {
              try { printWindow.focus(); printWindow.print(); } catch {}
            }, 500);
          }
      }, 1000);
    }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 bg-white text-slate-900" aria-busy={!hydrated}>
      {warnings.length > 0 && <div role="alert" className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4">{warnings.map((w,i) => <p key={i}>{w}</p>)}</div>}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Sepet</h1>
          <div className="mt-2 text-slate-700">
            Sepette toplam <span className="font-semibold">{varietyCount}</span> çeşit üründen <span className="font-semibold">{qtyCount}</span> toplam sipariş miktarı var.
          </div>
        </div>
        {items.length > 0 && (
          <button type="button" onClick={clear} className="h-11 rounded-xl border border-slate-300 px-5 text-sm font-semibold hover:bg-slate-50">
            Sepeti Temizle
          </button>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {!hydrated ? <p>Sepet yükleniyor…</p> : items.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-700">Sepetiniz şu anda boş.</div>
          ) : (
            <>
              {items.map((it) => {
                const id = it.id;
                const title = it.product?.title ?? "Ürün";
                const img = it.product.imageUrl ?? "/products/placeholder.png";
                const minQty = it.product.minQty ?? CART_MIN_QTY;
                
                const unitBase = unitPriceOf(id);
                const disc = discountPerUnitOf(id);
                const unitEffective = effectiveUnitPriceOf(id);
                const rowTotal = lineTotalOf(id);

                const draft = qtyDraft[id];
                const inputValue = draft ?? String(it.qty);

                return (
                  <div key={id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img src={img} alt={title} className="h-14 w-14 shrink-0 rounded-xl object-contain" />
                        <div>
                          <div className="text-[16px] font-semibold break-words">{title}</div>{it.variant?.colorName&&<p className="text-xs text-slate-600">Renk: {it.variant.colorName}</p>}
                          {SHOW_PRICES && (
                            <div className="mt-1 text-[13px] text-slate-700">
                              Birim: <span className="font-semibold">{formatTry(unitEffective)}</span>
                              {disc > 0 && <span className="ml-2 text-slate-500 line-through text-xs">{formatTry(unitBase)}</span>}
                            </div>
                          )}
                          <div className="mt-1 text-[12px] text-slate-500">
                            Min: <span className="font-medium">{minQty}</span> • Max: <span className="font-medium">{CART_MAX_QTY}</span>
                          </div>
                        </div>
                      </div>
                      {SHOW_PRICES && (
                        <div className="text-right">
                          <div className="text-[13px] text-slate-600">Satır Toplam</div>
                          <div className="text-[20px] font-semibold">{formatTry(rowTotal)}</div>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label={title+" miktarı azalt"} className="h-11 w-11 rounded-xl border border-slate-300" onClick={() => { dec(id, 1); setQtyDraft((p) => {const c={...p}; delete c[id]; return c;}); }}>–</button>
                        <input
                          value={inputValue}
                          onChange={(e) => setQtyDraft(p => ({ ...p, [id]: e.target.value.replace(/[^\d]/g, "") }))}
                          onBlur={() => {
                            const n = Number(inputValue);
                            if (n < minQty) { alert(`Bu ürün için minimum adet ${minQty}'dir.`); setQty(id, minQty); }
                            else { setQty(id, n); }
                            setQtyDraft((p) => {const c={...p}; delete c[id]; return c;});
                          }}
                          aria-label={title+" sipariş miktarı"} className="h-11 w-[64px] sm:w-[100px] rounded-xl border border-slate-300 text-center font-semibold"
                        />
                        <button type="button" aria-label={title+" miktarı artır"} className="h-11 w-11 rounded-xl border border-slate-300" onClick={() => { inc(id, 1); setQtyDraft((p) => {const c={...p}; delete c[id]; return c;}); }}>+</button>
                      </div>
                      <button type="button" aria-label={title+" sepetten kaldır"} onClick={() => remove(id)} className="grid h-11 w-11 place-items-center text-slate-500 hover:text-red-600"><Trash2 className="h-5 w-5" /></button>
                    </div>
                  </div>
                );
              })}
              {SHOW_PRICES && (
                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="text-[14px] font-semibold">{isFreeShipping ? "Ücretsiz kargo aktif 🎉" : "Ücretsiz kargoya yaklaştın"}</div>
                  <div className="mt-4 h-2 w-full rounded-full bg-slate-200">
                    <div className="h-full bg-emerald-500 transition-all" style={{ width: `${Math.round(freeShipProgress * 100)}%` }} />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24 h-fit">
          <div className="text-[18px] font-semibold">Özet</div>
          <div className="mt-5 space-y-3 text-[14px]">
            {SHOW_PRICES ? (
              <>
                <div className="flex justify-between"><span>Ara toplam</span><span>{formatTry(subtotal)}</span></div>
                <div className="flex justify-between text-slate-500 text-[13px]"><span>KDV (fiyatlara dahildir)</span><span>{formatTry(vatInfo)}</span></div>
                <div className="flex justify-between text-emerald-700"><span>İndirim kazancı</span><span>{formatTry(savings)}</span></div>
                <div className="flex justify-between"><span>Kargo</span><span className={isFreeShipping ? "text-emerald-700 font-bold" : ""}>{shippingText}</span></div>
                <div className="h-px bg-slate-200 my-2" />
                <div className="flex justify-between font-bold text-lg"><span>Genel toplam</span><span>{formatTry(grandTotal)}</span></div>
              </>
            ) : (
              <>
                <div className="flex justify-between"><span>Çeşit</span><span className="font-semibold">{varietyCount}</span></div>
                <div className="flex justify-between"><span>Toplam miktar</span><span className="font-semibold">{qtyCount}</span></div>
                <div className="h-px bg-slate-200 my-2" />
                <div className="text-slate-600 text-[13px]">{PRICE_HIDDEN_TEXT}</div>
              </>
            )}
          </div>
          <div className="mt-6 space-y-3">
            {paymentsEnabled && (
              <button onClick={handleCardPayment} className="h-12 w-full rounded-xl bg-[#503A61] text-white font-semibold hover:bg-[#503A61] transition-colors duration-300">Kart ile Öde</button>
            )}
            {SHOW_PRICES?<button onClick={handleWhatsAppOrder} disabled={!items.length} className="h-12 w-full rounded-xl bg-[#503A61] text-white font-semibold hover:bg-[#3F2D4D] disabled:opacity-50">WhatsApp ile Sipariş</button>:<a href={requestUrl} aria-disabled={!requestUrl} target="_blank" rel="noopener noreferrer" className={`flex min-h-12 w-full items-center justify-center rounded-xl px-3 text-center text-sm font-semibold text-white ${requestUrl?"bg-[#503A61] hover:bg-[#3F2D4D]":"bg-slate-300 cursor-not-allowed"}`}>WhatsApp’tan sipariş talebi gönder</a>}
          </div>
          <div className="mt-4 text-[12px] text-slate-600">Not: Adet değişiklikleri kısıtlamalara göre uygulanır.</div>
        </div>
      </div>
    </main>
  );
}
