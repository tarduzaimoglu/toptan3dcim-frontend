import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { getProductBySlug, getCatalogProducts } from '@/lib/strapi';
import { productPath } from '@/lib/products/navigation';
import ProductDetail from '@/components/products/ProductDetail';
import BackToCatalog from '@/components/products/BackToCatalog';
import ProductPageCatalog from '@/components/products/ProductPageCatalog';
import { AUTOMOTIVE_GUIDE_SLUG,FIRST_GUIDE_SLUG,guidePath } from "@/lib/guides";
import { parentCategoryKey,categoryLabel } from "@/lib/products/category-taxonomy";
import { SHOW_PRICES } from '@/lib/config';

export const revalidate = 10;
const ORIGIN = 'https://toptan3dcim.com';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

async function resolve(slug: string) {
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  if (product.slug !== slug) permanentRedirect(productPath(product));
  return product;
}

// Avoid broken words in search and social snippets while retaining the public
// product copy. Prefer complete sentences; otherwise make truncation explicit.
function conciseDescription(value: string, limit = 160): string {
  const text = value.replace(/\s+/g, ' ').trim();
  if (text.length <= limit) return text;
  const sentences = [...new Intl.Segmenter('tr', { granularity: 'sentence' }).segment(text)];
  let complete = '';
  for (const sentence of sentences) {
    const next = (complete + ' ' + sentence.segment.trim()).trim();
    if (next.length > limit) break;
    complete = next;
  }
  if (complete.length >= 75) return complete;
  const partial = text.slice(0, limit - 1);
  const boundary = partial.lastIndexOf(' ');
  return (boundary > 0 ? partial.slice(0, boundary) : partial).replace(/[,;:–—]$/, '') + '…';
}

