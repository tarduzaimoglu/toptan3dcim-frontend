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
const feedbackDate = '2026-12-25T16:23:01.093Z';
type CreatorPhoto = { name: string; ext: 'png' | 'jpg'; alt: string; caption: string; originalName?: string };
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

// Captioned creator-authorized photos and clearly disclosed illustrative covers;
// keep original for explicit zoom and optimized previews for cards/gallery/OG.
function photoMedia(photos: CreatorPhoto[]) {
  const galleryImages: NonNullable<Product['galleryImages']> = photos.map(photo => {
    const base = '/catalog-media/makerworld/' + photo.name;
    const original = '/catalog-media/makerworld/' + (photo.originalName || photo.name) + '-original.' + photo.ext;
    return {original, display: base + '-1280.webp', thumb: base + '-500.webp', alt: photo.alt, caption: photo.caption};
  });
  return {imageUrl: galleryImages[0].original, imageUrls: galleryImages.map(view => view.original), imageThumbUrl: galleryImages[0].thumb, galleryImages};
}

const entries: LocalProduct[] = [
  {
    id: 'makerworld-2810863', documentId: 'makerworld-2810863',
    slug: 'isme-ozel-anahtarlik', title: 'İsme Özel Anahtarlık',
    category: 'kisiye-ozel-anahtarliklar', categoryTitle: 'Kişiye Özel Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: date, updatedAt: feedbackDate, variants: [],
    description: [
      'İstediğiniz isim veya kısa yazıya göre kişiselleştirilen 3D baskı anahtarlık, etkinlik hediyeleri ve mağazalarda toplu siparişler için farklı isimlerle hazırlanabilir.',
      'Farklı isimlere ait tasarım görselleştirmeleri gerçek baskı fotoğrafı değildir. Sipariş talebinize istediğiniz isimleri, adedi ve renk tercihinizi ekleyebilirsiniz. Yazı uzunluğuna göre ölçü, üretim detayları ve renk seçenekleri teklif aşamasında netleştirilir.',
    ],
    bullets: ['Kişiselleştirilebilir isim veya kısa yazı', 'Toplu etkinlik ve hediyelik siparişlerine uygun tasarım'],
    specs: ['Üretim: 3D baskı', 'Kişiselleştirme: İsim veya kısa yazı'],
    sourceAttribution: {
      text: 'Tasarım: Th3D.br (Custom Name Keychain Generator), CC0 1.0. Kapak görseli Toptan3Dcim için yapay zekâ destekli tasarım görselleştirmesidir.',
      links: [{label:'Custom Name Keychain Generator - Th3D.br',url:'https://makerworld.com/en/models/2810863-custom-name-keychain-generator'},{label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'}],
    },
    ...photoMedia([
      {name:'name-keychain-feedback',ext:'png',alt:'Dokuz farklı isimli siyah tabanlı beyaz yazılı anahtarlık tasarımı',caption:'Yapay zekâ destekli tasarım görselleştirmesi; gerçek baskı fotoğrafı değildir.'},
      {name:'name-keychain-v1',ext:'png',alt:'MERT yazılı tek anahtarlık tasarımı',caption:'Örnek kişiselleştirme tasarımı - 3D render.'},
    ]),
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
      'Tek renk üretim seçeneği için teklif isteyebilirsiniz; fotoğraflardaki çift renkli baskılar örnek renk düzenidir. Fotoğrafın yerleştirilmesi, gövde birleşimi, renk ve üretilebilirlik numune ile doğrulanır; sipariş ayrıntıları buna göre netleştirilir. Fotoğraflar tasarımcıya ait izinli gerçek baskı örnekleridir.',
    ],
    bullets: ['23,5 × 23,5 mm fotoğraf yuvası', 'Kişiselleştirilebilir mini kamera tasarımı', 'Tek renk üretim seçeneği'],
    specs: ['Üretim yöntemi: 3D baskı', 'Gövde ölçüsü: yaklaşık 45,3 × 43 × 12,1 mm (dijital model)', 'Fotoğraf alanı: 23,5 × 23,5 mm'],
    sourceAttribution: {
      text: 'Tasarım: ambiorix.m (Camera + Photo). Fotoğraflar tasarımcı ambiorix.m tarafından çekilmiş izinli orijinal görsellerdir.',
      links: [
        {label: 'Camera + Photo – ambiorix.m', url: 'https://makerworld.com/en/models/1037621'},
        {label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/'},
      ],
    },
    ...photoMedia([
      {"name": "fotografli-kamera-anahtarlik-fotograf", "ext": "jpg", "alt": "Tasarımcının gerçek siyah beyaz ve kırmızı mini fotoğraflı kamera baskıları", "caption": "ambiorix.m · Tasarımcı fotoğrafı; renkli örnekler, üretim rengi teklifte belirlenir."},
      {"name": "fotografli-kamera-anahtarlik-fotograf-detay", "ext": "jpg", "alt": "Mini kamera anahtarlıkları ve ayrı fotoğraf yerleştirme parçasının gerçek fotoğrafı", "caption": "ambiorix.m · Tasarımcı fotoğrafı; kamera gövdesi ve fotoğraf yuvası örnekleri."},
    ]),
  },
  {
    id: 'makerworld-1103425', documentId: 'makerworld-1103425',
    slug: 'katlanabilir-telefon-standi-anahtarlik', title: 'Katlanabilir Telefon Standı Anahtarlık',
    category: 'temali-anahtarliklar', categoryTitle: 'Temalı Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: addedDate, updatedAt: addedDate, variants: [],
    description: [
      'Katlanabilir telefon standı ve anahtarlığı bir araya getiren kompakt 3D baskı tasarımı. Kullanılmadığında kapanabilir, ihtiyaç duyduğunuzda telefonu yatay konumda desteklemek için açılabilir.',
      'Tasarım 10–14 mm kalınlığındaki cihazlar için önerilmiştir; kılıfla birlikte ölçünüzü kontrol edin. Cihaz uyumu, menteşe hareketi ve baskı dayanımı numune ile doğrulanır. Fotoğraflar tasarımcıya ait izinli gerçek baskı örnekleridir.',
    ],
    bullets: ['Katlanabilir menteşeli tek parça tasarım', 'Anahtarlık halkası için delik', 'Yatay telefon kullanımına yönelik stand'],
    specs: ['Üretim yöntemi: 3D baskı', 'Tasarımcıya göre cihaz kalınlığı: 10–14 mm', 'Baskı: tek renk; AMS veya destek gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: Tinker Link (Foldable Phone Stand Keychain Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına izin verir. Fotoğraflar tasarımcının izinli orijinal ürün fotoğraflarıdır.',
      links: [
        {label: 'Foldable Phone Stand Keychain – Tinker Link', url: 'https://makerworld.com/en/models/1103425'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...photoMedia([
      {"name": "katlanabilir-telefon-standi-anahtarlik-fotograf", "ext": "jpg", "alt": "Tasarımcının gerçek turuncu ve sarı katlanabilir telefon standı baskıları", "caption": "Tinker Link · Tasarımcı fotoğrafı; örnek renkler."},
      {"name": "katlanabilir-telefon-standi-anahtarlik-fotograf-kullanim", "ext": "jpg", "alt": "Turuncu stand üzerinde yatay yerleştirilmiş telefonun kullanım fotoğrafı", "caption": "Tinker Link · Tasarımcı kullanım fotoğrafı; telefon örnek olarak gösterilmektedir."},
      {"name": "katlanabilir-telefon-standi-anahtarlik-fotograf-katli", "ext": "jpg", "alt": "Açık turuncu ve düz katlanmış sarı telefon standı örnekleri", "caption": "Tinker Link · Tasarımcı fotoğrafı; katlanmış ve açılmış model."},
    ]),
  },
  {
    id: 'makerworld-2856613', documentId: 'makerworld-2856613',
    slug: 'manti-clicker-anahtarlik', title: 'Mantı Clicker Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: 12,
    createdAtISO: addedDate, updatedAt: feedbackDate, variants: [],
    description: [
      'Sepetli mantı biçiminde, basıldığında mekanik tıklama sesi veren eğlenceli bir anahtarlık tasarımı. Ayrı basılan parçalar ve mekanik klavye anahtarıyla monte edilen bir aksesuar olarak tasarlanmıştır.',
      'Mekanik switch ve montaj uyumu, yapışma, anahtarlık bağlantısı ve renkler numune ile doğrulanır. Kapak görseli kaynak tasarım esaslı kullanım görselleştirmesidir; galeride tasarımcıya ait izinli gerçek baskı fotoğrafı bulunur.',
    ],
    bullets: ['Mantı temalı mekanik tıklama aksesuarı', 'Ayrı basılan parçaların montajı', 'Anahtarlık bağlantılı minyatür sepet'],
    specs: ['Üretim yöntemi: 3D baskı ve mekanik montaj', 'Mekanizma: mekanik klavye anahtarı'],
    sourceAttribution: {
      text: 'Tasarım: Ada & K (Squishy Dumpling Fidget Clickers Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına izin verir; model dosyaları yeniden yayımlanmaz. Galeride Ada & K’nın izinli orijinal ürün fotoğrafı korunmuştur. Kapak yapay zekâ destekli kullanım görselleştirmesidir.',
      links: [
        {label: 'Squishy Dumpling Fidget Clickers – Ada & K', url: 'https://makerworld.com/en/models/2856613#profileId-3535589'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...photoMedia([
      {name:'manti-clicker-feedback-v2',ext:'png',alt:'Boncuklu anahtarlık bağlantısıyla açık ve kapalı sepet, siyah göz ve ağızlı pembe mantı clicker örneği',caption:'Kaynak modele ve tasarımcı fotoğrafına dayalı yapay zekâ destekli kullanım görselleştirmesi; renk ve bağlantı örnektir. Gerçek baskı fotoğrafı değildir.'},
      {"name": "manti-clicker-anahtarlik-fotograf", "ext": "jpg", "alt": "Elde tutulan kapalı mantı clicker sepetinin boncuklu anahtarlık bağlantılı gerçek baskısı", "caption": "Ada & K · Tasarımcının anahtarlıklı sepet profiline ait kapalı model fotoğrafı; bağlantı örnektir."},
    ]),
  },
  {
    id: 'makerworld-680898', documentId: 'makerworld-680898',
    slug: 'motor-ariza-lambasi-anahtarlik', title: 'Motor Arıza Lambası Anahtarlık',
    category: 'arac-anahtarlik', categoryTitle: 'Araç Anahtarlıkları',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-680898')!,
    createdAtISO: newDate, updatedAt: '2026-12-25T08:57:33.000Z', variants: [],
    description: [
      'Motor arıza uyarısı simgesini anahtarlık formuna taşıyan tek renk 3D baskı tasarımı. Oto servisleri, galeriler ve otomobil meraklılarına yönelik toptan hediyelik seçeneği.',
      'Anahtarlık olarak halkaya uygun küçük delikli model sunulur. Büyütmede aynı simgenin diğer boyutlarını da gösteren orijinal karşılaştırma fotoğrafı açılır. Renk ve adet teklifte netleştirilir. Ürün dekoratif aksesuardır; araç arıza tespiti veya ölçüm işlevi yoktur. Anahtarlık bağlantısının dayanımı ve üretim ayrıntıları numuneyle doğrulanır. Fotoğraflar tasarımcıya ait izinli baskı örnekleridir; Toptan3Dcim üretim numunesi değildir.',
    ],
    bullets: ['Motor uyarısı simgesi temalı tasarım', 'Anahtarlık halkası için delik', 'Tek renk 3D baskı'],
    specs: ['Üretim yöntemi: 3D baskı', 'Kullanım: dekoratif anahtarlık', 'Baskı: tek renk, AMS gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: OrangeSs (Check engine keychain). Tasarımcı fiziksel baskıların ticari satışına izin verir. Fotoğraflar tasarımcının izinli orijinal ürün fotoğraflarıdır.',
      links: [
        {label: 'Check engine keychain – OrangeSs', url: 'https://makerworld.com/en/models/680898'},
        {label: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/'},
      ],
    },
    ...photoMedia([
      {"name": "motor-ariza-lambasi-anahtarlik-fotograf", "ext": "jpg", "alt": "Turuncu motor uyarısı biçimli küçük, ayrı halka delikli gerçek 3D baskı anahtarlık", "caption": "OrangeSs · Tasarımcı fotoğrafından küçük halka delikli modelin yakın görünümü. Büyütmede tam karşılaştırma fotoğrafı açılır.", "originalName": "check-engine-keychain-source-comparison"},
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
      'Başparmağı orta açıklığa geçirip iki kanadı açık sayfalara yerleştirerek kullanılır. Tasarımcı iki farklı açıklık seçeneği sunar; uygunluk parmak ve kitap boyutuna göre değerlendirilir. Renk, açıklık seçimi ve üretim ayrıntıları teklif aşamasında netleştirilir. Fotoğraflar tasarımcıya ait izinli baskı örnekleridir; Toptan3Dcim üretim numunesi değildir.',
    ],
    bullets: ['Başparmak delikli sayfa sabitleme formu', 'Tek elle okumaya yardımcı taşınabilir tasarım', 'İki farklı açıklık seçeneği'],
    specs: ['Üretim yöntemi: 3D baskı', 'Baskı: tek renk, AMS veya destek gerektirmez', 'Tasarım: iki farklı başparmak açıklığı'],
    sourceAttribution: {
      text: 'Tasarım: Tinker Link (Book page holder Free to sell). Tasarımcı değiştirilmemiş fiziksel baskıların ticari satışına ücretsiz izin verir. Fotoğraflar tasarımcının izinli orijinal ürün fotoğraflarıdır.',
      links: [
        {label: 'Book page holder – Tinker Link', url: 'https://makerworld.com/en/models/3470075'},
        {label: 'CC BY-ND 4.0', url: 'https://creativecommons.org/licenses/by-nd/4.0/'},
      ],
    },
    ...photoMedia([
      {"name": "book-page-holder-source-use", "ext": "png", "alt": "Açık bir kitabın iki sayfasını başparmakla sabitleyen yeşil 3D baskı kitap tutucunun gerçek kullanım fotoğrafı", "caption": "Tinker Link · Tasarımcının kullanım fotoğrafı."},
      {"name": "book-page-holder-source-batch", "ext": "jpg", "alt": "Farklı renk ve başparmak açıklığında gerçek kitap sayfası tutucu baskıları", "caption": "Tinker Link · Tasarımcı fotoğrafı; renk ve başparmak açıklığı örnekleri."},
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
      'Figürün ince antenleri, kıyafeti ve böcek gövdesi model ayrıntılarıdır. Üretim ayrıntıları ve renk teklifte netleştirilir. Destekli baskı ve hassas parçaların fiziksel numune ile kontrol edilmesi gerekir. Tasarımcı fotoğraflarında renklendirilmiş gerçek baskı örnekleri görülür; tek renk üretim ve yüzey uygulaması için teklif isteyin.',
    ],
    bullets: ['Kaideli, tek parça dekoratif figür', 'Atlet ve anten detayları', 'Tek renk 3D baskı'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme geometrisi: yaklaşık 114 × 115 × 127 mm', 'Baskı: tek renk, AMS gerektirmez; destek gerekir'],
    sourceAttribution: {
      text: 'Tasarım: MHX Studio (Influencer Hamam Böceği). Tasarımcıdan fiziksel baskıların ticari satış izni teyit edilmiştir. Dijital dosya satışa sunulmaz. Fotoğraflar MHX Studio tarafından çekilmiş izinli örnek baskılardır.',
      links: [{label:'Influencer Hamam Böceği – MHX Studio', url:'https://makerworld.com/en/models/3530021-influencer-hamam-bocegi'}],
    },
    ...photoMedia([
      {"name": "viral-hamam-bocegi-figur-creator-front", "ext": "jpg", "alt": "Tasarımcının farklı renklerle tamamlanmış hamam böceği figürünün önden gerçek fotoğrafı", "caption": "MHX Studio · Tasarımcı fotoğrafı; boyalı/renklendirilmiş örnek. Tek renk baskı ve yüzey uygulaması teklifte netleşir."},
      {"name": "viral-hamam-bocegi-figur-creator-side", "ext": "jpg", "alt": "Renkli hamam böceği figürünün yandan gerçek fotoğrafı", "caption": "MHX Studio · Tasarımcı fotoğrafı; renklendirilmiş örnek."},
    ]),
  },
  {
    id: 'makerworld-194146', documentId: 'makerworld-194146',
    slug: 'doner-anahtarlik-teshir-standi', title: 'Döner Anahtarlık Teşhir Standı',
    category: 'standlar', categoryTitle: 'Standlar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-194146')!,
    createdAtISO: sevenDate, updatedAt: feedbackDate, variants: [],
    description: [
      'Mağaza rafı, satış tezgâhı ve fuarlarda anahtarlıkları düzenli sergilemek için sekiz kollu döner teşhir standı.',
      'Çentikli sekiz kola anahtarlık halkaları yerleştirilebilir. Dairesel taban, orta mil ve üst çark ayrı basılıp geçmeli birleştirilir; tasarımcı montajda yapıştırıcı gerekmediğini belirtir. Tek katlı temel model ve renk teklifte netleşir. Kapak kullanım görselleştirmesidir; galeride tasarımcıya ait gerçek fotoğraflar da bulunur. Görsellerdeki anahtarlıklar ve metal halkalar örnek teşhir elemanıdır, standın parçası değildir.',
    ],
    bullets: ['Sekiz çentikli teşhir kolu', 'Döner, tek katlı tasarım', 'Ayrı basılan üç parçalı montaj'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüleri: yaklaşık 150 mm taban çapı, 180 mm üst kol açıklığı, 151 mm monte yükseklik', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: geçmeli üç parça; gerçek uyum numuneyle doğrulanır'],
    sourceAttribution: {
      text: 'Tasarım: Wickieprints (Keychain Display Rotating and Stackable). Model CC BY 4.0 kapsamındadır. Galeride tasarımcı Wickieprints’e ait izinli orijinal fotoğraflar korunmuştur. Kapak yapay zekâ destekli kullanım görselleştirmesidir.',
      links: [{label:'Keychain Display Rotating and Stackable – Wickieprints', url:'https://makerworld.com/en/models/194146-keychain-display-rotating-and-stackable'},{label:'CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}],
    },
    ...photoMedia([
      {name:'stand-feedback',ext:'png',alt:'Döner anahtarlık standının kancalarında çeşitli anahtarlıklarla dolu örnek kullanımı',caption:'Tasarımcı fotoğrafından hazırlanmış yapay zekâ destekli kullanım görselleştirmesi; stand dışındaki anahtarlıklar dahil değildir.'},
      {"name": "doner-anahtarlik-teshir-standi-fotograf", "ext": "png", "alt": "Tek katlı sekiz kollu gri döner anahtarlık standı üzerinde örnek anahtarlıklar", "caption": "Wickieprints · Tasarımcı fotoğrafı; teşhirdeki anahtarlıklar ve halkalar dahil değildir."},
      {"name": "doner-anahtarlik-teshir-standi-fotograf-detay", "ext": "png", "alt": "Tek katlı siyah döner anahtarlık standının masaüstü kullanım örneği", "caption": "Wickieprints · Tasarımcının stand kullanım fotoğrafı; aksesuarlar örnektir."},
    ]),
  },
  {
    id: 'makerworld-108490', documentId: 'makerworld-108490',
    slug: 'yedi-kancali-duvar-anahtar-askiligi', title: '7 Kancalı Duvar Anahtar Askılığı',
    category: 'islevsel', categoryTitle: 'İşlevsel Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-108490')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Anahtarları düzenlemek için duvara sabitlenen, yuvarlatılmış gövdeli yedi kancalı 3D baskı askılık.',
      'Yedi ayrı kanca, anahtarlıkları ve anahtar halkalarını tek sırada düzenlemeyi sağlar. Montaj yüzeyi, bağlantı elemanları ve taşıma koşulları siparişte değerlendirilir. Tasarımcıya ait gerçek fotoğraflardaki anahtar ve metal halkalar kullanım örneğidir.',
    ],
    bullets: ['Yedi ayrı kanca', 'Duvarda sabitleme için iki açıklık', 'Yuvarlatılmış ince ray biçimi'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüleri: yaklaşık 200 × 22 × 24,4 mm', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: bağlantı elemanları kullanım yüzeyine göre belirlenir'],
    sourceAttribution: {
      text: 'Tasarım: beppedanna (Key Holder). Model CC0 1.0 kapsamındadır. Fotoğraflar tasarımcı beppedanna’ya ait izinli gerçek baskı örnekleridir.',
      links: [{label:'Key Holder – beppedanna', url:'https://makerworld.com/en/models/108490-key-holder'},{label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'}],
    },
    ...photoMedia([
      {"name": "yedi-kancali-duvar-anahtar-askiligi-fotograf", "ext": "png", "alt": "Duvara monte edilmiş beyaz yedi kancalı anahtar askılığı ve örnek anahtarlar", "caption": "beppedanna · Tasarımcı fotoğrafı; anahtarlar örnek kullanımdır."},
      {"name": "yedi-kancali-duvar-anahtar-askiligi-fotograf-detay", "ext": "png", "alt": "3D yazıcı tablasında yeni basılmış beyaz yedi kancalı anahtar askılığı", "caption": "beppedanna · Tasarımcı baskı fotoğrafı."},
    ]),
  },
  {
    id: 'makerworld-1138840', documentId: 'makerworld-1138840',
    slug: 'kisiye-ozel-tr-plaka-anahtarlik', title: 'Kişiye Özel TR Plaka Anahtarlık',
    category: 'kisiye-ozel-anahtarliklar', categoryTitle: 'Kişiye Özel Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-1138840')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Türk araç plakası görünümünden esinlenen; plaka numarası ve alt yazısı kişiselleştirilebilen toptan 3D baskı anahtarlık.',
      'Şehir kodu, harf ve rakam kombinasyonu ile alt yazı teklif aşamasında belirlenir. Mavi TR bandı, siyah çerçeve ve beyaz zemin örnek Türk otomobil plakası formatını yansıtır. Görseldeki yazı ve metal halka örnek kullanımdır; ürün dekoratif minyatür aksesuardır, resmî araç tescil plakası değildir. Fotoğraflar tasarımcıya ait gerçek baskı örnekleridir.',
    ],
    bullets: ['TR bandı ve plaka biçimi', 'Kişiye özel plaka numarası ve alt yazı', 'Anahtarlık halkası için delik'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 70 × 22 × 2,4 mm', 'Örnek profil: üç renk, AMS; tek renk seçeneği teklifte değerlendirilir'],
    sourceAttribution: {
      text: 'Tasarım: Plus3dLab (Personalized License Plate Keychain). Tasarımcı ticari kullanıma izin verir; lisans dijital kaynak dosyanın yeniden dağıtımı veya satışına izin olarak yorumlanmaz. Fotoğraflar tasarımcı Plus3dLab’a ait izinli kişiselleştirme örnekleridir.',
      links: [{label:'Personalized License Plate Keychain – Plus3dLab', url:'https://makerworld.com/en/models/1138840-personalized-license-plate-keychain'}],
    },
    ...photoMedia([
      {"name": "kisiye-ozel-tr-plaka-anahtarlik-fotograf", "ext": "png", "alt": "Mavi TR şeritli 41 PLS 41 örnek yazılı dikdörtgen plaka anahtarlığın gerçek baskı fotoğrafı", "caption": "Plus3dLab · Tasarımcı fotoğrafı; 41 PLS 41 ve alt yazı örnek kişiselleştirmedir."},
      {"name": "kisiye-ozel-tr-plaka-anahtarlik-fotograf-detay", "ext": "png", "alt": "Elde tutulan TR şeritli kişiselleştirilebilir 41 PLS 41 plaka anahtarlık", "caption": "Plus3dLab · Tasarımcı fotoğrafı; örnek plaka/halka."},
    ]),
  },
  {
    id: 'makerworld-2401366', documentId: 'makerworld-2401366',
    slug: 'kapibara-figur', title: 'Kapibara Figürü',
    category: 'biblo-ev-dekorasyon', categoryTitle: 'Dekoratif Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-2401366')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Oturur pozdaki yaklaşık 3,5 cm boyunda kapibara figürü, masa ve raf üzerinde dekoratif kullanım için tasarlanmış tek renk 3D baskı modelidir.',
      'Yuvarlak hatlı küçük figür, hediyelik eşya ve hayvan temalı dekorasyon ürün gruplarında değerlendirilebilir. Bu versiyonun anahtarlık bağlantı deliği yoktur, figür olarak sunulur. Renk ve üretim ayrıntıları teklifte belirlenir. Fotoğraf tasarımcıya ait renklendirilmiş, halka takılmış örnekleri gösterir; teklif edilen ürün halka içermeyen figürdür.',
    ],
    bullets: ['Oturur pozda küçük dekoratif kapibara', 'Tek parça, tek renk model', 'Bağımsız masaüstü figürü'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 35 × 34 × 35 mm', 'Baskı: tek renk; kaynak profil AMS ve destek gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım: ZIXO3D (Cute Capybara Keychain/Figure). Model CC0 1.0 kapsamındadır. Fotoğraf tasarımcı ZIXO3D’ye ait izinli baskı örnekleridir; bu figür teklifinde halka yoktur.',
      links: [{label:'Cute Capybara Keychain/Figure – ZIXO3D',url:'https://makerworld.com/en/models/2401366-cute-capybara-keychain-figure-public-domain'},{label:'CC0 1.0',url:'https://creativecommons.org/publicdomain/zero/1.0/'}],
    },
    ...photoMedia([
      {"name": "kapibara-figur-creator-group", "ext": "jpg", "alt": "Aynı kapibara tasarımının tasarımcı tarafından renklendirilmiş halka takılı gerçek baskı örnekleri", "caption": "ZIXO3D · Tasarımcı fotoğrafı; gösterilen halka ve çok renkli örnekler karşılaştırma içindir. Bu ürün halka içermeyen figür olarak sunulur."},
    ]),
  },
  {
    id: 'makerworld-3232578', documentId: 'makerworld-3232578',
    slug: 'hareketli-iskelet-anahtarlik', title: 'Hareketli İskelet Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3232578')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Kafatası, gövde ve eklemli uzuvlardan oluşan hareketli iskelet anahtarlık, anahtar ve çantalarda temalı dekoratif aksesuar olarak kullanılabilir.',
      'Birbirine bağlı eklemli parçalar tek baskıda oluşan model yapısına sahiptir. Baş kısmındaki delik anahtarlık halkasının yerleştirilmesi içindir; hareket ve bağlantı dayanımı numuneyle doğrulanır. Renk ve bağlantı elemanı teklif aşamasında netleştirilir. Fotoğraflar tasarımcıya ait izinli gerçek baskı örnekleridir.',
    ],
    bullets: ['Eklemli kol, bacak ve gövde', 'Baş kısmında halka deliği', 'Tek renk baskıda birbirine bağlı parçalar'],
    specs: ['Üretim: FDM 3D baskı', 'Önizleme ölçüsü: yaklaşık 31 × 71 × 6,5 mm', 'Baskı: tek renk, AMS gerektirmez; tek tabla üzerinde eklemli model'],
    sourceAttribution: {
      text: 'Tasarım: LukesWorkshopBuilds (Flexi Skeleton Halloween Keychain), Max’in Flexy Skelly modelinden. Model CC BY-SA 4.0, kaynak Flexy Skelly CC BY 4.0. Fotoğraflar tasarımcı LukesWorkshopBuilds’e ait izinli orijinal ürün fotoğraflarıdır.',
      links: [{label:'Flexi Skeleton Halloween Keychain – LukesWorkshopBuilds',url:'https://makerworld.com/en/models/3232578-flexi-skeleton-halloween-keychain#profileId-3661578'},{label:'Flexy Skelly – Max',url:'https://makerworld.com/en/models/713895-flexy-skelly'},{label:'CC BY-SA 4.0',url:'https://creativecommons.org/licenses/by-sa/4.0/'},{label:'Kaynak CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}],
    },
    ...photoMedia([
      {"name": "hareketli-iskelet-anahtarlik-creator-cover", "ext": "jpg", "alt": "Metal halka ve zincirli beyaz hareketli iskelet anahtarlığın tasarımcı fotoğrafı", "caption": "LukesWorkshopBuilds · Tasarımcı fotoğrafı; halka ve zincir örnek bağlantıdır."},
      {"name": "hareketli-iskelet-anahtarlik-creator-hand", "ext": "jpg", "alt": "Elde tutulan beyaz hareketli iskelet anahtarlığın gerçek boyut örneği", "caption": "LukesWorkshopBuilds · Tasarımcının elde kullanım fotoğrafı."},
    ]),
  },
  {
    id: 'makerworld-3560797', documentId: 'makerworld-3560797',
    slug: 'klavye-tusu-tipi-clicker-anahtarlik', title: 'Klavye Tuşu Tipi Clicker Anahtarlık',
    category: 'hareketli-anahtarliklar-fidgets', categoryTitle: 'Hareketli Anahtarlıklar',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3560797')!,
    createdAtISO: sevenDate, updatedAt: sevenDate, variants: [],
    description: [
      'Klavye tuşu görünümünde gövde ve kapaktan oluşan, mekanik tuş hissine yönelik 3D baskı clicker anahtarlık tasarımı.',
      'Dış gövde ve kapak ayrı basılır; kullanım için ayrıca uyumlu bir mekanik switch gerekir. Köşe yakınındaki bağlantı açıklıkları, uygun metal halka bağlantısı için değerlendirilir. Switch tipi, tedariki, halka ve gerçek montaj uyumu teklifte doğrulanır; çalışma hissi veya işlevi önceden garanti edilmez. Fotoğraflar tasarımcıya ait izinli gerçek baskı ve parça örnekleridir.',
    ],
    bullets: ['Klavye tuşu biçiminde kapak ve gövde', 'Mekanik switch için yuva', 'Köşe yakınında halka bağlantısı açıklıkları'],
    specs: ['Üretim: FDM 3D baskı', 'Baskı: tek renk, AMS gerektirmez', 'Montaj: ayrıca uyumlu mekanik switch gerekir; fit numuneyle doğrulanır'],
    sourceAttribution: {
      text: 'Tasarım: Duck (The Ultimate Fidget Clicker). Tasarımcı fiziksel baskıların ticari satışına açıkça izin verir. Dijital model dosyası satışa sunulmaz. Fotoğraflar tasarımcı Duck’a ait izinli gerçek baskı ve montaj örnekleridir.',
      links: [{label:'The Ultimate Fidget Clicker – Duck',url:'https://makerworld.com/en/models/3560797-the-ultimate-fidget-clicker#profileId-4089499'}],
    },
    ...photoMedia([
      {"name": "klavye-tusu-tipi-clicker-creator-cover", "ext": "jpg", "alt": "Tasarımcının mavi sarı ve yeşil gerçek clicker gövde ve kapak örnekleri", "caption": "Duck · Tasarımcı fotoğrafı; renk örnekleri. Switch, halka ve işlevsel montaj uyumu teklifte doğrulanır."},
      {"name": "klavye-tusu-tipi-clicker-creator-parts", "ext": "jpg", "alt": "Tasarımcının ayrı basılmış clicker gövde kapak ve mekanik switch örneği", "caption": "Duck · Tasarımcı fotoğrafı; mekanik switch örnektir, gerçek uyum ve tedarik teklifte doğrulanır."},
    ]),
  },

  {
    id: 'makerworld-2325102', documentId: 'makerworld-2325102',
    slug: 'kablo-duzenleyici-klips', title: 'Kablo Düzenleyici Klips',
    category: 'islevsel', categoryTitle: 'İşlevsel Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-2325102')!,
    createdAtISO: '2026-12-26T09:31:00.000Z', updatedAt: '2026-12-26T09:31:00.000Z', variants: [],
    description: [
      'Katlanmış şarj ve veri kablolarını toplu tutmaya yönelik çift açıklıklı, tek parça 3D baskı kablo düzenleyici klips.',
      'S biçimli tasarım, çekmecede, çantada veya masa üzerinde kullanılmayan kabloları toplamak için değerlendirilebilir. Katlanan kablo demetinin kalınlığına göre uyum değişir; kabloyu zorlamadan uygunluğu numuneyle kontrol etmek gerekir. Ürün bir adet klipstir; görsellerdeki kablolar ve renkler kullanım örneğidir. Renk ve üretim ayrıntıları teklifte netleşir.',
    ],
    bullets: ['Çift açıklıklı S biçimli klips', 'Tek parça, ayrı montaj gerektirmeyen model', 'Katlanmış kabloları düzenlemek için'],
    specs: ['Üretim: FDM 3D baskı', 'Dijital önizleme ölçüsü: yaklaşık 50 × 20 × 10 mm', 'Kaynak profil: tek renk PLA, AMS gerekmez; tasarımcı desteksiz baskı belirtir'],
    sourceAttribution: {
      text: 'Tasarım: DaniTheDK (Cable holder organizer clip), CC BY 4.0. Tasarımcı fotoğraflarının parlaklığı ve beyaz dengesi düzenlenmiş; detay fotoğrafının yalnız boş kenarları kırpılmıştır. Ürün formu ve fotoğraflardaki kullanım örnekleri değiştirilmemiştir.',
      links: [{label:'Cable holder organizer clip – DaniTheDK',url:'https://makerworld.com/en/models/2325102-cable-holder-organizer-clip#profileId-2539787'},{label:'CC BY 4.0',url:'https://creativecommons.org/licenses/by/4.0/'}],
    },
    ...photoMedia([
      {name:'kablo-duzenleyici-klips-detay',ext:'jpg',alt:'Siyah, gri ve beyaz S biçimli 3D baskı kablo düzenleyici klipsler',caption:'DaniTheDK · Tasarımcı kaynak fotoğrafı; parlaklık, beyaz dengesi ve kadraj düzenlendi.'},
      {name:'kablo-duzenleyici-klips-kullanim',ext:'jpg',alt:'Katlanmış üç farklı şarj ve veri kablosunu tutan siyah, gri ve beyaz klipsler',caption:'DaniTheDK · Tasarımcının aydınlatılmış kullanım fotoğrafı; kablolar dahil değildir.'},
    ]),
  },

  {
    id: 'makerworld-3399157', documentId: 'makerworld-3399157',
    slug: 'minimalist-dag-kitap-ayraci', title: 'Minimalist Dağ Kitap Ayracı',
    category: 'islevsel', categoryTitle: 'İşlevsel Ürünler',
    subtitle: '', wholesalePriceText: '', minQtyText: '', minQty: approvedPlateMoq('makerworld-3399157')!,
    createdAtISO: '2026-12-27T12:34:00.000Z', updatedAt: '2026-12-27T12:34:00.000Z', variants: [],
    description: [
      'Dağ desenli minimalist 3D baskı kitap ayracı. Kitapçılar, kırtasiyeler ve okuma kulüpleri için toptan kitap ayracı siparişlerine uygun kompakt tasarım.',
      '55 × 18 mm boyutunda, üst yüzeyinde hafif kabartmalı dağ çizgisi bulunan tek parça ayraçtır. İnce formuyla okuduğunuz sayfayı işaretlemek için tasarlanmıştır. Tek renk PLA ile üretilir; renk tercihinizi ve talep ettiğiniz adedi teklif isteğinizde belirtebilirsiniz. Görseller tasarımcının yeşil renkli ürün örneğini gösterir, kitap dahil değildir.',
    ],
    bullets: ['Minimalist kabartmalı dağ deseni', 'Tek parça, kompakt kitap ayracı', 'Kitapçı, kırtasiye ve okuma kulüpleri için toptan sipariş'],
    specs: ['Model ölçüsü: 55 × 18 × 1,8 mm', 'Üretim: FDM 3D baskı', 'Malzeme: PLA', 'Baskı: tek renk, desteksiz, montaj gerektirmez'],
    sourceAttribution: {
      text: 'Tasarım ve kaynak görseller: Digidihey (@digidigidigidi), Minimalist Mountain Bookmark. Tasarımın ticari kullanımı CC BY-SA 4.0 ile izinlidir. Görseller tasarımcının ürün sayfasından alınmış, yalnız web için yeniden boyutlandırılmıştır.',
      links: [{label:'Minimalist Mountain Bookmark – Digidihey',url:'https://makerworld.com/en/models/3399157-minimalist-mountain-bookmark-commercial-license'},{label:'CC BY-SA 4.0',url:'https://creativecommons.org/licenses/by-sa/4.0/'}],
    },
    ...photoMedia([
      {name:'minimalist-dag-kitap-ayraci',ext:'png',alt:'Ahşap masa üzerinde yeşil dağ desenli 3D baskı kitap ayracı',caption:'Digidihey · Tasarımcı kaynak fotoğrafı; yeşil PLA örneği.'},
      {name:'minimalist-dag-kitap-ayraci-el-olcek',ext:'png',alt:'Avuç içinde yeşil minimalist dağ kitap ayracı',caption:'Digidihey · Tasarımcı kaynak fotoğrafı; boyut örneği.'},
      {name:'minimalist-dag-kitap-ayraci-yuzey',ext:'png',alt:'Yeşil kitap ayracının dağ kabartması ve katman dokusu',caption:'Digidihey · Tasarımcı kaynak fotoğrafı; yüzey detayı.'},
      {name:'minimalist-dag-kitap-ayraci-acili',ext:'png',alt:'Kitap yanında yeşil dağ desenli kitap ayracının açılı görünümü',caption:'Digidihey · Tasarımcı kaynak görseli; kitap dahil değildir.'},
    ]),
  },
];
// Explicit, reversible merchandising pause. Records and source media are retained;
// enforce the same exclusion even if these slugs are subsequently migrated to Strapi.
const temporarilyHiddenProducts = new Set(['viral-hamam-bocegi-figur', 'kapibara-figur']);
export function isCatalogProductVisible(slug?:string):boolean {
  return !slug || !temporarilyHiddenProducts.has(slug);
}
export function localCatalogProducts(): LocalProduct[] {
  return SHOW_PRICES || SHOW_MEMBERSHIP_UI ? [] : entries.filter(p=>isCatalogProductVisible(p.slug));
}
export const localCatalogCategories = () => [...new Map(localCatalogProducts().map(p=>[p.category,{key:p.category,label:p.categoryTitle||p.category}] as const)).values()];
export function mergeLocalCatalog<T extends {slug?:string}>(cms:T[],local:T[]): T[] {
  const published = cms.filter(p=>isCatalogProductVisible(p.slug));
  const known = new Set(published.map(p=>p.slug).filter(Boolean));
  return [...published, ...local.filter(p=>isCatalogProductVisible(p.slug)&&!known.has(p.slug))];
}
