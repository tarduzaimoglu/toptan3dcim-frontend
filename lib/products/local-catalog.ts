// Source-backed entries are used only for the current quote-only storefront.
// Strapi always wins by slug when these records are migrated to the CMS.
import { SHOW_MEMBERSHIP_UI, SHOW_PRICES } from '@/lib/config';
import type { Product } from './types';
import { approvedPlateMoq } from './plate-moq';

type LocalProduct = Omit<Product, 'category'> & {
  category: string;
  updatedAt: string;
  slug: string;
  documentId: string;
};
const date = '2026-12-23T02:41:00.000Z';
const addedDate = '2026-12-24T17:37:34.000Z';
const newDate = '2026-12-25T08:30:00.000Z';
type CreatorPhoto = { name: string; ext: 'png' | 'jpg'; alt: string; caption: string };
function media(slug: string, alternateViews: string[] = [], photos: CreatorPhoto[] = []) {
  const galleryImages: NonNullable<Product['galleryImages']> = [slug, ...alternateViews].map(name => {
    const base = '/catalog-media/makerworld/' + name;
    return {original: base + '-original.png', display: base + '-1280.webp', thumb: base + '-500.webp'};
  });
  for (const photo of photos) {
    const base = '/catalog-media/makerworld/' + photo.name;
    galleryImages.push({original: base + '-original.' + photo.ext, display: base + '-1280.webp', thumb: base + '-500.webp', alt: photo.alt, caption: photo.caption});
  }
  return {
    imageUrl: galleryImages[0].original,
    imageUrls: galleryImages.map(view => view.original),
    imageThumbUrl: galleryImages[0].thumb,
    galleryImages,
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
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-372777')!,
    createdAtISO: date, updatedAt: '2026-12-25T09:10:00.000Z', variants: [],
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
  {
    id: 'makerworld-1037621', documentId: 'makerworld-1037621',
    slug: 'fotografli-kamera-anahtarlik', title: 'Fotoğraflı Kamera Anahtarlık',
    category: 'kisiye-ozel-anahtarliklar', categoryTitle: 'Kişiye Özel Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: addedDate, updatedAt: addedDate, variants: [],
    description: [
      'Kamera biçimli, fotoğraf yerleştirilebilen mini 3D baskı anahtarlık. Kişiye özel hatıralar ve etkinlik hediyeleri için fotoğraf yuvası sunan, toptan siparişe uygun kompakt tasarım.',
      'Tek renk üretim seçeneği için teklif isteyebilirsiniz; çift renkli model görseli örnek renk düzenidir. Fotoğrafın yerleştirilmesi, gövde birleşimi, renk ve üretilebilirlik numune ile doğrulanır; sipariş ayrıntıları buna göre netleştirilir. Görseller modelin dijital renderıdır, gerçek baskı fotoğrafı değildir.',
    ],
    bullets: ['23,5 × 23,5 mm fotoğraf yuvası', 'Kişiselleştirilebilir mini kamera tasarımı', 'Tek renk üretim seçeneği'],
    specs: ['Üretim yöntemi: 3D baskı', 'Gövde ölçüsü: yaklaşık 45,3 × 43 × 12,1 mm (dijital model)', 'Fotoğraf alanı: 23,5 × 23,5 mm'],
    sourceAttribution: {
      text: 'Tasarım: ambiorix.m (Camera + Photo). Görseller Toptan3Dcim tarafından orijinal MakerWorld dijital önizleme geometrisinden hazırlandı; geometri değiştirilmedi.',
      links: [
        {label: 'Camera + Photo – ambiorix.m', url: 'https://makerworld.com/en/models/1037621'},
        {label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/'},
      ],
    },
    ...media('camera-keychain-v3', ['camera-keychain-v3-two-tone', 'camera-keychain-v3-detail']),
  },
  {
    id: 'makerworld-1103425', documentId: 'makerworld-1103425',
    slug: 'katlanabilir-telefon-standi-anahtarlik', title: 'Katlanabilir Telefon Standı Anahtarlık',
    category: 'temali-anahtarliklar', categoryTitle: 'Temalı Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: addedDate, updatedAt: addedDate, variants: [],
    description: [
      'Katlanabilir telefon standı ve anahtarlığı bir araya getiren kompakt 3D baskı tasarımı. Kullanılmadığında kapanabilir, ihtiyaç duyduğunuzda telefonu yatay konumda desteklemek için açılabilir.',
      'Tasarım 10–14 mm kalınlığındaki cihazlar için önerilmiştir; kılıfla birlikte ölçünüzü kontrol edin. Cihaz uyumu, menteşe hareketi ve baskı dayanımı numune ile doğrulanır. Görseller dijital model renderıdır, gerçek baskı fotoğrafı değildir.',
    ],
    bullets: ['Katlanabilir menteşeli tek parça tasarım', 'Anahtarlık halkası için delik', 'Yatay telefon kullanımına yönelik stand'],
    specs: ['Üretim yöntemi: 3D baskı', 'Tasarımcıya göre cihaz kalınlığı: 10–14 mm', 'Baskı: tek renk; AMS veya destek gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: Tinker Link (Foldable Phone Stand Keychain Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına izin verir. Görseller orijinal MakerWorld dijital önizleme geometrisinden bağımsız olarak hazırlandı; geometri değiştirilmedi.',
      links: [
        {label: 'Foldable Phone Stand Keychain – Tinker Link', url: 'https://makerworld.com/en/models/1103425'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...media('foldable-phone-stand-v3', ['foldable-phone-stand-v3-detail']),
  },
  {
    id: 'makerworld-2856613', documentId: 'makerworld-2856613',
    slug: 'manti-clicker-anahtarlik', title: 'Mantı Clicker Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: addedDate, updatedAt: addedDate, variants: [],
    description: [
      'Sepetli mantı biçiminde, basıldığında mekanik tıklama sesi veren eğlenceli bir anahtarlık tasarımı. Ayrı basılan parçalar ve mekanik klavye anahtarıyla monte edilen bir aksesuar olarak tasarlanmıştır.',
      'Mekanik switch ve montaj uyumu, yapışma, anahtarlık bağlantısı ve renkler numune ile doğrulanır. Çok renkli görsel örnek renk düzenidir. Görseller dijital model renderıdır, gerçek baskı fotoğrafı değildir.',
    ],
    bullets: ['Mantı temalı mekanik tıklama aksesuarı', 'Ayrı basılan parçaların montajı', 'Anahtarlık bağlantılı minyatür sepet'],
    specs: ['Üretim yöntemi: 3D baskı ve mekanik montaj', 'Mekanizma: mekanik klavye anahtarı'],
    sourceAttribution: {
      text: 'Tasarım: Ada & K (Squishy Dumpling Fidget Clickers Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına izin verir; model dosyaları yeniden yayımlanmaz. Görseller orijinal MakerWorld dijital önizleme geometrisinden bağımsız olarak hazırlandı; geometri değiştirilmedi.',
      links: [
        {label: 'Squishy Dumpling Fidget Clickers – Ada & K', url: 'https://makerworld.com/en/models/2856613#profileId-3535589'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...media('dumpling-clicker-v3', ['dumpling-clicker-v3-detail']),
  },
  {
    id: 'makerworld-680898', documentId: 'makerworld-680898',
    slug: 'motor-ariza-lambasi-anahtarlik', title: 'Motor Arıza Lambası Anahtarlık',
    category: 'arac-anahtarlik', categoryTitle: 'Araç Anahtarlıkları',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-680898')!,
    createdAtISO: newDate, updatedAt: '2026-12-25T08:57:33.000Z', variants: [],
    description: [
      'Motor arıza uyarısı simgesini anahtarlık formuna taşıyan tek renk 3D baskı tasarımı. Oto servisleri, galeriler ve otomobil meraklılarına yönelik toptan hediyelik seçeneği.',
      'Anahtarlık olarak halkaya uygun küçük delikli model sunulur. Galeride karşılaştırma için aynı simgenin büyük, ayrı halka deliği bulunmayan modeli de yer alır. Renk ve adet teklifte netleştirilir. Ürün dekoratif aksesuardır; araç arıza tespiti veya ölçüm işlevi yoktur. Anahtarlık bağlantısının dayanımı ve üretim ayrıntıları numuneyle doğrulanır. Galeride dijital model görselleri ve tasarımcıya ait izinli fotoğraflar yer alır; fotoğraflar kendi ürettiğimiz numuneleri göstermez.',
    ],
    bullets: ['Motor uyarısı simgesi temalı tasarım', 'Anahtarlık halkası için delik', 'Tek renk 3D baskı'],
    specs: ['Üretim yöntemi: 3D baskı', 'Kullanım: dekoratif anahtarlık', 'Baskı: tek renk, AMS gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: OrangeSs (Check engine keychain). Tasarımcı fiziksel baskıların ticari satışına izin verir. Dijital renderlar orijinal MakerWorld önizleme geometrisinden bağımsız olarak hazırlandı; geometri değiştirilmedi. Ek fotoğraflar tasarımcının izinli orijinal görselleridir.',
      links: [
        {label: 'Check engine keychain – OrangeSs', url: 'https://makerworld.com/en/models/680898'},
        {label: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/'},
      ],
    },
    ...media('check-engine-keychain-v1', ['check-engine-keychain-v1-detail'], [
      {name: 'check-engine-keychain-source-comparison', ext: 'jpg', alt: 'Üç turuncu motor uyarısı simgesi; satışa sunulan küçük halka delikli model sol altta', caption: 'OrangeSs · Tasarımcı fotoğrafı. Küçük halka delikli model sol altta, diğer iki model karşılaştırma içindir.'},
    ]),
  },
  {
    id: 'makerworld-3470075', documentId: 'makerworld-3470075',
    slug: 'tek-elle-kitap-sayfasi-tutucu', title: 'Tek Elle Kitap Sayfası Tutucu',
    category: 'islevsel', categoryTitle: 'İşlevsel Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3470075')!,
    createdAtISO: newDate, updatedAt: '2026-12-25T08:57:33.000Z', variants: [],
    description: [
      'Kitabı tek elle açık tutmaya yardımcı olan başparmak delikli, hafif 3D baskı sayfa tutucu. Kitapçılar, okuma kulüpleri ve hediyelik eşya mağazaları için toptan sipariş seçeneği.',
      'Başparmağı orta açıklığa geçirip iki kanadı açık sayfalara yerleştirerek kullanılır. Tasarımcı iki farklı açıklık seçeneği sunar; uygunluk parmak ve kitap boyutuna göre değerlendirilir. Renk, açıklık seçimi ve üretim ayrıntıları teklif aşamasında netleştirilir. Galeride dijital model görselleri ve tasarımcıya ait izinli fotoğraflar yer alır; fotoğraflar kendi ürettiğimiz numuneleri göstermez.',
    ],
    bullets: ['Başparmak delikli sayfa sabitleme formu', 'Tek elle okumaya yardımcı taşınabilir tasarım', 'İki farklı açıklık seçeneği'],
    specs: ['Üretim yöntemi: 3D baskı', 'Baskı: tek renk, AMS veya destek gerektirmez', 'Tasarım: iki farklı başparmak açıklığı'],
    sourceAttribution: {
      text: 'Tasarım: Tinker Link (Book page holder Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına ücretsiz izin verir. Dijital renderlar orijinal MakerWorld önizleme geometrisinden bağımsız olarak hazırlandı; geometri değiştirilmedi. Ek fotoğraflar tasarımcının izinli orijinal görselleridir.',
      links: [
        {label: 'Book page holder – Tinker Link', url: 'https://makerworld.com/en/models/3470075'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...media('book-page-holder-v2', ['book-page-holder-v2-detail'], [
      {name: 'book-page-holder-source-use', ext: 'png', alt: 'Açık bir kitabın iki sayfasını ortasından başparmakla sabitleyen yeşil 3D baskı kitap sayfası tutucu', caption: 'Tinker Link · Tasarımcının kullanım fotoğrafı.'},
      {name: 'book-page-holder-source-batch', ext: 'jpg', alt: 'Farklı renklerde ve başparmak açıklıklarında 3D baskı kitap sayfası tutucuları', caption: 'Tinker Link · Tasarımcı fotoğrafı; örnek renkler ve farklı başparmak açıklıkları.'},
    ]),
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
