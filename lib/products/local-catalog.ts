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
const sevenDate = '2026-12-25T09:19:00.000Z';
type CreatorPhoto = { name: string; ext: 'png' | 'jpg'; alt: string; caption: string };
function media(slug: string, alternateViews: string[] = [], photos: CreatorPhoto[] = [], studioAlts: string[] = []) {
  const galleryImages: NonNullable<Product['galleryImages']> = [slug, ...alternateViews].map((name,i) => {
    const base = '/catalog-media/makerworld/' + name;
    return {original: base + '-original.png', display: base + '-1280.webp', thumb: base + '-500.webp', ...(studioAlts[i] ? {alt: studioAlts[i]} : {})};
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
  {
    id: 'makerworld-3530021', documentId: 'makerworld-3530021',
    slug: 'viral-hamam-bocegi-figur', title: 'Viral Hamam Böceği Figürü',
    category: 'viral-oyuncaklar', categoryTitle: 'Viral Oyuncaklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3530021')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Sosyal medyadaki hamam böceği karakterinden esinlenen, atletli ve kaideli masaüstü figürü. Raf dekorasyonu, koleksiyon ve temalı hediyelik için tek renkli 3D baskı tasarım.',
      'Figürün ince antenleri, kıyafeti ve böcek gövdesi model ayrıntılarıdır. Üretim ayrıntıları ve renk teklifte netleştirilir. Destekli baskı ve hassas parçaların fiziksel numune ile kontrol edilmesi gerekir. Görseller dijital stüdyo renderıdır, üretilmiş bir numunenin fotoğrafı değildir.',
    ],
    bullets: ['Kaideli, tek parça dekoratif figür', 'Atlet ve anten detayları', 'Tek renk 3D baskı'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme geometrisi: yaklaşık 114 × 115 × 127 mm', 'Baskı: tek renk, AMS gerektirmez; destek gerekir'],
    sourceAttribution: {
      text: 'Tasarım: MHX Studio (Influencer Hamam Böceği). Tasarımcıdan fiziksel baskıların ticari satış izni teyit edilmiştir. Dijital dosya satışa sunulmaz. Orijinal önizleme geometrisiyle hazırlanan render; model değiştirilmedi.',
      links: [{label:'Influencer Hamam Böceği – MHX Studio', url:'https://makerworld.com/en/models/3530021-influencer-hamam-bocegi'}],
    },
    ...media('viral-hamam-bocegi-figur-3d-baski-v2',['viral-hamam-bocegi-figur-3d-baski-detay-v2'],[],['Tek renk kahverengi kaideli 3D baskı hamam böceği figürünün ön üç çeyrek dijital görseli','Kaideli hamam böceği figürünün yan görünümü ve baskı katman dokusu']),
  },
  {
    id: 'makerworld-194146', documentId: 'makerworld-194146',
    slug: 'doner-anahtarlik-teshir-standi', title: 'Döner Anahtarlık Teşhir Standı',
    category: 'standlar', categoryTitle: 'Standlar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-194146')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Mağaza rafı, satış tezgâhı ve fuarlarda anahtarlıkları düzenli sergilemek için sekiz kollu döner teşhir standı.',
      'Çentikli sekiz kola anahtarlık halkaları yerleştirilebilir. Dairesel taban, orta mil ve üst çark ayrı basılıp geçmeli birleştirilir; tasarımcı montajda yapıştırıcı gerekmediğini belirtir. Tek katlı temel model ve renk teklifte netleşir. Görseller dijital stüdyo renderıdır; kullanım görselindeki metal halkalar örnek teşhir elemanıdır, standın parçası değildir.',
    ],
    bullets: ['Sekiz çentikli teşhir kolu', 'Döner, tek katlı tasarım', 'Ayrı basılan üç parçalı montaj'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüleri: yaklaşık 150 mm taban çapı, 180 mm üst kol açıklığı, 151 mm monte yükseklik', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: geçmeli üç parça; gerçek uyum numuneyle doğrulanır'],
    sourceAttribution: {
      text: 'Tasarım: Wickieprints (Keychain Display Rotating and Stackable). CC BY 4.0 kaynak atfıyla kullanılan, değiştirilmeyen model geometrisinden bağımsız dijital render hazırlanmıştır.',
      links: [{label:'Keychain Display Rotating and Stackable – Wickieprints', url:'https://makerworld.com/en/models/194146-keychain-display-rotating-and-stackable'},{label:'CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}],
    },
    ...media('doner-anahtarlik-teshir-standi-v3',['doner-anahtarlik-teshir-standi-detay'],[],['Sekiz çentikli kola sahip gri döner anahtarlık teşhir standının stüdyo görselleştirmesi','Döner teşhir standının kollarında örnek metal halkaların kullanım görselleştirmesi']),
  },
  {
    id: 'makerworld-108490', documentId: 'makerworld-108490',
    slug: 'yedi-kancali-duvar-anahtar-askiligi', title: '7 Kancalı Duvar Anahtar Askılığı',
    category: 'islevsel', categoryTitle: 'İşlevsel Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-108490')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Anahtarları düzenlemek için duvara sabitlenen, yuvarlatılmış gövdeli yedi kancalı 3D baskı askılık.',
      'Yedi ayrı kanca, anahtarlıkları ve anahtar halkalarını tek sırada düzenlemeyi sağlar. Montaj yüzeyi, bağlantı elemanları ve taşıma koşulları siparişte değerlendirilir. Görseller dijital stüdyo renderıdır; örnek metal halkalar kullanım amaçlıdır.',
    ],
    bullets: ['Yedi ayrı kanca', 'Duvarda sabitleme için iki açıklık', 'Yuvarlatılmış ince ray biçimi'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüleri: yaklaşık 200 × 22 × 24,4 mm', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: bağlantı elemanları kullanım yüzeyine göre belirlenir'],
    sourceAttribution: {
      text: 'Tasarım: beppedanna (Key Holder). CC0 1.0 kapsamında kullanılabilen kaynak model değiştirilmeden bağımsız dijital render hazırlanmıştır.',
      links: [{label:'Key Holder – beppedanna', url:'https://makerworld.com/en/models/108490-key-holder'},{label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'}],
    },
    ...media('yedi-kancali-duvar-anahtar-askiligi-v2',['yedi-kancali-duvar-anahtar-askiligi-detay-v2'],[],['Yedi kanca ve iki montaj açıklığı bulunan gri duvar anahtar askılığının dijital görseli','Duvar anahtarlık askısının kancalarına örnek halkalar yerleştirilmiş kullanım görselleştirmesi']),
  },
  {
    id: 'makerworld-1138840', documentId: 'makerworld-1138840',
    slug: 'kisiye-ozel-tr-plaka-anahtarlik', title: 'Kişiye Özel TR Plaka Anahtarlık',
    category: 'kisiye-ozel-anahtarliklar', categoryTitle: 'Kişiye Özel Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-1138840')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Türk araç plakası görünümünden esinlenen; plaka numarası ve alt yazısı kişiselleştirilebilen toptan 3D baskı anahtarlık.',
      'Şehir kodu, harf ve rakam kombinasyonu ile alt yazı teklif aşamasında belirlenir. Mavi TR bandı, siyah çerçeve ve beyaz zemin örnek Türk otomobil plakası formatını yansıtır. Görseldeki yazı ve metal halka örnek kullanımdır; ürün dekoratif minyatür aksesuardır, resmî araç tescil plakası değildir. Görseller dijital stüdyo renderıdır.',
    ],
    bullets: ['TR bandı ve plaka biçimi', 'Kişiye özel plaka numarası ve alt yazı', 'Anahtarlık halkası için delik'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 70 × 22 × 2,4 mm', 'Örnek profil: üç renk, AMS; tek renk seçeneği teklifte değerlendirilir'],
    sourceAttribution: {
      text: 'Tasarım: Plus3dLab (Personalized License Plate Keychain). Tasarımcı ticari kullanıma izin verir; lisans dijital kaynak dosyanın yeniden dağıtımı veya satışına izin olarak yorumlanmaz. Görseller orijinal önizleme geometrisinden hazırlanmış örnek kişiselleştirme renderlarıdır.',
      links: [{label:'Personalized License Plate Keychain – Plus3dLab', url:'https://makerworld.com/en/models/1138840-personalized-license-plate-keychain'}],
    },
    ...media('kisiye-ozel-tr-plaka-anahtarlik',['kisiye-ozel-tr-plaka-anahtarlik-detay'],[],['TR bandı, 41 PLS 41 örnek numarası ve Plus3dLab örnek alt yazısıyla kişiye özel minyatür plaka anahtarlığın dijital görseli','Mini TR plaka anahtarlığının katman dokusu ve örnek metal halka bağlantısı']),
  },
  {
    id: 'makerworld-2401366', documentId: 'makerworld-2401366',
    slug: 'kapibara-figur', title: 'Kapibara Figürü',
    category: 'biblo-ev-dekorasyon', categoryTitle: 'Dekoratif Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-2401366')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Oturur pozdaki yaklaşık 3,5 cm boyunda kapibara figürü, masa ve raf üzerinde dekoratif kullanım için tasarlanmış tek renk 3D baskı modelidir.',
      'Yuvarlak hatlı küçük figür, hediyelik eşya ve hayvan temalı dekorasyon ürün gruplarında değerlendirilebilir. Bu versiyonun anahtarlık bağlantı deliği yoktur, figür olarak sunulur. Renk ve üretim ayrıntıları teklifte belirlenir. Görseller dijital stüdyo renderıdır, fiziksel numune fotoğrafı değildir.',
    ],
    bullets: ['Oturur pozda küçük dekoratif kapibara', 'Tek parça, tek renk model', 'Bağımsız masaüstü figürü'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 35 × 34 × 35 mm', 'Baskı: tek renk; kaynak profil AMS ve destek gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: ZIXO3D (Cute Capybara Keychain/Figure). CC0 1.0 kaynak modelin figür versiyonu değiştirilmeden, bağımsız stüdyo renderları hazırlanmıştır.',
      links: [{label:'Cute Capybara Keychain/Figure – ZIXO3D',url:'https://makerworld.com/en/models/2401366-cute-capybara-keychain-figure-public-domain'},{label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'}],
    },
    ...media('kapibara-figur-3d-baski-v2',['kapibara-figur-3d-baski-detay-v2'],[],['Oturur pozda karamel renkli 3D baskı kapibara figürünün ön üç çeyrek dijital görünümü','Kapibara figürünün yan üç çeyrek görünümü ve katman dokusu']),
  },
  {
    id: 'makerworld-3232578', documentId: 'makerworld-3232578',
    slug: 'hareketli-iskelet-anahtarlik', title: 'Hareketli İskelet Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3232578')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Kafatası, gövde ve eklemli uzuvlardan oluşan hareketli iskelet anahtarlık, anahtar ve çantalarda temalı dekoratif aksesuar olarak kullanılabilir.',
      'Birbirine bağlı eklemli parçalar tek baskıda oluşan model yapısına sahiptir. Baş kısmındaki delik anahtarlık halkasının yerleştirilmesi içindir; hareket ve bağlantı dayanımı numuneyle doğrulanır. Renk ve bağlantı elemanı teklif aşamasında netleştirilir. Görseller modelin dijital stüdyo renderıdır, fiziksel numune fotoğrafı değildir.',
    ],
    bullets: ['Eklemli kol, bacak ve gövde', 'Baş kısmında halka deliği', 'Tek renk baskıda birbirine bağlı parçalar'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 31 × 71 × 6,5 mm', 'Baskı: tek renk, AMS gerektirmez; tek tabla üzerinde eklemli model'],
    sourceAttribution: {
      text: 'Tasarım: LukesWorkshopBuilds (Flexi Skeleton Halloween Keychain), Max’in Flexy Skelly modelinden. Model CC BY-SA 4.0, kaynak Flexy Skelly CC BY 4.0. Geometri değiştirilmedi; renk, aydınlatma ve örnek halka ile hazırlanan dijital görseller CC BY-SA 4.0 koşullarındadır.',
      links: [{label:'Flexi Skeleton Halloween Keychain – LukesWorkshopBuilds',url:'https://makerworld.com/en/models/3232578-flexi-skeleton-halloween-keychain#profileId-3661578'},{label:'Flexy Skelly – Max',url:'https://makerworld.com/en/models/713895-flexy-skelly'},{label:'CC BY-SA 4.0',url:'https://creativecommons.org/licenses/by-sa/4.0/'},{label:'Kaynak CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}],
    },
    ...media('hareketli-iskelet-anahtarlik-3d-baski-v2',['hareketli-iskelet-anahtarlik-3d-baski-detay-v2'],[],['Metal halkalı kemik rengi hareketli 3D baskı iskelet anahtarlığın üst dijital görünümü','İskelet anahtarlığın eklemli kol ve bacaklarının üç çeyrek görünümü']),
  },
  {
    id: 'makerworld-3560797', documentId: 'makerworld-3560797',
    slug: 'klavye-tusu-tipi-clicker-anahtarlik', title: 'Klavye Tuşu Tipi Clicker Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3560797')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Klavye tuşu görünümünde gövde ve kapaktan oluşan, mekanik tuş hissine yönelik 3D baskı clicker anahtarlık tasarımı.',
      'Dış gövde ve kapak ayrı basılır; kullanım için ayrıca uyumlu bir mekanik switch gerekir. Köşe yakınındaki bağlantı açıklıkları, uygun metal halka bağlantısı için değerlendirilir. Switch tipi, tedariki, halka ve gerçek montaj uyumu teklifte doğrulanır; çalışma hissi veya işlevi önceden garanti edilmez. Görseller dijital stüdyo renderıdır, fiziksel üretim fotoğrafı değildir.',
    ],
    bullets: ['Klavye tuşu biçiminde kapak ve gövde', 'Mekanik switch için yuva', 'Köşe yakınında halka bağlantısı açıklıkları'],
    specs: ['Üretim: FDM 3D baskı', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: ayrıca uyumlu mekanik switch gerekir; fit numuneyle doğrulanır'],
    sourceAttribution: {
      text: 'Tasarım: Duck (The Ultimate Fidget Clicker). Tasarımcı fiziksel baskıların ticari satışına açıkça izin verir. Dijital model dosyası satışa sunulmaz. Görseller orijinal gövde ve kapak önizleme geometrilerinden hazırlanmış dijital renderlardır.',
      links: [{label:'The Ultimate Fidget Clicker – Duck',url:'https://makerworld.com/en/models/3560797-the-ultimate-fidget-clicker#profileId-4089499'}],
    },
    ...media('klavye-tusu-tipi-clicker-anahtarlik-final-3d-baski-v2',['klavye-tusu-tipi-clicker-anahtarlik-3d-baski-detay-v2'],[],['Klavye tuşu biçiminde gövde ve kapaktan oluşan clicker anahtarlık dijital görseli','Clicker anahtarlık gövdesi, kapak ve mekanik switch yuvasının detay görselleştirmesi']),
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
