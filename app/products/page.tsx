import { notFound, permanentRedirect } from "next/navigation";
import { productPath, catalogReturn } from "@/lib/products/navigation";
import type {Metadata} from "next";
import { SHOW_PRICES } from "@/lib/config";
import { Suspense } from "react";
import CatalogHouseRail from "@/components/products/CatalogHouseRail";
import CatalogServiceBanners from "@/components/products/CatalogServiceBanners";
import ProductsClient from "./ProductsClient";
import { getCatalogProducts, getCatalogCategories, getProductByLegacyId } from "@/lib/strapi";

export const revalidate = 3600;
export const metadata:Metadata={title:"Toptan 3D Baskı Ürün Kataloğu | TOPTAN3DCİM",description:"Toptan 3D baskı ürünleri, kategoriler ve minimum sipariş adetleri.",alternates:{canonical:"https://toptan3dcim.com/"}};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  if (typeof query.open === 'string') {
    const product = await getProductByLegacyId(query.open);
    if (!product?.slug) notFound();
    const rest = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) if (typeof value === 'string' && key !== 'open') rest.set(key, value);
    permanentRedirect(`${productPath(product)}?from=${encodeURIComponent(catalogReturn(`/products?${rest}`))}`);
  }
  const [products, categories] = await Promise.all([
    getCatalogProducts(),
    getCatalogCategories(),
  ]);

  return (
    <section aria-label="Ürün kataloğu" className="store-catalog min-h-screen">
      <div className="store-catalog-shell w-full pt-2 sm:pt-4 pb-12">
        <div className="store-catalog-banners px-3 sm:px-5 lg:px-8"><CatalogServiceBanners /></div>
        <div className="store-catalog-main px-3 sm:px-5 lg:px-8 min-w-0">
        {/* Suspense, useSearchParams içeren bileşeni statik build sırasında "beklemeye" alır */}
        <Suspense fallback={<div className="py-20 text-center">Yükleniyor...</div>}>
          <ProductsClient
            products={(products||[]).map(p=>({
              id:p.id,documentId:p.documentId,slug:p.slug,title:p.title,category:p.category,categoryTitle:p.categoryTitle,createdAtISO:p.createdAtISO,
              imageUrl:p.imageUrl,imageThumbUrl:p.imageThumbUrl,minQty:p.minQty,variants:p.variants?.map((v:any)=>({ColorName:v.ColorName,ColorCode:v.ColorCode,VariantImage:{url:v.VariantImage?.url,thumbUrl:v.VariantImage?.thumbUrl}})),
              description:p.description,bullets:p.bullets,specs:p.specs,subtitle:"",wholesalePriceText:"",minQtyText:"",
              ...(SHOW_PRICES?{wholesalePrice:p.wholesalePrice}:{})
            }))}
            categories={categories || []}
          />
        </Suspense>
        </div>
        <CatalogHouseRail side="left" />
        <CatalogHouseRail side="right" />
      </div>
    </section>
  );
}
