import type { Product } from "@/lib/types";
import { discountPercent } from "@/lib/utils";

/**
 * PLACEHOLDER FİYAT UYARISI
 * ---------------------------------------------------------------
 * Aşağıdaki fiyatlar gerçek tedarik maliyetine dayanmıyor; vitrinin
 * dolu görünmesi için konmuş yer tutuculardır. Canlıya çıkmadan önce
 * kendi tedarikçi listenizle DEĞİŞTİRİLMELİDİR.
 *
 * Ürün başlıkları olgusal bilgidir. `description` metinleri bu proje
 * için yazılmıştır: oyunlarda geliştirici/yayıncı, çıkış yılı, tür,
 * sürüm içeriği ve dil desteği gibi OLGULAR kaynaklardan doğrulanıp
 * (dil desteği Steam appdetails API'siyle) kendi cümlelerimizle
 * aktarılmıştır. Kapak görselleri scripts/gen-art.mjs ile üretilir.
 * Hiçbir rakip siteden metin, görsel veya fiyat kopyalanmamıştır.
 *
 * Not: Doğrulanamayan bilgiler (bazı PlayStation'a özel oyunların
 * Türkçe desteği, bazı sürüm içerikleri) bilinçli olarak yazılmadı.
 * ---------------------------------------------------------------
 */

/**
 * Mock ürün kataloğu.
 *
 * Gerçek API bağlanana kadar vitrin bu dosyadan besleniyor.
 * `image` alanları scripts/gen-art.mjs tarafından üretilen özgün
 * kapaklara işaret eder — telifli oyun kapağı kullanılmıyor.
 */
type Seed = Omit<Product, "discount" | "image"> & { image?: string };

