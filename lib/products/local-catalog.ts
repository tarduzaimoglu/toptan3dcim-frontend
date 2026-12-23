// Source-backed entries are used only for the current quote-only storefront.
// Strapi always wins by slug when these records are migrated to the CMS.
import { SHOW_MEMBERSHIP_UI, SHOW_PRICES } from '@/lib/config';
import type { Product } from './types';

type LocalProduct = Omit<Product, 'category'> & {
  category: string;
  updatedAt: string;
  slug: string;
  documentId: string;
};
const date = '2026-12-23T02:41:00.000Z';
function media(slug: string) {
  const base = '/catalog-media/makerworld/' + slug;
  return {
    imageUrl: base + '-original.png',
    imageUrls: [base + '-original.png'],
    imageThumbUrl: base + '-500.webp',
    galleryImages: [{original: base + '-original.png', display: base + '-1280.webp', thumb: base + '-500.webp'}],
  };
}

const entries: LocalProduct[] = [
  {
    id: 'makerworld-2810863', documentId: 'makerworld-2810863',
    slug: 'isme-ozel-anahtarlik', title: 'İsme Özel Anahtarlık',
    category: 'kisiye-ozel-anahtarliklar', categoryTitle: 'Kişiye Özel Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: date, updatedAt: date, variants: [],
    description: [
      'İstediğiniz isim veya kısa yazıya göre kişiselleştirilen 3D baskı anahtarlık, etkinlik hediyeleri ve mağazalarda toplu siparişler için farklı isimlerle hazırlanabilir.',
      'Görsel kişiselleştirmeyi anlatan örnek tasarım renderıdır; üretilecek isme özel ürünün gerçek baskı fotoğrafı değildir. Sipariş talebinize istediğiniz isimleri, adedi ve renk tercihinizi ekleyebilirsiniz. Yazı uzunluğuna göre ölçü, üretim detayları ve renk seçenekleri teklif aşamasında netleştirilir.',
    ],
    bullets: ['Kişiselleştirilebilir isim veya kısa yazı', 'Toplu etkinlik ve hediyelik siparişlerine uygun tasarım'],
    specs: ['Üretim: 3D baskı', 'Kişiselleştirme: İsim veya kısa yazı'],
    ...media('name-keychain-v1'),
  },
  {
    id: 'makerworld-372777', documentId: 'makerworld-372777',
    slug: 'hareketli-stres-yildizi', title: 'Hareketli Stres Yıldızı',
    category: 'viral-oyuncaklar', categoryTitle: 'Viral Oyuncaklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 50,
    createdAtISO: date, updatedAt: date, variants: [],
    description: [
      'İç içe geçen yıldız halkalarıyla hareketli bir masaüstü aksesuarı. Halkaların birbirinden bağımsız hareket etmesi, elinizde çevirebileceğiniz farklı bir geometrik form oluşturur.',
      'Görsel modelin 3D renderıdır. Renk tercihinizi ve istediğiniz adedi sipariş talebinizle birlikte iletebilirsiniz. Üretim detayları teklif aşamasında netleştirilir.',
    ],
    bullets: ['İç içe geçen hareketli yıldız halkaları', 'Geometrik masaüstü aksesuarı'],
    specs: ['Üretim: 3D baskı', 'Tasarım: İç içe hareketli halkalar'],
    sourceAttribution: {
      text: 'Tasarım: HexNuts (Quad Star; switchborg’un Nested Rings modelinden uyarlama). Üretim: Toptan3Dcim. MakerWorld baskı profili: Silverromaldo. Geometri değiştirilmedi; görsel için renk düzenlendi.',
      links: [
        {label: 'Quad Star – HexNuts', url: 'https://www.thingiverse.com/thing:4804260'},
        {label: 'Nested Rings – switchborg', url: 'https://www.thingiverse.com/thing:2989760'},
        {label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/'}
      ],
    },
    ...media('fidget-star-v1'),
  },
];
export function localCatalogProducts(): LocalProduct[] {
  return SHOW_PRICES || SHOW_MEMBERSHIP_UI ? [] : entries;
}
export const localCatalogCategories = () => localCatalogProducts().length ? [
  {key:'kisiye-ozel-anahtarliklar',label:'Kişiye Özel Anahtarlıklar'}
] : [];
export function mergeLocalCatalog<T extends {slug?:string}>(cms:T[],local:T[]): T[] {
  const known = new Set(cms.map(p=>p.slug).filter(Boolean));
  return [...cms, ...local.filter(p=>!known.has(p.slug))];
}
