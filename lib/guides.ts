import {strapiFetch,getMediaUrl,getMediaThumbUrl} from "@/lib/strapi";
import type {BlocksContent} from "@strapi/blocks-react-renderer";

export type GuideSection={heading:string;paragraphs:string[];bullets?:string[];links?:{label:string;href:string}[]};
export type Guide={
 slug:string;title:string;summary:string;cover?:string;coverAlt:string;publishedAt?:string;updatedAt?:string;
 sections?:GuideSection[];blocks?:BlocksContent;metaTitle?:string;metaDescription?:string;
};
export const FIRST_GUIDE_SLUG="toptan-3d-baski-anahtarlik-siparisi";
export const AUTOMOTIVE_GUIDE_SLUG="oto-servis-galeri-anahtarlik";
export const DISPLAY_GUIDE_SLUG="anahtarlik-teshir-standi-secimi";
const initial:Guide={
 slug:FIRST_GUIDE_SLUG,title:"Toptan 3D Baskı Anahtarlık Siparişi Nasıl Planlanır?",
 summary:"Ürün çeşidi, renk, minimum sipariş miktarı ve özel tasarım ihtiyaçlarını netleştirerek toptan anahtarlık talebinizi hazırlayın.",
 cover:"/catalog-media/8a9a77dbfe352292ae41-1280-22c8b3fc811f.webp",coverAlt:"Toptan3Dcim kataloğundaki papatya anahtarlık",
 updatedAt:"2026-12-23",
 sections:[
  {heading:"1. Satış veya etkinlik amacınızı belirleyin",paragraphs:["Mağaza satışında tekrar talep edilebilecek çeşitleri düşünmek, etkinlikte ise katılımcı sayısı ve hediye amacını baştan belirlemek işinizi kolaylaştırır. Ürün yelpazesini geniş tutmadan önce hangi temaların hedef kitlenize uyduğunu değerlendirin."],links:[{label:"Araç anahtarlıkları",href:"/products?cats=arac-anahtarlik"},{label:"Temalı anahtarlıklar",href:"/products?cats=temali-anahtarliklar"},{label:"Düğün ve nişan hediyelikleri",href:"/products?cats=dugun-and-nisan"}]},
  {heading:"2. Ürün başına miktarı ve renkleri netleştirin",paragraphs:["Her ürünün katalog detayında minimum sipariş miktarı gösterilir. Renk seçenekleri ürüne göre değişebildiği için sipariş listenizi seçtiğiniz ürün ve renk üzerinden hazırlayın. Paketli ürünlerde ürün adındaki paket içeriğini ayrıca kontrol edin; minimum sipariş miktarını her zaman tekil ürün sayısı olarak yorumlamayın.","Birden fazla çeşit istiyorsanız toplam adet yerine her model ve renk için ayrı miktar yazmanız teklifin kapsamını daha anlaşılır hale getirir."],bullets:["Ürün adı veya katalog bağlantısı","Renk seçeneği (varsa)","Her ürün/renk için talep edilen miktar"]},
  {heading:"3. Katalog ürünü mü, markanıza özel tasarım mı?",paragraphs:["Mevcut katalog ürünlerinin yanı sıra, firmanıza özel promosyon ürünleri için ayrı talep formunu kullanabilirsiniz. Logo veya görsel referansınız, hedef miktarınız ve kullanım amacınız varsa bunları açıklamanıza ekleyin.","Özel tasarımın uygulanabilirliği, renk seçenekleri ve üretim kapsamı teknik değerlendirme sonucunda netleşir. Henüz kesinleşmemiş tercihlerinizi belirtmeniz de yeterlidir."],links:[{label:"Firmanıza özel ürün talebi",href:"/custom-products"}]},
  {heading:"4. Teklif talebinizi tek listede iletin",paragraphs:["Katalogdaki ürün detaylarından seçtiğiniz renk ve miktarı sepete ekleyebilirsiniz. Sepet, ödeme işlemi oluşturmak yerine ürün listenizi WhatsApp üzerinden sipariş talebi olarak hazırlamanızı sağlar. Mesajı göndermeden önce ürün adlarını, renkleri ve miktarları kontrol edin.","Fiyat, üretim kapsamı ve teslimat koşulları sipariş talebiniz değerlendirilirken netleşir. Sabit bir fiyat veya teslimat süresi varsaymak yerine talebinizle birlikte varsa hedef tarihinizi paylaşın."],links:[{label:"Ürün kataloğu",href:"/"},{label:"İletişim",href:"/contact"}]},
 ]
};
const automotive:Guide={
 slug:AUTOMOTIVE_GUIDE_SLUG,title:"Oto Servis ve Galeriler İçin Promosyon Anahtarlık",
 summary:"Araç teslimi, servis hediyesi ve mağaza satışı için oto anahtarlığı seçin; tasarım, adet ve kullanım koşullarını doğru teklif talebine dönüştürün.",
 cover:"/catalog-media/e1dbcba0e572740841f1-1280-7abf7bf20d99.webp",coverAlt:"Toptan3Dcim kataloğunda yer alan jant biçimli anahtarlık",
 publishedAt:"2026-12-23",updatedAt:"2026-12-25",
 metaTitle:"Oto Servis ve Galeri Promosyon Anahtarlıkları | Toptan3Dcim",
 metaDescription:"Oto servis, galeri ve aksesuar mağazaları için toptan araç anahtarlığı seçimi. Logo, adet, kullanım ve teklif hazırlığı için pratik rehber.",
 sections:[
  {heading:"Ürünü kullanım amacına göre seçin",paragraphs:["Araç tesliminde müşteriye verilecek anahtarlık ile aksesuar rafında satılacak anahtarlığın amacı farklıdır. Galeri ve oto servislerinde sade, işletmenin kimliğini taşıyan bir model düşünülebilir. Aksesuar mağazalarında ise farklı araç temalarından oluşan küçük bir ürün grubu, müşterinin tercih yapmasını kolaylaştırır.","Örneğin jant, buji ve hava filtresi formundaki katalog modelleri otomotiv temasını doğrudan anlatır. Kamp ve off-road temalı bir ürün grubu için klasik yakıt bidonu biçimindeki dekoratif anahtarlık da değerlendirilebilir. Hareketli fren diski gibi bir model ise farklı bir seçenek sunar. Her ürünün kullanım amacını ve yapısını kendi detay sayfasında inceleyin."],links:[{label:"Jant anahtarlık",href:"/urunler/jant-anahtarlik"},{label:"Buji anahtarlık",href:"/urunler/buji-anahtarlik"},{label:"Hareketli fren diski anahtarlık",href:"/urunler/hareketli-fren-diski-anahtarlik"},{label:"Benzin bidonu anahtarlık",href:"/urunler/benzin-bidonu-anahtarlik"},{label:"Toptan araç anahtarlıkları",href:"/products?cats=arac-anahtarlik"}]},
  {heading:"Kendi logonuzla üretilecek modeli netleştirin",paragraphs:["İşletmeye özel bir ürün istiyorsanız kullanmaya yetkili olduğunuz logoyu, mümkünse vektörel PDF olarak hazırlayın. Teklif formuna en fazla 4 MB PDF, PNG veya JPG ekleyebilir ya da dosyanızı daha sonra paylaşabilirsiniz. Küçük bir anahtarlıkta ince çizgilerin ve uzun yazıların okunabilirliği sınırlanabilir. Marka adını ve gerekiyorsa kısa bir iletişim bilgisini öne çıkarmak, gereksiz ayrıntıları azaltır.","Logonun biçimini korumak, renkleri ayırt edilebilir tutmak ve bağlantı halkası çevresindeki tasarımı değerlendirmek için özel üretim talebinde ölçü ya da görsel referans belirtin. Üretim tekniği ve tasarımın uygulanabilirliği teklif sırasında değerlendirilir."],links:[{label:"Firmanıza özel promosyon ürünü talebi",href:"/custom-products"}]},
  {heading:"Günlük kullanım koşullarını unutmayın",paragraphs:["Anahtarlarla birlikte taşınacak bir üründe genel boyut, halka bağlantısı, çıkıntıların takılma riski ve eldeki ağırlık önemlidir. Özellikle araç içinde güneşte bırakılabilecek ürünler için malzemenin sıcaklığa uygunluğunu önceden sorun. Hareketli veya ince detaylı modellerde kullanım beklentinizi belirtin.","Toplu üretime geçmeden önce tasarım ve uygunluk konusunda anlaşın; belirli bir kullanım koşulu varsa numune ihtiyacınızı da teklif talebine ekleyin."]},
  {heading:"Sipariş listenizi oluşturun",paragraphs:["Bir servis, örneğin aylık araç teslimlerinde dağıtacağı model için bir toplam adet planlayabilir; mağaza ise jant ve buji modellerinin adetlerini ayrı yazabilir. Katalog ürünlerinde minimum sipariş miktarı ürün detayında yer alır. Özel projelerde üretim kapsamı ve miktar ayrı değerlendirilir.","Seçtiğiniz katalog ürünlerini sepete ekleyerek WhatsApp üzerinden sipariş talebi hazırlayabilir; kendi logonuzla üretim için özel ürün formundan ayrı bir talep iletebilirsiniz. Fiyat, üretim ve teslim koşulları talebiniz incelendikten sonra netleşir."],bullets:["Kullanım amacı: araç teslimi, servis hediyesi veya mağaza satışı","Model ve varsa renk seçeneği","Her model için adet ve gerekiyorsa hedef tarih","Özel tasarım için logo dosyası veya görsel referans"],links:[{label:"Toptan sipariş hazırlama rehberi",href:"/rehber/toptan-3d-baski-anahtarlik-siparisi"},{label:"Ürün kataloğu",href:"/"},{label:"İletişim",href:"/contact"}]},
 ]
};
const display:Guide={
 slug:DISPLAY_GUIDE_SLUG,title:"Anahtarlık Teşhir Standı Nasıl Seçilir?",
 summary:"Mağaza tezgâhında anahtarlık çeşitlerini düzenli sergilemek için stand ölçüsünü, ürünlerin halka biçimini ve teşhir alanını birlikte değerlendirin.",
 cover:"/catalog-media/makerworld/doner-anahtarlik-teshir-standi-fotograf-1280.webp",
 coverAlt:"Wickieprints tarafından fotoğraflanan, örnek anahtarlıklarla dolu sekiz kollu döner teşhir standı",
 publishedAt:"2026-12-26",updatedAt:"2026-12-26",
 metaTitle:"Anahtarlık Teşhir Standı Seçimi | Toptan3Dcim",
 metaDescription:"Mağaza ve fuar tezgâhı için döner anahtarlık standı seçerken ürün boyutunu, teşhir alanını, montajı ve adet ihtiyacını nasıl planlayacağınızı öğrenin.",
 sections:[
  {heading:"Tezgâhta kaç farklı model göstereceksiniz?",paragraphs:["Bir hediyelik eşya mağazasında aynı temaya ait anahtarlıkları birlikte göstermek, müşterinin aradığını bulmasını kolaylaştırır. Teşhir standının her koluna ayıracağınız ürünleri belirleyin; örneğin araç temalı anahtarlıkları bir kolda, hareketli modelleri başka bir kolda gruplandırabilirsiniz. Model yelpazeniz genişledikçe ürünleri üst üste yığmak yerine birden fazla teşhir alanı planlayın.","Tek bir kancaya kaç anahtarlık sığacağı ürünün kalınlığına, metal halkanın çapına ve ürünlerin birbirine temasına bağlıdır. Bu nedenle standın kol sayısı, sergilenecek ürün adetinin garantisi değildir."],links:[{label:"Araç temalı anahtarlıklar",href:"/products?cats=arac-anahtarlik"},{label:"Hareketli anahtarlıklar",href:"/products?cats=hareketli-anahtarliklar-fidgets"}]},
  {heading:"Döner stand için tezgâhta yer ayırın",paragraphs:["Döner stand, müşterinin ürünleri farklı yönlerden incelemesine olanak verir. Standın taban çapını ölçmek tek başına yeterli olmaz: kancalardan sarkan anahtarlıkların oluşturduğu alanı ve standın çevrilirken komşu ürünlere değip değmediğini de değerlendirin. Uzun veya hacimli modeller alt kenara ya da tezgâha çarpmamalı.","Katalogdaki döner anahtarlık teşhir standı sekiz çentikli kola sahiptir. Dijital modelin taban çapı yaklaşık 150 mm, üst kol açıklığı 180 mm, montajlı yüksekliği 151 mm'dir. Bu ölçüler standın kendisine aittir. Ürünler asıldığında gerekli serbest alan, seçtiğiniz anahtarlıklara göre değişir."],links:[{label:"Döner Anahtarlık Teşhir Standı",href:"/urunler/doner-anahtarlik-teshir-standi"}]},
  {heading:"Duvar askılığı ne zaman daha uygun?",paragraphs:["Tezgâhta alanınız yoksa duvara sabitlenen bir anahtar askılığı; iş yerinde, girişte veya satış alanının arkasında anahtarlıkları tek sırada düzenlemenize yardımcı olabilir. Döner teşhir standından farklı bir yerleşim sunar. Montaj yüzeyini, sabitleme elemanlarını ve asılacak anahtarlıkların ağırlığını siparişten önce değerlendirin. Katalogdaki yedi kancalı askılıkta iki montaj açıklığı bulunur; bağlantı elemanları yüzeye göre belirlenir."],links:[{label:"7 Kancalı Duvar Anahtar Askılığı",href:"/urunler/yedi-kancali-duvar-anahtar-askiligi"}]},
  {heading:"Tekliften önce ölçü ve adet listesini hazırlayın",paragraphs:["Teşhirde kullanacağınız anahtarlıkların bağlantı halkası ve yaklaşık boyutları, stand seçiminizi etkiler. Stand adedini ayrı, sergileyeceğiniz anahtarlıkları model ve renk bazında ayrı yazın. Standın örnek fotoğrafındaki anahtarlıklar ve halkalar stand siparişine dahil değildir. Özel ölçü, renk, tabela veya farklı yerleşim isterseniz bunları talebinize ekleyin; teknik uygulanabilirlik ve sipariş koşulları değerlendirme sırasında belirlenir.","Katalogdaki ürünlerin minimum adetlerini kendi ürün sayfalarından kontrol ederek sepet üzerinden WhatsApp teklif talebi hazırlayabilirsiniz. Eğer önce anahtarlık çeşitlerini belirleyecekseniz genel sipariş rehberi de yardımcı olabilir."],links:[{label:"Toptan anahtarlık sipariş rehberi",href:"/rehber/toptan-3d-baski-anahtarlik-siparisi"},{label:"Firmanıza özel ürün talebi",href:"/custom-products"}]},
  {heading:"Ürün ve görsel kaynağı",paragraphs:["Stand ölçüleri katalogdaki dijital model önizlemesinden alınmıştır; fiziksel yük ve montaj testi sonucu değildir. Kapak fotoğrafı, galerisinde izinli gerçek baskı örnekleri bulunan Wickieprints tasarımını göstermektedir."],links:[{label:"Wickieprints – Keychain Display Rotating and Stackable (CC BY 4.0)",href:"https://makerworld.com/en/models/194146-keychain-display-rotating-and-stackable"},{label:"beppedanna – Key Holder (CC0)",href:"https://makerworld.com/en/models/108490-key-holder"},{label:"CC BY 4.0 lisansı",href:"https://creativecommons.org/licenses/by/4.0/"},{label:"CC0 1.0",href:"https://creativecommons.org/publicdomain/zero/1.0/"}]},
 ]
};
export const BOOK_GUIDE_SLUG="toptan-kitap-ayraci-ve-sayfa-tutucu";
const book:Guide={
  "slug": "toptan-kitap-ayraci-ve-sayfa-tutucu",
  "title": "Toptan Kitap Ayracı ve Sayfa Tutucu Seçimi",
  "summary": "Kitapçılar, kırtasiyeler ve okuma kulüpleri için kitap ayracı ile sayfa tutucunun kullanım farkını, ürün seçimini ve sipariş hazırlığını öğrenin.",
  "cover": "/catalog-media/makerworld/minimalist-dag-kitap-ayraci-1280.webp",
  "coverAlt": "Digidihey tasarımına ait yeşil, dağ desenli kitap ayracı fotoğrafı",
  "publishedAt": "2026-12-29",
  "updatedAt": "2026-12-29",
  "metaTitle": "Toptan Kitap Ayracı ve Sayfa Tutucu | Toptan3Dcim",
  "metaDescription": "Kitapçı, kırtasiye ve okuma kulüpleri için toptan kitap ayracı ile sayfa tutucu seçimi. Kullanım farkları, ürün özellikleri ve teklif hazırlığı.",
  "sections": [
    {
      "heading": "Okuma alışkanlığına göre seçim yapın",
      "paragraphs": [
        "Kitap ayracı okunmuş sayfanın yerini işaretler; kitap kapatıldığında içeride kalabilir. Sayfa tutucu ise okurken açık sayfaları tek elle kontrol etmeye yardımcı olur. Mağazada aynı rafta sunulabilseler de kullanım amaçları farklıdır.",
        "Bir kitap kulübü etkinliğinde herkesin kullanabileceği ince ayraç tercih edilebilir. Açık kitabı elde tutarak okuyan müşteriler için başparmak açıklığı olan bir sayfa tutucu ayrıca değerlendirilebilir."
      ]
    },
    {
      "heading": "Modelin boyutunu ve kullanımını inceleyin",
      "paragraphs": [
        "Katalogdaki minimalist dağ kitap ayracı 55 × 18 × 1,8 mm dijital model ölçülerine sahiptir. Tek parça PLA formunda dağ kabartması bulunur. Kitaplar farklı kâğıt kalınlıklarında olabileceği için numuneyle kapalı kitabın rahatlığını kontrol edin.",
        "Tek elle sayfa tutucu iki farklı başparmak açıklığıyla tasarlanmıştır. Parmak ölçüsü, kitabın kalınlığı ve açık kalma eğilimi uyumu etkiler. Hangi açıklığın uygun olduğunu gerçek kitapla denemek en sağlıklı yol."
      ],
      "links": [
        {
          "label": "Minimalist Dağ Kitap Ayracı",
          "href": "/urunler/minimalist-dag-kitap-ayraci"
        },
        {
          "label": "Tek Elle Kitap Sayfası Tutucu",
          "href": "/urunler/tek-elle-kitap-sayfasi-tutucu"
        }
      ]
    },
    {
      "heading": "Toptan siparişin kapsamını belirleyin",
      "paragraphs": [
        "Her model ve renk için istediğiniz adedi ayrı yazın. Ürün detaylarındaki güncel minimum sipariş miktarını kontrol edin. Kitap ayracının üzerine mağaza veya kulüp kimliği eklemek istiyorsanız ayrı bir özel tasarım talebi oluşturabilirsiniz; örnek görsel veya kullanmaya yetkili olduğunuz logo ile kullanım amacını paylaşın.",
        "Katalogdaki ürünleri sepete ekleyerek WhatsApp teklif talebinizi oluşturabilirsiniz. Renk, üretim kapsamı, fiyat ve hedef teslim tarihi değerlendirme sonucunda netleşir."
      ],
      "links": [
        {
          "label": "İşlevsel ürünler",
          "href": "/products?cats=islevsel"
        },
        {
          "label": "Firmanıza özel ürün talebi",
          "href": "/custom-products"
        }
      ]
    },
    {
      "heading": "Görsel ve ürün kaynağı",
      "paragraphs": [
        "Kapak, Digidihey tasarımcısının izinli yeşil baskı örneğidir; Toptan3Dcim tarafından üretilen bir numune değildir. Ürün bağlantılarındaki teknik bilgiler, kaynak model ve katalog kayıtlarına dayanır."
      ],
      "links": [
        {
          "label": "Digidihey – Minimalist Mountain Bookmark (CC BY-SA 4.0)",
          "href": "https://makerworld.com/en/models/3399157-minimalist-mountain-bookmark-commercial-license"
        },
        {
          "label": "CC BY-SA 4.0",
          "href": "https://creativecommons.org/licenses/by-sa/4.0/"
        }
      ]
    }
  ]
};
export const ORGANIZER_GUIDE_SLUG="toptan-kablo-duzenleyici-ve-anahtar-askiligi";
const organizer:Guide={
  "slug": "toptan-kablo-duzenleyici-ve-anahtar-askiligi",
  "title": "Kablo Düzenleyici ve Anahtar Askılığı Seçimi",
  "summary": "Ofis, mağaza ve kurumsal hediyeler için kablo klipsi ve duvar tipi anahtar askılığının kullanımını, montajını ve sipariş miktarını planlayın.",
  "cover": "/catalog-media/makerworld/kablo-duzenleyici-klips-kullanim-1280.webp",
  "coverAlt": "DaniTheDK tasarımcısına ait, katlanmış üç kabloyu tutan siyah, gri ve beyaz kablo klipslerinin kullanım fotoğrafı",
  "publishedAt": "2027-01-01",
  "updatedAt": "2027-01-01",
  "metaTitle": "Kablo Düzenleyici ve Anahtar Askılığı Seçimi | Toptan3Dcim",
  "metaDescription": "Ofis, mağaza ve kurumsal hediyeler için kablo klipsi ve duvar tipi anahtar askılığı seçiminde kullanım, montaj ve sipariş adedini değerlendirin.",
  "sections": [
    {
      "heading": "Kablo klipsi alırken",
      "paragraphs": [
        "Kabloları bir arada saklamak için klips seçerken tek kablonun çapı yerine katlanmış kablo demetinin kalınlığını ölçün. Katalogdaki S biçimli, iki açıklıklı tek parça klips; çekmece, çanta ve masa üzerinde kullanılmayan kabloları toplamak için tasarlanmıştır. Farklı demet kalınlıklarında uyumu numuneyle kontrol edin. Kablonun konnektörünü veya yalıtımını zorlayan bir yerleştirmeden kaçının."
      ],
      "links": [
        {
          "label": "Kablo Düzenleyici Klips",
          "href": "/urunler/kablo-duzenleyici-klips"
        }
      ]
    },
    {
      "heading": "Anahtar askılığında konum ve montaj",
      "paragraphs": [
        "Ofis ve mağazalarda duvara yerleştirilen askılık, anahtarlıkların belirlenmiş bir noktada tutulmasına yardımcı olur. Katalogdaki askılık bir gövde üzerinde yedi ayrı kanca sunar. Duvar yüzeyini, bağlantı elemanını ve kullanım yükünü önceden değerlendirin.",
        "Ürüne anahtarlar dahil değildir; görsellerde örnek kullanım gösterilir. Montaj elemanlarının temini ve uygunluğu teklif sırasında netleştirilir."
      ],
      "links": [
        {
          "label": "7 Kancalı Duvar Anahtar Askılığı",
          "href": "/urunler/yedi-kancali-duvar-anahtar-askiligi"
        }
      ]
    },
    {
      "heading": "Toptan miktarı belirlemek",
      "paragraphs": [
        "Klips sayısını kablo gruplarına, askılık sayısını kullanım noktalarına göre hesaplayın. Bir kişi için bir klips yeterli olmayabilir; ortak alanlarda ise tek askılık birden fazla kullanıcıya hizmet edebilir. Katalogda klips için minimum sipariş 48, askılık için 7 adettir. Güncel miktarı ilgili ürün sayfasından kontrol edin.",
        "Kuruma özel renk veya tasarım talebiniz varsa kullanım noktasını, gerekli adetleri ve varsa referansınızı özel ürün talebinde paylaşın. Model uyumu, seçenekler ve üretim ayrıntıları teklif ile netleşir."
      ],
      "links": [
        {
          "label": "İşlevsel ürünler",
          "href": "/products?cats=islevsel"
        },
        {
          "label": "Özel ürün talebi",
          "href": "/custom-products"
        }
      ]
    },
    {
      "heading": "Kapak ve ürün kaynakları",
      "paragraphs": [
        "Kapak, DaniTheDK tasarımcısına ait kaynak kullanım fotoğrafıdır. Katalogda parlaklığı ve beyaz dengesi düzenlenmiş olarak kullanılır; Toptan3Dcim tarafından üretilmiş numune değildir. Kablolar örnek kullanım içindir."
      ],
      "links": [
        {
          "label": "DaniTheDK — Cable holder organizer clip (CC BY 4.0)",
          "href": "https://makerworld.com/en/models/2325102-cable-holder-organizer-clip#profileId-2539787"
        },
        {
          "label": "CC BY 4.0 lisansı",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        },
        {
          "label": "beppedanna — Key Holder (CC0 1.0)",
          "href": "https://makerworld.com/en/models/108490-key-holder"
        }
      ]
    }
  ]
};
export const PERSONAL_GUIDE_SLUG="toptan-kisiye-ozel-anahtarlik-siparisi";
const personal:Guide={
  "slug": "toptan-kisiye-ozel-anahtarlik-siparisi",
  "title": "Kişiye Özel Anahtarlık Siparişi Nasıl Hazırlanır?",
  "summary": "İsimli, fotoğraflı ve plaka anahtarlıklar için doğru kişiselleştirme bilgilerini hazırlayın; etkinlik veya mağaza siparişinde model, renk ve adedi belirleyin.",
  "cover": "/catalog-media/makerworld/fotografli-kamera-anahtarlik-fotograf-1280.webp",
  "coverAlt": "ambiorix.m tasarımcısının fotoğraf yuvasına sahip mini kamera anahtarlığı baskı örneği",
  "publishedAt": "2027-01-02",
  "updatedAt": "2027-01-02",
  "metaTitle": "Kişiye Özel Anahtarlık Sipariş Rehberi | Toptan3Dcim",
  "metaDescription": "İsimli, fotoğraflı ve plaka anahtarlıklar için toptan sipariş hazırlığı: kişiselleştirme bilgileri, okunabilirlik, örnek onayı ve minimum adetler.",
  "sections": [
    {
      "heading": "Hangi kişiselleştirme türü ihtiyacınıza uygun?",
      "paragraphs": [
        "Etkinlik hediyesi hazırlarken her katılımcıya farklı bir isim vermek, aynı fotoğrafı çoğaltmaktan farklı bir sipariş süreci gerektirir. Mağazalar için de müşteri tercihini önceden toplamak gerekebilir. Model seçimini hangi bilginin değişeceğine göre yapın: isim, fotoğraf veya plaka yazısı.",
        "İsme özel modelde kısa yazı ve renk tercihi; kamera biçimli modelde fotoğraf; plaka biçimli modelde şehir kodu, harf ve rakamlar ile varsa alt yazı temel bilgilerdir."
      ],
      "links": [
        {
          "label": "Kişiye özel anahtarlıklar",
          "href": "/products?cats=kisiye-ozel-anahtarliklar"
        }
      ]
    },
    {
      "heading": "İsim ve yazı listesini düzenleyin",
      "paragraphs": [
        "İsme özel anahtarlıkta her bir yazının doğru harflerle kaydedilmesi gerekir. Özellikle İ, I, ı ve diğer Türkçe karakterleri kontrol edin. Bir listenin tamamında aynı yazı tipi ve renk isteniyorsa bunu ayrıca belirtin. Uzun isimler kısa isimlerle aynı görünümü vermeyebilir; ölçü ve okunabilirlik numune veya tasarım görseli üzerinden değerlendirilebilir.",
        "Her satırda yazılacak metin, adet ve renk tercihini belirtin. Aynı ismin birden fazla kez basılması isteniyorsa adedi o satırda gösterin. Böylece kişiselleştirilen ürünlerin toplamı ile sipariş miktarını karşılaştırabilirsiniz."
      ],
      "links": [
        {
          "label": "İsme Özel Anahtarlık",
          "href": "/urunler/isme-ozel-anahtarlik"
        }
      ]
    },
    {
      "heading": "Fotoğrafın kadrajını ve plaka bilgisini kontrol edin",
      "paragraphs": [
        "Kamera biçimli anahtarlığın fotoğraf alanı katalogda 23,5 × 23,5 mm olarak belirtilir. Fotoğraf kare alana sığacağından yüzü veya önemli ayrıntıyı ortalamak işinizi kolaylaştırır. Fotoğrafı kimin yerleştireceğini, renk tercihini ve gövde uyumunu teklif aşamasında netleştirin.",
        "Plaka anahtarlık, yaklaşık 70 × 22 × 2,4 mm dijital model ölçülerine sahip dekoratif bir aksesuardır; resmî plaka yerine kullanılamaz. Şehir kodu, harfler, rakamlar ve isteğe bağlı alt yazıyı sipariş listenize aynen kaydedin. Örnek fotoğraftaki üç renkli baskı düzeni dışında tek renk seçeneği de teklifte değerlendirilebilir."
      ],
      "links": [
        {
          "label": "Fotoğraflı Kamera Anahtarlık",
          "href": "/urunler/fotografli-kamera-anahtarlik"
        },
        {
          "label": "Kişiye Özel TR Plaka Anahtarlık",
          "href": "/urunler/kisiye-ozel-tr-plaka-anahtarlik"
        }
      ]
    },
    {
      "heading": "Minimum adet ve teklif hazırlığı",
      "paragraphs": [
        "Katalogda isimli ve fotoğraflı anahtarlık için minimum sipariş miktarı 12, plaka anahtarlık için 17 adettir. Ürün sayfasındaki güncel miktarı kontrol edin; kişiselleştirme, renk, numune ve teslimat koşulları teklif değerlendirmesinde netleştirilir. Her farklı model için adedi ayrı yazın.",
        "Kişiye özel metinlerin ve kullanmaya yetkili olduğunuz görsellerin siparişe uygun biçimde hazırlanmasını sağlayın. Katalog ürününü sepete ekleyerek WhatsApp üzerinden teklif talebi oluşturabilir, kendi logo veya özgün tasarımınız için ayrı özel ürün formunu kullanabilirsiniz."
      ],
      "links": [
        {
          "label": "Toptan anahtarlık sipariş hazırlığı",
          "href": "/rehber/toptan-3d-baski-anahtarlik-siparisi"
        },
        {
          "label": "Firmanıza özel ürün talebi",
          "href": "/custom-products"
        }
      ]
    },
    {
      "heading": "Kapak ve ürün kaynakları",
      "paragraphs": [
        "Kapak fotoğrafı ambiorix.m tasarımcısına ait gerçek baskı örneğidir; Toptan3Dcim tarafından basılmış bir numune değildir. Fotoğraf yuvası ve diğer teknik özellikler ilgili katalog kayıtları ve kaynak model bilgisine dayanır."
      ],
      "links": [
        {
          "label": "ambiorix.m – Camera + Photo (CC BY 4.0)",
          "href": "https://makerworld.com/en/models/1037621"
        },
        {
          "label": "CC BY 4.0 lisansı",
          "href": "https://creativecommons.org/licenses/by/4.0/"
        }
      ]
    }
  ]
};
const localGuides=[initial,automotive,display,book,organizer,personal];
const normalize=(x:any):Guide=>({
 slug:String(x.Slug||x.slug||""),title:String(x.Title||x.title||""),summary:String(x.Summary||x.summary||""),
 cover:getMediaThumbUrl(x.CoverImage||x.coverImage)||getMediaUrl(x.CoverImage||x.coverImage)||undefined,
 coverAlt:x.CoverImage?.alternativeText||x.Title||x.title||"",
 updatedAt:x.updatedAt,publishedAt:x.publishedAt,blocks:Array.isArray(x.Content||x.content)?x.Content||x.content:undefined,
 metaTitle:x.seo?.metaTitle,metaDescription:x.seo?.metaDescription
});
export async function getGuides():Promise<Guide[]>{
 const posts:Guide[]=[];
 try{
  for(let page=1;;page++){
   const q=new URLSearchParams({"status":"published","fields[0]":"Title","fields[1]":"Slug","fields[2]":"Summary","fields[3]":"updatedAt","fields[4]":"publishedAt","populate[0]":"CoverImage","pagination[pageSize]":"100","pagination[page]":String(page),"sort":"publishedAt:desc"});
   const res=await strapiFetch<any>("/api/blog-posts?"+q,{revalidate:300,next:{tags:["guides"]}});
   posts.push(...(res.data||[]).map(normalize).filter((p:Guide)=>p.slug&&p.title));
   if(page>=(res.meta?.pagination?.pageCount||1))break;
  }
 }catch{/* Source-controlled article remains available if CMS is temporarily unavailable. */}
 for(const guide of localGuides){if(!posts.some(p=>p.slug===guide.slug))posts.push(guide);}
 return posts.sort((a,b)=>Date.parse(b.publishedAt||b.updatedAt||"")-Date.parse(a.publishedAt||a.updatedAt||""));
}
export async function getGuide(slug:string):Promise<Guide|null>{
 try{
  const q=new URLSearchParams({"status":"published","filters[Slug][$eq]":slug,"populate[0]":"CoverImage","pagination[pageSize]":"1"});
  const res=await strapiFetch<any>("/api/blog-posts?"+q,{revalidate:300,next:{tags:["guides"]}});
  if(res.data?.[0])return normalize(res.data[0]);
 }catch{/* A known local article can still be served. */}
 return localGuides.find(g=>g.slug===slug)||null;
}
export const guidePath=(slug:string)=>"/rehber/"+encodeURIComponent(slug);
