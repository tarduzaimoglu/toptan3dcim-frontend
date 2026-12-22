"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { categoryLabel } from "@/lib/products/category-taxonomy";
import { imagePresentation } from "@/lib/products/image-presentation";
import CatalogLink from "./CatalogLink";
import { productPath } from "@/lib/products/navigation";
import type { Product } from "@/lib/products/types";
import { CART_MIN_QTY } from "@/components/cart/CartContext";
import { SHOW_PRICES, PRICE_HIDDEN_TEXT } from "@/lib/config";

// --- RENK EŞLEŞTİRME YARDIMCILARI ---
const STANDARD_COLORS = [
  { id: 'black', hex: '#111111' },
  { id: 'white', hex: '#FFFFFF' },
  { id: 'grey', hex: '#808080' },
  { id: 'red', hex: '#FF0000' },
  { id: 'blue', hex: '#0000FF' },
  { id: 'green', hex: '#008000' },
  { id: 'yellow', hex: '#FFFF00' },
  { id: 'orange', hex: '#FFA500' },
  { id: 'purple', hex: '#800080' },
  { id: 'pink', hex: '#FFC0CB' },
];

function getClosestStandardColorId(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return 'black';
  const r = parseInt(result[1], 16), g = parseInt(result[2], 16), b = parseInt(result[3], 16);
  
  let minDistance = Infinity;
  let closestId = 'black';

  for (const std of STANDARD_COLORS) {
    const stdRgb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(std.hex)!;
    const distance = Math.sqrt(
      Math.pow(r - parseInt(stdRgb[1], 16), 2) + 
      Math.pow(g - parseInt(stdRgb[2], 16), 2) + 
      Math.pow(b - parseInt(stdRgb[3], 16), 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      closestId = std.id;
    }
  }
  return closestId;
}

function resolveThumbSrc(product: any) {
  if(typeof product?.imageThumbUrl==="string")return product.imageThumbUrl;
  const raw =
    (typeof product?.imageThumbUrl === "string" && product.imageThumbUrl.trim() && product.imageThumbUrl) ||
    (typeof product?.imageUrl === "string" && product.imageUrl.trim() && product.imageUrl) ||
    (typeof product?.image === "string" && product.image.trim() && product.image);

  return raw || "";
}

type Props = {
  product: Product;
  onOpen?: () => void;
  isOpen?: boolean;
  qtyText?: string;
  setQtyText?: (v: string) => void;
  selectedColors?: string[]; 
};

export function ProductCard({ product, isOpen, selectedColors = [] }: Props) {
  
  const displayImageSrc = useMemo(() => {
    const prodAny = product as any;

    if (selectedColors.length > 0 && prodAny.variants && Array.isArray(prodAny.variants)) {
      const matchingVariant = prodAny.variants.find((v: any) => {
        if (!v.ColorCode || !v.VariantImage?.url) return false;
        const stdColorId = getClosestStandardColorId(v.ColorCode);
        return selectedColors.includes(stdColorId);
      });

      if (matchingVariant) {
        return typeof matchingVariant.VariantImage.thumbUrl==="string"?matchingVariant.VariantImage.thumbUrl:matchingVariant.VariantImage.url;
      }
    }
    
    return resolveThumbSrc(prodAny);
  }, [product, selectedColors]);

  const frameSource=selectedColors.length>0?product.variants?.find(v=>v.ColorCode&&v.VariantImage?.url&&selectedColors.includes(getClosestStandardColorId(v.ColorCode)))?.VariantImage?.url:undefined;
  const frame=imagePresentation(frameSource||product.imageUrl||displayImageSrc);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const unitPrice = useMemo(() => {
    const p = (product as any).wholesalePrice;
    return p != null && Number.isFinite(Number(p)) ? Number(p) : undefined;
  }, [product]);

  const priceText = useMemo(() => {
    return product.wholesalePriceText ?? (unitPrice !== undefined ? `${unitPrice} TL/adet` : PRICE_HIDDEN_TEXT);
  }, [product.wholesalePriceText, unitPrice]);

  // 🛠️ DÜZELTME: Artık eski minQtyText yerine doğrudan Strapi'den gelen sayısal minQty değerini okuyoruz
  const minQtyValue = useMemo(() => {
    const mq = (product as any).minQty;
    return mq !== undefined && mq !== null ? String(mq) : `${CART_MIN_QTY}`;
  }, [product]);

  const tag = useMemo(() => {
    const t = categoryLabel(product.category,product.categoryTitle||"",product.slug);
    return typeof t === "string" && t.trim() ? t.trim() : "";
  }, [product]);

  return (
    <CatalogLink
      href={productPath(product)}
      className={[
        "store-product-card group w-full text-left flex flex-col",
        "min-w-0",
                isOpen ? "ring-2 ring-[#503A61]/20 rounded-xl" : "",
      ].join(" ")}
    >
      <div className="store-product-stage relative aspect-square w-full overflow-hidden" style={frame?{background:frame.bg}:undefined}>
        {displayImageSrc && failedSrc !== displayImageSrc ? <Image
          src={displayImageSrc}
          onError={() => setFailedSrc(displayImageSrc)}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-contain transition-opacity duration-300"
          style={frame?{transform:`translate(${frame.x}%, ${frame.y}%) scale(${frame.scale})`,transformOrigin:"center"}:undefined}
        /> : <span className="absolute inset-0 flex items-center justify-center text-sm text-slate-400">Görsel mevcut değil</span>}

      </div>

      <div className="px-2.5 py-2.5 sm:px-3 flex flex-col flex-grow justify-between">
        <div>
          <div className="text-sm sm:text-[15px] font-semibold leading-snug text-[#242322] break-words">
            {product.title}
          </div>
          {tag && <p className="mt-1 text-[11px] font-medium leading-snug text-[#625D58]">{tag}</p>}
        </div>

        <div>
          {SHOW_PRICES ? (
            <div className="mt-2 flex items-end justify-between gap-3">
              <div className="text-[13px] font-semibold text-slate-900">{priceText}</div>
              <div className="text-xs text-[#625D58]">
                {/* 🛠️ DÜZELTME: Değişken minQtyValue olarak güncellendi */}
                Min. sipariş: <span className="font-semibold text-[#242322]">{minQtyValue}</span>
              </div>
            </div>
          ) : (
            <div className="mt-1 flex flex-col gap-1">
              <div className="text-xs text-[#625D58]">
                Min. sipariş: <span className="font-semibold text-[#242322]">{minQtyValue}</span>
              </div>
            </div>
          )}


        </div>
      </div>
    </CatalogLink>
  );
}