const seeds: Seed[] = [
  {
    id: "p01",
    title: "EA Sports FC 26",
    slug: "ea-sports-fc-26",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 3299,
    price: 649,
    rating: 4.6,
    ratingCount: 1284,
    stock: 12,
    badge: "cok-satan",
    blurb: "PS4 & PS5 · Türkçe menü desteği",
    description:
      "EA Sports FC 26, Electronic Arts'ın yıllık futbol simülasyonu serisinin 2025 tarihli oyunudur; geliştirmesini EA Canada ile EA Romania üstlenmiştir. " +
      "Lisanslı lig, kulüp ve futbolcu kadrolarıyla tek başına ya da çevrimiçi olarak oynanabilir, Ultimate Team ve Kariyer modu gibi seçenekler sunar. " +
      "Oyun Türkçe dil desteğine sahiptir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p02",
    title: "Grand Theft Auto V",
    slug: "grand-theft-auto-v",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1899,
    price: 399,
    rating: 4.8,
    ratingCount: 3140,
    stock: 26,
    badge: "cok-satan",
    blurb: "Los Santos'a dönüş · Online dahil",
    description:
      "Rockstar Games tarafından yayımlanan, Rockstar North imzalı Grand Theft Auto V, kurgusal Los Santos şehri ve çevresinde geçen açık dünya aksiyon-macera oyunudur. " +
      "Michael, Franklin ve Trevor adlı üç karakter arasında geçiş yaparak hikaye görevlerini ve soygunları tamamlarsınız. " +
      "Tek oyunculu kampanyanın yanı sıra çevrimiçi bölüm de bulunur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p05",
    title: "Hogwarts Legacy",
    slug: "hogwarts-legacy",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2499,
    price: 549,
    rating: 4.4,
    ratingCount: 1670,
    stock: 9,
    blurb: "Büyücülük dünyasında açık dünya",
    description:
      "Avalanche Software'in geliştirdiği Hogwarts Legacy, Warner Bros. " +
      "Games tarafından 2023'te yayımlanan açık dünya rol yapma oyunudur. " +
      "Harry Potter kitaplarından çok önce, 1800'lerin sonunda geçer ve Hogwarts'a beşinci sınıftan başlayan bir öğrenciyi yönetirsiniz. " +
      "Tek oyunculu yapıda büyü öğrenir, iksir hazırlar, sihirli yaratıklarla ilgilenir ve okul çevresindeki bölgeleri keşfedersiniz. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p07",
    title: "Call of Duty: Modern Warfare III",
    slug: "call-of-duty-modern-warfare-iii",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2899,
    price: 899,
    rating: 4.1,
    ratingCount: 980,
    stock: 6,
    badge: "stok-az",
    blurb: "Kampanya + çok oyunculu",
    description:
      "Sledgehammer Games tarafından geliştirilen ve Activision'ın 2023'te yayımladığı Call of Duty: Modern Warfare III, birinci şahıs nişancı serisinin Modern Warfare üçlemesini tamamlayan oyunudur. " +
      "Hikaye odaklı kampanyanın yanında rekabetçi çok oyunculu modlar ve açık haritada geçen Zombies bölümü yer alır. " +
      "Çevrimiçi bölümler internet bağlantısı gerektirir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p08",
    title: "Assassin's Creed Mirage",
    slug: "assassins-creed-mirage",
    platform: ["playstation", "ubisoft"],
    category: "playstation",
    oldPrice: 1999,
    price: 329,
    rating: 4.3,
    ratingCount: 1120,
    stock: 21,
    blurb: "Bağdat'ta klasik suikastçı deneyimi",
    description:
      "Ubisoft Bordeaux'nun geliştirdiği Assassin's Creed Mirage, dokuzuncu yüzyıl Bağdat'ında geçen tek oyunculu aksiyon-macera oyunudur. " +
      "Sokak hırsızlığından suikastçiliğe uzanan Basim'in yolculuğunu izler; kalabalığa karışarak ve parkurla ilerleyerek hedeflerinize sessizce yaklaşırsınız. " +
      "Seri bu oyunda geniş rol yapma öğeleri yerine gizliliğe ve şehir keşfine ağırlık verir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p09",
    title: "EA Sports FC 27 Ön Sipariş",
    slug: "ea-sports-fc-27-on-siparis",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 3899,
    price: 1149,
    rating: 0,
    ratingCount: 0,
    stock: 100,
    badge: "on-siparis",
    blurb: "Çıkışta otomatik teslim edilir",
    description:
      "EA Sports FC 27, Electronic Arts'ın her yıl yenilenen futbol simülasyonu serisinin yeni oyunudur ve şu anda ön siparişe açıktır. " +
      "EA'nın duyurusuna göre 25 Eylül 2026'da çıkacak; Standart, Ultimate ve Ultimate Plus olmak üzere üç sürümü bulunuyor. " +
      "Seride olduğu gibi lisanslı ligler, kulüpler ve Ultimate Team modu yer alır. " +
      "Ön sipariş ürünüdür; hesap bilgileri çıkış günü iletilir.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Çıkış günü teslimat",
  },
  {
    id: "p12",
    title: "God of War Ragnarök",
    slug: "god-of-war-ragnarok",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2799,
    price: 699,
    rating: 4.9,
    ratingCount: 2650,
    stock: 11,
    blurb: "Kratos ve Atreus'un son yolculuğu",
    description:
      "Santa Monica Studio tarafından geliştirilen God of War Ragnarök, 2022'de PlayStation için çıkan tek oyunculu aksiyon-macera oyunudur. " +
      "İskandinav mitolojisinden beslenen hikayede Kratos ile oğlu Atreus, yaklaşan Ragnarök'e hazırlanırken dokuz diyarı dolaşır. " +
      "Yakın dövüş ağırlıklı çatışmalar, bulmacalar ve yan görevler bir arada sunulur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p15",
    title: "RPG Kombo Paketi — 5 Oyun",
    slug: "rpg-kombo-paketi-5-oyun",
    platform: ["pc", "steam"],
    category: "combo-paketler",
    oldPrice: 4299,
    price: 1899,
    rating: 4.6,
    ratingCount: 540,
    stock: 15,
    badge: "firsat",
    blurb: "Beş rol yapma oyunu tek pakette",
    description:
      "Rol yapma türünden seçilmiş beş oyunu bir arada sunan pakettir. " +
      "Paketteki oyunlar PC için Steam anahtarı olarak teslim edilir ve tek tek satın almaya göre toplamda daha uygun bir fiyat sunar. " +
      "Güncel oyun listesi kampanya dönemine göre değişebilir.",
    tags: ["rpg"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p16",
    title: "FPS Kombo Paketi — 4 Oyun",
    slug: "fps-kombo-paketi-4-oyun",
    platform: ["pc", "steam"],
    category: "combo-paketler",
    oldPrice: 3199,
    price: 1399,
    rating: 4.4,
    ratingCount: 380,
    stock: 20,
    blurb: "Nişancı severler için seçki",
    description:
      "Birinci şahıs ve üçüncü şahıs nişancı türünden seçilmiş dört oyunu bir arada sunan pakettir. " +
      "Oyunlar PC için ayrı ayrı Steam anahtarı olarak iletilir; her anahtar kendi kütüphanenize kalıcı olarak eklenir. " +
      "Güncel oyun listesi kampanya dönemine göre değişebilir.",
    tags: ["fps"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p17",
    title: "Windows 11 Pro Lisans",
    slug: "windows-11-pro-lisans",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 1299,
    price: 279,
    rating: 4.5,
    ratingCount: 8940,
    stock: 200,
    badge: "cok-satan",
    blurb: "Ömür boyu geçerli dijital lisans",
    description:
      "Windows 11 Pro, Microsoft'un masaüstü işletim sisteminin iş ve ileri kullanıcı sürümüdür. " +
      "Home sürümünden farklı olarak BitLocker disk şifreleme, Uzak Masaüstü sunucusu, Hyper-V sanallaştırma ve etki alanına katılma gibi özellikler içerir. " +
      "Dijital lisans olarak teslim edilir ve tek bilgisayarda etkinleştirilir.",
    tags: ["windows"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p18",
    title: "Microsoft Office 2021 Pro Plus",
    slug: "microsoft-office-2021-pro-plus",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 2499,
    price: 449,
    rating: 4.4,
    ratingCount: 4120,
    stock: 150,
    blurb: "Word, Excel, PowerPoint, Outlook",
    description:
      "Microsoft Office 2021 Professional Plus, tek seferlik satın alınan kalıcı bir ofis paketidir. " +
      "Word, Excel, PowerPoint, Outlook, OneNote, Publisher ve Access uygulamalarını içerir. " +
      "Abonelik yenilemesi gerektirmez; lisans tek bilgisayarda etkinleştirilir ve çevrimdışı çalışır.",
    tags: ["office"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p19",
    title: "Antivirüs Total Security — 1 Yıl",
    slug: "antivirus-total-security-1-yil",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 899,
    price: 249,
    rating: 4.2,
    ratingCount: 1560,
    stock: 300,
    blurb: "3 cihaz · 12 ay koruma",
    description:
      "Bilgisayarınızı virüs, fidye yazılımı ve kimlik avı sitelerine karşı koruyan kapsamlı bir güvenlik paketidir. " +
      "Gerçek zamanlı tarama, güvenlik duvarı ve web koruması gibi bileşenleri bir arada sunar. " +
      "Lisans üç cihazda on iki ay boyunca geçerlidir.",
    tags: ["antivirus"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p20",
    title: "VPN Premium — 1 Yıl",
    slug: "vpn-premium-1-yil",
    platform: ["pc"],
    category: "abonelikler",
    oldPrice: 1199,
    price: 379,
    rating: 4.3,
    ratingCount: 2210,
    stock: 120,
    blurb: "Sınırsız trafik · 5 cihaz",
    description:
      "İnternet trafiğinizi şifreleyerek farklı ülkelerdeki sunucular üzerinden yönlendiren bir VPN aboneliğidir. " +
      "Sınırsız trafik hakkı sunar ve aynı anda beş cihazda kullanılabilir. " +
      "Abonelik on iki ay boyunca geçerlidir; kurulum bilgileri sipariş sonrası iletilir.",
    tags: ["vpn"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p23",
    title: "Xbox Game Pass Ultimate — 3 Ay",
    slug: "xbox-game-pass-ultimate-3-ay",
    platform: ["xbox", "microsoft-store"],
    category: "abonelikler",
    oldPrice: 1899,
    price: 1249,
    rating: 4.6,
    ratingCount: 3050,
    stock: 45,
    blurb: "Yüzlerce oyuna sınırsız erişim",
    description:
      "Xbox Game Pass Ultimate, konsol ve PC'de yüzlerce oyunluk bir katalogla birlikte bulut üzerinden oynama ve çevrimiçi çok oyunculu erişimi bir arada sunan aboneliktir. " +
      "Katalogdaki oyunlar abonelik sürdüğü sürece ek ücret olmadan oynanır ve zaman içinde değişir. " +
      "Bu ürün üç aylık süre için geçerlidir.",
    tags: ["game-pass"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p24",
    title: "Haftanın Fırsat Paketi",
    slug: "haftanin-firsat-paketi",
    platform: ["pc", "steam"],
    category: "firsat-paketleri",
    oldPrice: 1599,
    price: 449,
    rating: 4.1,
    ratingCount: 890,
    stock: 30,
    badge: "firsat",
    blurb: "Her hafta yenilenen sürpriz seçki",
    description:
      "Her hafta yeniden belirlenen, indirimli ürünlerden oluşan sürpriz seçkidir. " +
      "Paketin içeriği yayınlandığı hafta boyunca sabittir ve ürün sayfasında listelenir. " +
      "Stok sınırlıdır; hafta değiştiğinde yerini yeni seçkiye bırakır.",
    warrantyMonths: 1,
    delivery: "Anında teslimat",
  },
  {
    id: "p27",
    title: "Spor Kombo Paketi — 3 Oyun",
    slug: "spor-kombo-paketi-3-oyun",
    platform: ["playstation", "pc"],
    category: "combo-paketler",
    oldPrice: 2799,
    price: 1099,
    rating: 4.2,
    ratingCount: 260,
    stock: 18,
    blurb: "Futbol, basketbol ve yarış bir arada",
    description:
      "Futbol, basketbol ve yarış türlerinden birer oyunu bir araya getiren spor paketidir. " +
      "Paket içeriği sipariş öncesinde ürün sayfasında listelenir ve kampanya dönemine göre değişebilir. " +
      "Spor türünü toplu olarak denemek isteyenler için hazırlanmıştır.",
    tags: ["spor"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p28",
    title: "Indie Kombo Paketi — 6 Oyun",
    slug: "indie-kombo-paketi-6-oyun",
    platform: ["pc", "steam"],
    category: "combo-paketler",
    oldPrice: 1899,
    price: 549,
    rating: 4.5,
    ratingCount: 720,
    stock: 40,
    badge: "firsat",
    blurb: "Bağımsız yapımcılardan seçme altı oyun",
    description:
      "Bağımsız yapımcıların öne çıkan altı oyununu bir arada sunan pakettir. " +
      "Kısa sürede bitirilebilen yapımlardan uzun soluklu olanlara kadar farklı türlerden bir seçki içerir. " +
      "Oyunlar PC için Steam anahtarı olarak teslim edilir; liste kampanya dönemine göre değişebilir.",
    tags: ["indie"],
    warrantyMonths: 3,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p29",
    title: "Yarış Kombo Paketi — 4 Oyun",
    slug: "yaris-kombo-paketi-4-oyun",
    platform: ["pc", "xbox"],
    category: "combo-paketler",
    oldPrice: 3499,
    price: 1249,
    rating: 4.3,
    ratingCount: 310,
    stock: 12,
    blurb: "Simülasyon ve arcade yarış seçkisi",
    description:
      "Simülasyon ve arcade yarış oyunlarından oluşan dört oyunluk pakettir. " +
      "Farklı sürüş anlayışlarını tek pakette denemek isteyenler için hazırlanmıştır. " +
      "Oyunlar ayrı ayrı teslim edilir; güncel liste kampanya dönemine göre değişebilir.",
    tags: ["yaris"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p32",
    title: "Bulut Depolama 1 TB — 1 Yıl",
    slug: "bulut-depolama-1tb-1-yil",
    platform: ["pc"],
    category: "abonelikler",
    oldPrice: 1499,
    price: 649,
    rating: 4.4,
    ratingCount: 1180,
    stock: 90,
    blurb: "Yıllık plan · tüm cihazlarda senkron",
    description:
      "Dosyalarınızı çevrimiçi saklamanızı ve cihazlar arasında eşitlemenizi sağlayan 1 TB kapasiteli bulut depolama aboneliğidir. " +
      "Bilgisayar, telefon ve tarayıcı üzerinden erişilir; paylaşım bağlantılarıyla dosyaları başkalarına iletebilirsiniz. " +
      "Abonelik on iki ay boyunca geçerlidir.",
    tags: ["bulut"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p33",
    title: "Marvel's Spider-Man 2",
    slug: "marvels-spider-man-2",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2999,
    price: 749,
    rating: 4.8,
    ratingCount: 1840,
    stock: 14,
    blurb: "New York'ta iki örümcek adam",
    description:
      "Insomniac Games'in geliştirdiği Marvel's Spider-Man 2, 2023'te PlayStation 5 için çıkan tek oyunculu aksiyon-macera oyunudur. " +
      "Peter Parker ve Miles Morales arasında geçiş yaparak New York sokaklarında ağ atarak dolaşır, Kraven ve Venom'un yol açtığı olaylarla mücadele edersiniz. " +
      "Haritaya Queens ve Brooklyn bölgeleri de eklenmiştir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p34",
    title: "The Last of Us Part II Remastered",
    slug: "the-last-of-us-part-ii-remastered",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2499,
    price: 629,
    rating: 4.7,
    ratingCount: 2210,
    stock: 11,
    blurb: "Yenilenmiş sürüm, ek modlar dahil",
    description:
      "Naughty Dog'un The Last of Us Part II Remastered sürümü, 2020 tarihli oyunun PlayStation 5 için yenilenmiş halidir ve 2024'te çıkmıştır. " +
      "Ellie ile Abby'nin yollarının kesiştiği hikaye kampanyası, geliştirilmiş görüntü ve yükleme süreleriyle sunulur. " +
      "Sürüme ayrıca rastlantısal kurgulu hayatta kalma modu No Return ile tamamlanmamış bölüm taslakları eklenmiştir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p35",
    title: "Horizon Forbidden West",
    slug: "horizon-forbidden-west",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2299,
    price: 549,
    rating: 4.6,
    ratingCount: 1690,
    stock: 18,
    blurb: "Makine avcısı Aloy'un batı yolculuğu",
    description:
      "Guerrilla Games tarafından geliştirilen Horizon Forbidden West, 2022'de PlayStation için çıkan tek oyunculu açık dünya rol yapma oyunudur. " +
      "Uzak gelecekte, doğanın geri aldığı Amerika'nın batısında avcı Aloy'u yönetirsiniz. " +
      "Yay ve tuzaklarla makine yaratıkları avlar, dalış ve planörle harita üzerinde serbestçe hareket edersiniz. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p36",
    title: "Ghost of Tsushima Director's Cut",
    slug: "ghost-of-tsushima-directors-cut",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2699,
    price: 699,
    rating: 4.9,
    ratingCount: 2580,
    stock: 9,
    badge: "cok-satan",
    blurb: "Iki Adası genişlemesi dahil",
    description:
      "Sucker Punch Productions'ın geliştirdiği Ghost of Tsushima, 13. yüzyılda Moğol istilası altındaki Tsushima adasında geçen açık dünya aksiyon-macera oyunudur. " +
      "Samuray Jin Sakai olarak kılıç dövüşü ile gizlilik arasında seçim yaparak adayı geri almaya çalışırsınız. " +
      "Director's Cut sürümü, ana oyuna ek olarak Iki Adası genişlemesini içerir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p37",
    title: "Uncharted: Legacy of Thieves",
    slug: "uncharted-legacy-of-thieves",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 1799,
    price: 399,
    rating: 4.6,
    ratingCount: 1320,
    stock: 22,
    blurb: "İki oyun tek pakette",
    description:
      "Uncharted: Legacy of Thieves Collection, Naughty Dog imzalı iki aksiyon-macera oyununu bir arada sunar: Uncharted 4: A Thief's End ve Uncharted: The Lost Legacy. " +
      "PlayStation 5 için yenilenen derlemede tırmanma, çatışma ve bulmaca bölümleri hazine avı temalı hikayelerle iç içe ilerler. " +
      "Her iki oyun da tek oyunculu kampanya sunar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p38",
    title: "Gran Turismo 7",
    slug: "gran-turismo-7",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2399,
    price: 599,
    rating: 4.5,
    ratingCount: 1470,
    stock: 16,
    blurb: "Gerçekçi sürüş simülasyonu",
    description:
      "Polyphony Digital tarafından geliştirilen Gran Turismo 7, 2022'de PlayStation için çıkan yarış simülasyonudur. " +
      "GT Kafe menüleriyle ilerleyen tek oyunculu kampanyada araç toplar, lisans sınavlarını geçer ve gerçek ile kurgusal pistlerde yarışırsınız. " +
      "Araç ayarları, boya ve fotoğraf modunun yanında çevrimiçi yarış seçenekleri de bulunur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p39",
    title: "Ratchet & Clank: Rift Apart",
    slug: "ratchet-clank-rift-apart",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2199,
    price: 529,
    rating: 4.7,
    ratingCount: 980,
    stock: 13,
    blurb: "Boyutlar arası aksiyon-macera",
    description:
      "Insomniac Games'in geliştirdiği Ratchet & Clank: Rift Apart, 2021'de PlayStation 5 için çıkan tek oyunculu platform ve nişancı oyunudur. " +
      "Boyutlar arası yarıklar açıldığında Ratchet ve Clank ile yeni karakter Rivet arasında geçiş yaparak farklı gezegenleri dolaşırsınız. " +
      "Çeşitli silahlar, yükseltmeler ve hareketli bölüm tasarımları oynanışın temelini oluşturur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p40",
    title: "Demon's Souls",
    slug: "demons-souls",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2299,
    price: 579,
    rating: 4.6,
    ratingCount: 860,
    stock: 7,
    badge: "stok-az",
    blurb: "Klasiğin PS5 yeniden yapımı",
    description:
      "Demon's Souls, FromSoftware'in 2009 tarihli oyununun Bluepoint Games tarafından hazırlanan yeniden yapımıdır ve 2020'de PlayStation 5 ile birlikte çıkmıştır. " +
      "Lanetli Boletaria krallığında geçen aksiyon rol yapma oyunu, dikkatli dövüş ve zorlu boss karşılaşmalarıyla ilerler. " +
      "Görsel ve ses tasarımı baştan hazırlanmış, özgün oyunun yapısı korunmuştur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p41",
    title: "Returnal",
    slug: "returnal",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 1999,
    price: 449,
    rating: 4.3,
    ratingCount: 640,
    stock: 19,
    blurb: "Döngüye sıkışmış bilim kurgu",
    description:
      "Housemarque tarafından geliştirilen Returnal, 2021'de PlayStation 5 için çıkan üçüncü şahıs nişancı ve roguelike karışımı bir oyundur. " +
      "Atropos gezegenine düşen astronot Selene, her ölümünde aynı döngünün başına dönerek gezegenin sırlarını çözmeye çalışır. " +
      "Her denemede haritalar, silahlar ve güçlendirmeler yeniden şekillenir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p42",
    title: "Resident Evil 4",
    slug: "resident-evil-4",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2199,
    price: 599,
    rating: 4.8,
    ratingCount: 3120,
    stock: 12,
    badge: "cok-satan",
    blurb: "Efsanenin modern yeniden yapımı",
    description:
      "Capcom'un 2023'te yayımladığı Resident Evil 4, 2005 tarihli oyunun yeniden yapımıdır. " +
      "Ajan Leon S. " +
      "Kennedy, kaçırılan başkanın kızını aramak için Avrupa kırsalındaki tekinsiz bir köye gider. " +
      "Omuz üstü kamerayla ilerleyen tek oyunculu kampanyada nişancılık, bıçakla savunma ve sınırlı kaynak yönetimi öne çıkar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p43",
    title: "Resident Evil Village",
    slug: "resident-evil-village",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1899,
    price: 469,
    rating: 4.6,
    ratingCount: 1980,
    stock: 20,
    blurb: "Köyde geçen hayatta kalma korkusu",
    description:
      "Capcom imzalı Resident Evil Village, 2021'de çıkan ve Ethan Winters'ın kaçırılan kızı Rose'u aramak için ıssız bir Avrupa köyüne gitmesini anlatan bir hayatta kalma korku oyunudur. " +
      "Birinci şahıs bakış açısıyla oynanır; kaynak yönetimi, keşif ve dört lordun hüküm sürdüğü bölgelerdeki çatışmalar üzerine kuruludur. " +
      "Ana hikâye bitirildiğinde arcade tarzı Mercenaries modu erişime açılır. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p44",
    title: "Final Fantasy VII Rebirth",
    slug: "final-fantasy-vii-rebirth",
    platform: ["playstation"],
    category: "playstation",
    oldPrice: 2899,
    price: 829,
    rating: 4.7,
    ratingCount: 1150,
    stock: 8,
    badge: "stok-az",
    blurb: "Üçlemenin ikinci bölümü",
    description:
      "Square Enix'in geliştirdiği Final Fantasy VII Rebirth, 2024'te PlayStation 5 için çıkan ve yeniden yapım üçlemesinin ikinci halkasını oluşturan bir aksiyon rol yapma oyunudur. " +
      "Cloud ve ekibi Midgar'dan ayrıldıktan sonra gezegen genelinde geniş bölgeleri keşfeder, Shinra ve Sephiroth'un peşine düşer. " +
      "Gerçek zamanlı dövüş, karakterler arası ortak saldırılar ve tek oyunculu bir hikâye sunar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p45",
    title: "Mortal Kombat 1",
    slug: "mortal-kombat-1",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2499,
    price: 559,
    rating: 4.2,
    ratingCount: 890,
    stock: 17,
    blurb: "Yeniden başlayan dövüş serisi",
    description:
      "NetherRealm Studios tarafından geliştirilen Mortal Kombat 1, 2023'te yayımlanan ve Liu Kang'ın yeniden şekillendirdiği zaman çizgisinde geçen bir dövüş oyunudur. " +
      "Ana karakterin yanına seçilen Kameo dövüşçüleri, maç sırasında çağrılarak saldırılara ve kombolara destek verir. " +
      "Hikâye modunun yanı sıra tahta oyunu yapısındaki Invasions modu ve çevrimiçi karşılaşmalar bulunur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p46",
    title: "Street Fighter 6",
    slug: "street-fighter-6",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2399,
    price: 649,
    rating: 4.6,
    ratingCount: 1340,
    stock: 15,
    blurb: "Modern kontrol desteğiyle dövüş",
    description:
      "Capcom'un 2023'te çıkardığı Street Fighter 6, içeriğini üç bölüme ayıran bir dövüş oyunudur: klasik maçların yapıldığı Fighting Ground, kendi karakterinizle şehirde ilerlediğiniz tek oyunculu World Tour ve çevrimiçi buluşma alanı Battle Hub. " +
      "Drive Göstergesi, saldırı ve savunma hamlelerini besleyen ortak bir kaynak olarak çalışır; gösterge tükendiğinde karakter Burnout durumuna geçer. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p47",
    title: "Tekken 8",
    slug: "tekken-8",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 2699,
    price: 779,
    rating: 4.7,
    ratingCount: 1620,
    stock: 10,
    blurb: "Mishima destanının devamı",
    description:
      "Bandai Namco'nun 2024'te yayımladığı Tekken 8, Unreal Engine 5 ile geliştirilen ve 32 karakterlik bir başlangıç kadrosuyla gelen 3B dövüş oyunudur. " +
      "Saldırgan oynamayı ödüllendiren Heat sistemi, devreye girdiğinde karakterlere ek hamleler ve blok üzerinden hasar imkânı tanır. " +
      "Jin Kazama ile Kazuya Mishima'nın çekişmesini işleyen hikâye modunun yanında platformlar arası çevrimiçi maçlar bulunur. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p48",
    title: "NBA 2K25",
    slug: "nba-2k25",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 3199,
    price: 899,
    rating: 4.0,
    ratingCount: 720,
    stock: 14,
    blurb: "Güncel kadrolarla basketbol",
    description:
      "Visual Concepts tarafından geliştirilen ve 2K tarafından yayımlanan NBA 2K25, serinin 2024 tarihli basketbol simülasyonudur. " +
      "ProPLAY teknolojisi, gerçek NBA maç görüntülerini oyun içi animasyonlara dönüştürerek oyuncu hareketlerini aktarır. " +
      "Kendi basketbolcunuzu geliştirdiğiniz MyCAREER, kart toplama odaklı MyTEAM, takım yönetimine dayalı MyNBA ve WNBA'e ayrılan The W modları yer alır. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p49",
    title: "Sifu",
    slug: "sifu",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1299,
    price: 289,
    rating: 4.5,
    ratingCount: 1080,
    stock: 26,
    blurb: "Yaşlandıkça güçlenen dövüş sanatı",
    description:
      "Sloclap'in geliştirdiği Sifu, ilk kez 2022'de çıkan ve kung fu dövüşleri üzerine kurulu tek oyunculu bir aksiyon oyunudur. " +
      "Öldüğünüzde karakter bir tılsım sayesinde ayağa kalkar ama yaşlanır; artan yaş vuruşları güçlendirirken dayanıklılığı azaltır. " +
      "Zamanlama ve savuşturma odaklı yakın dövüşe dayanan yapım Türkçe metin desteği içerir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p50",
    title: "A Way Out",
    slug: "a-way-out",
    platform: ["playstation", "pc", "ea"],
    category: "playstation",
    oldPrice: 1099,
    price: 249,
    rating: 4.6,
    ratingCount: 1420,
    stock: 24,
    blurb: "Zorunlu iki kişilik kaçış hikâyesi",
    description:
      "Hazelight Studios'un geliştirip Electronic Arts'ın yayımladığı A Way Out, 2018'de çıkan ve yalnızca iki kişiyle oynanan bir ortak macera oyunudur. " +
      "Hapishaneden kaçmaya çalışan Leo ve Vincent'ı yöneten oyuncular, bölünmüş ekranda ya da çevrimiçi olarak aynı anda ilerler. " +
      "Tek başına oynanabilen bir mod yoktur; oyuna sahip olan kişi bir arkadaşını çevrimiçi oturuma davet edebilir. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p51",
    title: "Days Gone",
    slug: "days-gone",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1499,
    price: 299,
    rating: 4.3,
    ratingCount: 1760,
    stock: 29,
    blurb: "Motosikletli hayatta kalma",
    description:
      "Bend Studio'nun geliştirdiği Days Gone, 2019'da PlayStation 4 için çıkan, 2021'de PC'ye gelen açık dünya aksiyon-macera oyunudur. " +
      "Salgın sonrası Oregon'da geçen hikâyede, ödül avcısı Deacon St. " +
      "John motosikletiyle bölgeyi dolaşır. " +
      "Yüzlerce Freaker'ın bir arada saldırdığı sürüler oynanışın merkezinde yer alır; oyun tek oyunculudur ve Türkçe metin desteği sunar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 2 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p52",
    title: "Detroit: Become Human",
    slug: "detroit-become-human",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1399,
    price: 329,
    rating: 4.8,
    ratingCount: 2940,
    stock: 21,
    blurb: "Seçimlerin belirlediği android draması",
    description:
      "Quantic Dream'in geliştirdiği Detroit: Become Human, 2018'de PlayStation 4 için çıkan ve 2038 yılının Detroit'inde geçen interaktif bir hikâye oyunudur. " +
      "Oyuncu; dedektif Connor, ev androidi Kara ve Markus adlı üç karakteri sırayla yönetir. " +
      "Diyalog seçimleri ve anlık kararlar olayların akışını değiştirerek farklı sonlara götürür; tek oyunculu yapım Türkçe metin desteği sunar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 0 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p53",
    title: "Death Stranding Director's Cut",
    slug: "death-stranding-directors-cut",
    platform: ["playstation", "pc"],
    category: "playstation",
    oldPrice: 1999,
    price: 449,
    rating: 4.4,
    ratingCount: 1230,
    stock: 18,
    blurb: "Kargo taşıyıcısının yolculuğu",
    description:
      "Kojima Productions imzalı Death Stranding ilk kez 2019'da çıktı; Director's Cut sürümü 2021'de PlayStation 5'e, 2022'de PC'ye geldi. " +
      "Kurye Sam Bridges olarak parçalanmış Amerika'da izole yerleşimlere kargo taşır, zorlu araziyi aşarken BT adlı görünmez varlıklardan kaçınırsınız. " +
      "Ana oyuna ek oynanış içerikleri getiren bu sürüm Türkçe metin desteği sunar. " +
      "Teslimat, sipariş onayından sonra paylaşımlı hesap bilgileriyle yapılır.",
    sharing: { max: 3, used: 1 },
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p84",
    title: "Windows 10 Pro Lisans",
    slug: "windows-10-pro-lisans",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 999,
    price: 229,
    rating: 4.5,
    ratingCount: 6420,
    stock: 200,
    blurb: "Ömür boyu geçerli dijital lisans",
    description:
      "Windows 10 Pro, hâlâ Windows 11 donanım gereksinimlerini karşılamayan bilgisayarlar için tercih edilen profesyonel sürümdür. " +
      "BitLocker, Uzak Masaüstü, Grup İlkesi yönetimi ve etki alanı desteği gibi Pro'ya özel özellikleri kapsar. " +
      "Dijital lisans olarak teslim edilir ve tek bilgisayarda etkinleştirilir.",
    tags: ["windows"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p85",
    title: "Microsoft Office 2019 Pro Plus",
    slug: "microsoft-office-2019-pro-plus",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 1899,
    price: 379,
    rating: 4.4,
    ratingCount: 3210,
    stock: 150,
    blurb: "Kalıcı sürüm, tek bilgisayar",
    description:
      "Microsoft Office 2019 Professional Plus, abonelik gerektirmeyen kalıcı lisanslı ofis paketidir. " +
      "Word, Excel, PowerPoint, Outlook ve OneNote gibi masaüstü uygulamalarını kapsar. " +
      "Daha eski donanımlarda çalışması gereken bilgisayarlar için tercih edilir; lisans tek bilgisayarda etkinleştirilir.",
    tags: ["office"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p86",
    title: "Microsoft 365 Kişisel — 1 Yıl",
    slug: "microsoft-365-kisisel-1-yil",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 1499,
    price: 649,
    rating: 4.5,
    ratingCount: 1840,
    stock: 120,
    blurb: "Bulut depolama dahil yıllık plan",
    description:
      "Microsoft 365 Kişisel, yıllık abonelik esasına dayanan ofis paketidir. " +
      "Word, Excel, PowerPoint ve Outlook uygulamalarının her zaman güncel sürümlerini tek kullanıcı için sunar ve 1 TB OneDrive bulut depolama alanı içerir. " +
      "Uygulamalar bilgisayar, tablet ve telefonda kullanılabilir.",
    tags: ["office"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p87",
    title: "Malwarebytes Premium — 1 Yıl",
    slug: "malwarebytes-premium-1-yil",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 799,
    price: 239,
    rating: 4.3,
    ratingCount: 1120,
    stock: 180,
    blurb: "Zararlı yazılım koruması",
    description:
      "Malwarebytes Premium, zararlı yazılım ve fidye yazılımlarına karşı gerçek zamanlı koruma sağlayan bir güvenlik yazılımıdır. " +
      "Tarama motoru, klasik antivirüslerin gözden kaçırabildiği reklam yazılımı ve istenmeyen program türlerine de odaklanır. " +
      "Bir yıllık abonelik olarak teslim edilir.",
    tags: ["antivirus"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p88",
    title: "Internet Download Manager Lisans",
    slug: "internet-download-manager-lisans",
    platform: ["pc"],
    category: "dijital-yazilim",
    oldPrice: 599,
    price: 179,
    rating: 4.6,
    ratingCount: 2740,
    stock: 220,
    blurb: "Ömür boyu tek kullanıcı lisansı",
    description:
      "Internet Download Manager, indirmeleri parçalara bölerek hızlandıran ve kesilen indirmeleri kaldığı yerden sürdüren bir indirme yöneticisidir. " +
      "Yaygın tarayıcılarla eklenti üzerinden bütünleşir, indirme sırasını ve zamanlamasını yönetmenize izin verir. " +
      "Tek kullanıcı için ömür boyu lisans olarak sunulur.",
    tags: ["arac"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p98",
    title: "PlayStation Plus Essential — 12 Ay",
    slug: "playstation-plus-essential-12-ay",
    platform: ["playstation"],
    category: "abonelikler",
    oldPrice: 2699,
    price: 2249,
    rating: 4.5,
    ratingCount: 3140,
    stock: 60,
    blurb: "Çevrimiçi oyun ve aylık oyunlar",
    description:
      "PlayStation Plus Essential, serinin temel basamağıdır. " +
      "Çevrimiçi çok oyunculu erişim, her ay değişen ve kütüphanenize eklenen oyunlar, bulut kayıt alanı ve abonelere özel mağaza indirimleri sunar. " +
      "Bu ürün on iki aylık süre için geçerlidir.",
    tags: ["ps-plus"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p99",
    title: "PlayStation Plus Extra — 12 Ay",
    slug: "playstation-plus-extra-12-ay",
    platform: ["playstation"],
    category: "abonelikler",
    oldPrice: 4299,
    price: 3599,
    rating: 4.6,
    ratingCount: 1880,
    stock: 45,
    blurb: "Oyun kataloğu erişimi dahil",
    description:
      "PlayStation Plus Extra, Essential'daki tüm hakların üzerine yüzlerce PS4 ve PS5 oyunundan oluşan Oyun Kataloğu erişimini ekler. " +
      "Katalogdaki oyunlar abonelik sürdüğü sürece indirilip oynanabilir ve içerik zaman içinde değişir. " +
      "Bu ürün on iki aylık süre için geçerlidir.",
    tags: ["ps-plus"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p100",
    title: "Xbox Game Pass PC — 3 Ay",
    slug: "xbox-game-pass-pc-3-ay",
    platform: ["pc", "microsoft-store"],
    category: "abonelikler",
    oldPrice: 1299,
    price: 899,
    rating: 4.7,
    ratingCount: 2360,
    stock: 80,
    blurb: "PC oyun kataloğuna sınırsız erişim",
    description:
      "PC Game Pass, yalnızca Windows bilgisayarlar için sunulan oyun kataloğu aboneliğidir. " +
      "Katalogdaki oyunlar Xbox uygulaması üzerinden kurulur ve abonelik sürdüğü sürece ek ücret olmadan oynanır. " +
      "Bu ürün üç aylık süre için geçerlidir.",
    tags: ["game-pass"],
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p101",
    title: "Bulut Depolama 2 TB — 1 Yıl",
    slug: "bulut-depolama-2-tb-1-yil",
    platform: ["pc"],
    category: "abonelikler",
    oldPrice: 2299,
    price: 999,
    rating: 4.4,
    ratingCount: 940,
    stock: 70,
    blurb: "Tüm cihazlarda senkron",
    description:
      "2 TB kapasiteli yıllık bulut depolama aboneliğidir. " +
      "Fotoğraf arşivi, yedek ve büyük proje dosyaları gibi geniş alan gerektiren kullanımlar için 1 TB planın üst basamağıdır. " +
      "Dosyalar tüm cihazlarda eşitlenir ve tarayıcı üzerinden de erişilebilir.",
    tags: ["bulut"],
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p104",
    title: "Hafta Sonu Fırsat Paketi",
    slug: "hafta-sonu-firsat-paketi",
    platform: ["pc", "steam"],
    category: "firsat-paketleri",
    oldPrice: 1299,
    price: 349,
    rating: 4.2,
    ratingCount: 720,
    stock: 40,
    badge: "firsat",
    blurb: "Hafta sonuna özel seçki",
    description:
      "Yalnızca hafta sonu boyunca geçerli olan indirimli ürün seçkisidir. " +
      "İçerik cuma günü yayınlanır ve pazar gecesi sona erer. " +
      "Paketteki ürünler sipariş öncesinde ürün sayfasında tek tek listelenir.",
    warrantyMonths: 1,
    delivery: "Anında teslimat",
  },
  {
    id: "p105",
    title: "Ay Sonu İndirim Paketi",
    slug: "ay-sonu-indirim-paketi",
    platform: ["pc", "steam"],
    category: "firsat-paketleri",
    oldPrice: 1899,
    price: 549,
    rating: 4.1,
    ratingCount: 510,
    stock: 25,
    badge: "firsat",
    blurb: "Ay boyunca biriken fırsatlar",
    description:
      "Ay boyunca biriken indirimli ürünlerin ayın son günlerinde bir araya getirildiği pakettir. " +
      "Genellikle diğer fırsat paketlerinden daha geniş bir ürün listesi içerir. " +
      "Kampanya ay sonunda sona erer ve içerik her ay yeniden belirlenir.",
    warrantyMonths: 1,
    delivery: "Anında teslimat",
  },
  {
    id: "p106",
    title: "Strateji Kombo Paketi — 4 Oyun",
    slug: "strateji-kombo-paketi-4-oyun",
    platform: ["pc", "steam"],
    category: "combo-paketler",
    oldPrice: 3799,
    price: 1349,
    rating: 4.4,
    ratingCount: 290,
    stock: 16,
    blurb: "Sıra tabanlı ve gerçek zamanlı strateji",
    description:
      "Sıra tabanlı ve gerçek zamanlı strateji türünden seçilmiş dört oyunu bir arada sunan pakettir. " +
      "Uzun oturumlara uygun, tekrar oynanabilirliği yüksek yapımlardan oluşur. " +
      "Oyunlar PC için Steam anahtarı olarak iletilir; liste kampanya dönemine göre değişebilir.",
    tags: ["strateji"],
    warrantyMonths: 3,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p107",
    title: "Korku Kombo Paketi — 5 Oyun",
    slug: "korku-kombo-paketi-5-oyun",
    platform: ["pc", "steam"],
    category: "combo-paketler",
    oldPrice: 2999,
    price: 1099,
    rating: 4.5,
    ratingCount: 340,
    stock: 22,
    blurb: "Beş korku oyunu bir arada",
    description:
      "Korku türünden seçilmiş beş oyunu bir araya getiren pakettir. " +
      "Tek oyunculu gerilim yapımlarının yanında arkadaşlarla oynanabilen kooperatif başlıklar da yer alabilir. " +
      "Güncel oyun listesi ürün sayfasında belirtilir ve kampanya dönemine göre değişebilir.",
    tags: ["korku"],
    warrantyMonths: 3,
    delivery: "Anında key teslimatı",
  },
];

export const PRODUCTS: Product[] = seeds.map((s) => ({
  ...s,
  image: s.image ?? `/art/${s.slug}.svg`,
  discount: discountPercent(s.oldPrice, s.price),
}));

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

/**
 * Vitrin seçkileri.
 *
 * Adetler 5'in katı tutuluyor — ana sayfa gridi xl'de 5 kolon,
 * eksik kalan satır seyrek görünüyor.
 */
export const bestSellers = () =>
  PRODUCTS.filter((p) => p.badge === "cok-satan" || p.ratingCount > 2000).slice(0, 10);

export const newReleases = () =>
  PRODUCTS.filter((p) => p.badge === "yeni" || p.badge === "on-siparis")
    .concat(PRODUCTS.filter((p) => p.badge === undefined))
    .slice(0, 10);

export const byCategory = (category: Product["category"]) =>
  PRODUCTS.filter((p) => p.category === category);

export const digitalProducts = () =>
  PRODUCTS.filter(
    (p) => p.category === "dijital-yazilim" || p.category === "abonelikler",
  ).slice(0, 10);