// Search Console product opportunities: the descriptions summarize their
// existing visible details and use the live minimum quantity, not a hard-coded
// sales promise. No price, stock, brand affiliation or delivery claim is added.
const searchSnippets: Record<string, { detail: string; titleSuffix: string }> = {
  'cay-bardagi-anahtarlik': {
    detail: 'İnce belli çay bardağı, tabak ve kaşık detaylı turistik anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
  'subaru-anahtarlik': {
    detail: 'Subaru ambleminden esinlenen siyah-beyaz, petek dokulu 3D baskı anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
  'hareketli-tilki-anahtarlik': {
    detail: 'Turuncu gövdeli, beyaz ve siyah detaylı hareketli tilki figürü biçiminde 3D baskı anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
  'benzin-bidonu-anahtarlik': {
    detail: 'Klasik yakıt bidonu biçiminde, otomotiv ve kamp temalı dekoratif 3D baskı anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
  'bmw-anahtarlik': {
    detail: 'BMW ambleminden esinlenen siyah-beyaz, petek dokulu dekoratif 3D baskı anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
  'stanley-termos-anahtarlik': {
    detail: 'Pipet, kulp ve kapak detaylı termos bardak biçiminde dekoratif 3D baskı anahtarlık.',
    titleSuffix: 'Toptan 3D Baskı',
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await resolve((await params).slug);
  const snippet = searchSnippets[product.slug];
  const minimum = Number(product.minQty);
  const minimumText = Number.isSafeInteger(minimum) && minimum > 0 ? ` Minimum sipariş: ${minimum}.` : '';
  const description = snippet
    ? `${snippet.detail}${minimumText} Toptan alım için teklif isteyin.`
    : conciseDescription(product.description?.join(' ') || product.bullets?.join(' ') || product.title);
  const title = `${product.title}${snippet ? ` – ${snippet.titleSuffix}` : ''} | Toptan3Dcim`;
  const url = `${ORIGIN}${productPath(product)}`;
  const cover=product.galleryImages?.[0]?.display||product.imageThumbUrl||product.imageUrl;
  const images = cover ? [new URL(cover, ORIGIN).href] : [];
  return { title, description, alternates: { canonical: url },
    openGraph: { title: product.title, description, url, images }, twitter: { card: 'summary_large_image', title: product.title, description, images } };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const resolved = await resolve((await params).slug);
  const {wholesalePrice,...publicProduct}=resolved;
  const product=SHOW_PRICES?resolved:publicProduct;
  // Catalogue data is already cached; project only fields used by cards.
  // Recent history remains browser-local and can only select this active pool.
  const published=await getCatalogProducts().catch(()=>[]);
  const catalogue=published.map(p=>({
    id:p.id,documentId:p.documentId,slug:p.slug,title:p.title,category:p.category,categoryTitle:p.categoryTitle,
    imageUrl:p.imageUrl,imageThumbUrl:p.imageThumbUrl,minQty:p.minQty,createdAtISO:p.createdAtISO,
    ...(SHOW_PRICES?{wholesalePrice:p.wholesalePrice}:{}),subtitle:"",bullets:[],specs:[],wholesalePriceText:"",minQtyText:""
  }));
  const preview=process.env.VERCEL_ENV==="preview"||process.env.TOPTAN_PREVIEW==="1";
  const url = `${ORIGIN}${productPath(product)}`;
  const categoryUrl = `/products?cats=${encodeURIComponent(product.category)}`;
  const automotiveGuide = product.category === 'arac-anahtarlik' || product.slug === 'bmw-anahtarlik';
  const breadcrumbs = [{ name: 'Ana sayfa', item: ORIGIN }, { name: 'Ürünler', item: `${ORIGIN}/products` },
    ...(product.categoryTitle ? [{ name: product.categoryTitle, item: `${ORIGIN}${categoryUrl}` }] : []), { name: product.title, item: url }];
  const json = [{ '@context': 'https://schema.org', '@type': SHOW_PRICES ? 'Product' : 'WebPage', name: product.title, url,
    ...(product.description.length ? { description: product.description.join(' ') } : {}),
    ...(product.galleryImages?.length ? { image: product.galleryImages.map((m:{display:string})=>m.display).filter(Boolean).map((s:string)=>new URL(s, ORIGIN).href) } : {}),
    ...(SHOW_PRICES && product.categoryTitle ? { category: product.categoryTitle } : {}),
    ...(SHOW_PRICES && typeof wholesalePrice === 'number' && wholesalePrice >= 0 ? { offers: { '@type': 'Offer', url, price: wholesalePrice, priceCurrency: 'TRY' } } : {}) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, ...b })) }];
  return <section className="mx-auto min-h-screen max-w-[1440px] px-3 pb-16 pt-3 sm:px-6 lg:px-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }} />
    <Suspense><ProductPageCatalog product={product} catalogue={catalogue}>
    <nav aria-label="Kategori yolu" className="flex min-w-0 items-center gap-2 pb-2 text-xs text-[#625D58]">
      <Suspense fallback={<Link href="/products" className="shrink-0 py-3 font-semibold text-[#503A61]">← Ürün kataloğu</Link>}><BackToCatalog /></Suspense>
      {product.categoryTitle&&<><span aria-hidden>/</span><span className="shrink-0">{categoryLabel(product.category,product.categoryTitle,product.slug)}</span></>}
      <span aria-hidden>/</span><span aria-current="page" className="min-w-0 truncate" title={product.title}>{product.title}</span>
    </nav>
    <ProductDetail key={product.id} product={product} preview={preview} />
    </ProductPageCatalog></Suspense>
    {parentCategoryKey(product.category)==="keychains"&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">Toptan sipariş hazırlığı için <Link href={guidePath(automotiveGuide?AUTOMOTIVE_GUIDE_SLUG:FIRST_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">{automotiveGuide?"oto servis ve galeri anahtarlıkları rehberimizi inceleyin.":"anahtarlık sipariş rehberimizi inceleyin."}</Link></p>}
  </section>;
}
