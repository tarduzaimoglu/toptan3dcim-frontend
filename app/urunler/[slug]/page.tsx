import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { getProductBySlug, getCatalogProducts } from '@/lib/strapi';
import { productPath } from '@/lib/products/navigation';
import ProductDetail from '@/components/products/ProductDetail';
import BackToCatalog from '@/components/products/BackToCatalog';
import ProductPageCatalog from '@/components/products/ProductPageCatalog';
import { AUTOMOTIVE_GUIDE_SLUG,DISPLAY_GUIDE_SLUG,FIRST_GUIDE_SLUG,BOOK_GUIDE_SLUG,ORGANIZER_GUIDE_SLUG,PERSONAL_GUIDE_SLUG,guidePath } from "@/lib/guides";
import { parentCategoryKey,categoryLabel } from "@/lib/products/category-taxonomy";
import { SHOW_PRICES } from '@/lib/config';
import { reviewedProduct } from '@/lib/products/editorial-content';

export const revalidate = 10;
const ORIGIN = 'https://toptan3dcim.com';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

async function resolve(slug: string) {
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  if (product.slug !== slug) permanentRedirect(productPath(product));
  return reviewedProduct(product);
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await resolve((await params).slug);
  const minimum = Number(product.minQty);
  const detail = product.description?.[0] || product.bullets?.[0] || product.title;
  const minimumText = Number.isSafeInteger(minimum) && minimum > 0 ? ` Minimum sipariş: ${minimum}.` : '';
  const description = conciseDescription(detail, 160 - minimumText.length) + minimumText;
  const title = `${product.title} – ${product.slug === "cakmak-karisik-paket-48" ? "Teşhir Standı" : "Toptan 3D Baskı"} | Toptan3Dcim`;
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
  const automotiveGuide = product.category === 'arac-anahtarlik' || product.category === 'logo-anahtarlik' || ['hareketli-fren-diski-anahtarlik','hareketli-vites-anahtarlik','motosiklet-hareketli-lastik-anahtarlik','bmw-anahtarlik'].includes(product.slug);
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
      {product.categoryTitle&&<><span aria-hidden>/</span><Link href={categoryUrl} prefetch={false} className="shrink-0 hover:underline" aria-label={product.categoryTitle+" kategorisini incele"}>{categoryLabel(product.category,product.categoryTitle,product.slug)}</Link></>}
      <span aria-hidden>/</span><span aria-current="page" className="min-w-0 truncate" title={product.title}>{product.title}</span>
    </nav>
    <ProductDetail key={product.id} product={product} preview={preview} />
    </ProductPageCatalog></Suspense>
    {["doner-anahtarlik-teshir-standi","yedi-kancali-duvar-anahtar-askiligi"].includes(product.slug)&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">Mağaza ve tezgâh yerleşimi için <Link href={guidePath(DISPLAY_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">anahtarlık teşhir standı seçim rehberimizi inceleyin.</Link></p>}
    {["minimalist-dag-kitap-ayraci","tek-elle-kitap-sayfasi-tutucu"].includes(product.slug)&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">Kitapçı ve okuma kulüpleri için <Link href={guidePath(BOOK_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">kitap ayracı ve sayfa tutucu seçim rehberimizi inceleyin.</Link></p>}
    {["kablo-duzenleyici-klips","yedi-kancali-duvar-anahtar-askiligi"].includes(product.slug)&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">Ofis ve mağaza düzenlemesi için <Link href={guidePath(ORGANIZER_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">kablo düzenleyici ve anahtar askılığı seçim rehberimizi inceleyin.</Link></p>}
    {product.category==="kisiye-ozel-anahtarliklar"&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">İsim, fotoğraf ve plaka bilgilerini hazırlamak için <Link href={guidePath(PERSONAL_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">kişiye özel anahtarlık sipariş rehberimizi inceleyin.</Link></p>}
    {parentCategoryKey(product.category)==="keychains"&&<p className="mt-7 border-t border-[#DFDAD1] pt-4 text-sm text-[#625D58]">Toptan sipariş hazırlığı için <Link href={guidePath(automotiveGuide?AUTOMOTIVE_GUIDE_SLUG:FIRST_GUIDE_SLUG)} className="font-semibold text-[#503A61] hover:underline">{automotiveGuide?"oto servis ve galeri anahtarlıkları rehberimizi inceleyin.":"anahtarlık sipariş rehberimizi inceleyin."}</Link></p>}
  </section>;
}
