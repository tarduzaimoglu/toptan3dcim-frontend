import { notFound, permanentRedirect } from "next/navigation";
import { productPath, catalogReturn } from "@/lib/products/navigation";
import type {Metadata} from "next";
import { catalogCategoryHeading } from "@/lib/products/category-taxonomy";
import { SHOW_PRICES } from "@/lib/config";
import { Suspense } from "react";
import CatalogHouseRail from "@/components/products/CatalogHouseRail";
import CatalogServiceBanners from "@/components/products/CatalogServiceBanners";
import ProductsClient from "./ProductsClient";
import { getCatalogProducts, getCatalogCategories, getProductByLegacyId } from "@/lib/strapi";

export const revalidate = 3600;
export async function generateMetadata({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}):Promise<Metadata>{
 const q=await searchParams;
 const preview=process.env.VERCEL_ENV==="preview"||process.env.TOPTAN_PREVIEW==="1";
 const cats=typeof q.cats==="string"?q.cats:"";
 const filtered=Boolean(q.q||q.colors||(q.sort&&q.sort!=="newest")||(q.cats&&(!cats||cats.includes(","))));
 const requested=Math.max(1,Math.floor(Number(q.page)||1));
 const [categories,products]=cats||requested>1?await Promise.all([getCatalogCategories(),getCatalogProducts()]):[[],[]];
 const category=!filtered&&cats?categories.find(c=>c.key===cats&&products.some(p=>p.category===cats)):undefined;
 const invalid=Boolean(cats&&!category)||Boolean(q.open);
 const count=category?products.filter(p=>p.category===category.key).length:products.length;
 const maxPage=requested>1?Math.max(1,Math.ceil(count/20)):1;
 const page=Math.min(requested,maxPage);
 const isIndexable=!filtered&&!invalid&&requested===page;
 const params=new URLSearchParams(); if(category)params.set("cats",category.key);if(page>1)params.set("page",String(page));
 const canonical="https://toptan3dcim.com"+(category?"/products":"/")+(params.size?"?"+params.toString():"");
 const heading=category?catalogCategoryHeading(category.key,category.label)+" – 3D Baskı":"Toptan 3D Baskı Ürün Kataloğu";
 const title=heading+(page>1?" - Sayfa "+page:"")+" | Toptan3Dcim";
 const description=category?category.label+" ürünlerini renk ve minimum sipariş miktarına göre inceleyin. Toptan 3D baskı ürünleri için teklif isteyin.":"Toptan 3D baskı anahtarlık, oyuncak, dekorasyon ve aksesuarları kategori, renk ve minimum sipariş miktarına göre inceleyin.";
 return {title,description,alternates:{canonical},openGraph:{title,description,url:canonical,type:"website"},...(preview||!isIndexable?{robots:{index:false,follow:!preview}}:{})};
}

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
