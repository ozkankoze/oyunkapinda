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
    id: "p03",
    title: "Cyberpunk 2077 Ultimate",
    slug: "cyberpunk-2077-ultimate",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 2199,
    price: 879,
    rating: 4.5,
    ratingCount: 2077,
    stock: 40,
    blurb: "Phantom Liberty genişlemesi dahil",
    description:
      "CD PROJEKT RED'in geliştirdiği Cyberpunk 2077, 2020'de çıkan ve Night City'de geçen açık dünya aksiyon rol yapma oyunudur. " +
      "Paralı asker V olarak karakterinizi silah, hackleme ve beden modifikasyonu dallarında geliştirir, seçimlerinize göre dallanan bir hikâye izlersiniz. " +
      "Ultimate Edition; ana oyunu, yayımlanan güncellemeleri ve Dogtown'da geçen Phantom Liberty genişlemesini bir arada sunar; Türkçe metin desteği mevcuttur. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p04",
    title: "Red Dead Redemption 2",
    slug: "red-dead-redemption-2",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1799,
    price: 719,
    rating: 4.9,
    ratingCount: 4210,
    stock: 18,
    badge: "cok-satan",
    blurb: "Vahşi Batı'nın en iyi anlatısı",
    description:
      "Rockstar Games'in geliştirdiği Red Dead Redemption 2, 2018'de konsollarda, 2019'da PC'de çıkan açık dünya aksiyon-macera oyunudur. 1899 yılının Amerika'sında geçen hikâyede, Van der Linde çetesinin üyesi Arthur Morgan'ı yönetirsiniz. " +
      "Avlanma, kamp yönetimi ve kararlara göre değişen onur sistemi oynanışı şekillendirir; paket ayrıca çok oyunculu Red Dead Online bölümünü içerir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    id: "p06",
    title: "Minecraft Java & Bedrock",
    slug: "minecraft-java-bedrock",
    platform: ["pc", "microsoft-store"],
    category: "pc-oyunlari",
    oldPrice: 999,
    price: 449,
    rating: 4.7,
    ratingCount: 5620,
    stock: 55,
    blurb: "İki sürüm tek pakette",
    description:
      "Mojang Studios imzalı Minecraft, blok temelli dünyasında inşa etme ve hayatta kalma üzerine kurulu bir sanal alan oyunudur. " +
      "Bu paket, PC için Java ve Bedrock sürümlerinin ikisini birden tek satın almada sunar. " +
      "Hayatta kalma ve yaratıcı modlarda tek başınıza oynayabilir, arkadaşlarınızla aynı dünyada çok oyunculu oturumlar kurabilirsiniz. " +
      "Ürün, sipariş onayından sonra Microsoft hesabınızda kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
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
    id: "p10",
    title: "Elden Ring Shadow of the Erdtree",
    slug: "elden-ring-shadow-of-the-erdtree",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 2599,
    price: 1299,
    rating: 4.8,
    ratingCount: 2340,
    stock: 14,
    blurb: "Ana oyun + genişleme paketi",
    description:
      "FromSoftware'in geliştirdiği Elden Ring, 2022'de çıkan ve Lands Between adlı açık dünyada geçen aksiyon rol yapma oyunudur. " +
      "Serbest keşif, sınıf ve büyü seçimleriyle şekillenen karakter gelişimi ile zorlu patron savaşları temel unsurlardır. 2024'te yayımlanan Shadow of the Erdtree genişlemesi Gölge Diyarı'nda yeni bölgeler, silahlar ve patronlar ekler; oynamak için ana oyunda belirli bir ilerleme gerekir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p11",
    title: "Baldur's Gate 3",
    slug: "baldurs-gate-3",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 2299,
    price: 1449,
    rating: 4.9,
    ratingCount: 3890,
    stock: 8,
    badge: "cok-satan",
    blurb: "Yılın oyunu ödüllü rol yapma",
    description:
      "Larian Studios'un geliştirdiği Baldur's Gate 3, 2023'te çıkan ve Dungeons & Dragons'ın beşinci baskı kurallarını temel alan bir rol yapma oyunudur. " +
      "Faerûn'da geçen hikâyede kendi karakterinizi yaratır ya da hazır köken karakterlerden birini seçer, sıra tabanlı çatışmalarda partinizi yönetirsiniz. " +
      "Dört kişiye kadar çevrimiçi ve bölünmüş ekran ortak oyun desteklenir; oyun Türkçe metin desteği içerir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    id: "p13",
    title: "Steam Random Key — Premium",
    slug: "steam-random-key-premium",
    platform: ["steam"],
    category: "random-key",
    oldPrice: 349,
    price: 129,
    rating: 4.0,
    ratingCount: 6100,
    stock: 999,
    badge: "firsat",
    blurb: "Minimum 200 ₺ değerinde oyun garantisi",
    description:
      "Premium seviye Steam rastgele anahtar paketidir. " +
      "Havuzdaki oyunlar arasından rastgele bir anahtar iletilir ve gelen oyunun Steam mağaza değerinin en az 200 ₺ olacağı taahhüt edilir. " +
      "Hangi oyunun geleceği baştan bilinmediği için paket sürpriz esasına dayanır.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p14",
    title: "Steam Random Key — Efsane",
    slug: "steam-random-key-efsane",
    platform: ["steam"],
    category: "random-key",
    oldPrice: 899,
    price: 399,
    rating: 4.2,
    ratingCount: 2410,
    stock: 999,
    blurb: "AAA çıkma ihtimali yüksek paket",
    description:
      "Efsane seviye, rastgele anahtar paketlerinin en üst basamağıdır. " +
      "Havuz büyük bütçeli yapımların ağırlıkta olduğu oyunlardan oluşur ve bu havuzdan rastgele seçilen bir Steam anahtarı iletilir. " +
      "Yine sürpriz esaslıdır; belirli bir oyunun geleceği garanti edilmez.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p21",
    title: "Steam Cüzdan Kodu 500 ₺",
    slug: "steam-cuzdan-kodu-500",
    platform: ["steam"],
    category: "epin",
    oldPrice: null,
    price: 519,
    rating: 4.9,
    ratingCount: 12400,
    stock: 999,
    blurb: "Resmî bakiye kodu · anında teslim",
    description:
      "Steam cüzdanınıza 500 ₺ bakiye ekleyen resmî koddur. " +
      "Bakiye hesabınızda süresiz kalır; oyun, indirilebilir içerik ve oyun içi alımlarda dilediğiniz zaman kullanılabilir. " +
      "Kod, Türkiye bölgesindeki Steam hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p22",
    title: "PlayStation Store 250 ₺",
    slug: "playstation-store-250",
    platform: ["playstation"],
    category: "epin",
    oldPrice: null,
    price: 262,
    rating: 4.8,
    ratingCount: 7300,
    stock: 999,
    blurb: "TR bölgesi hediye kartı",
    description:
      "PlayStation Store'da 250 ₺ değerinde harcama hakkı tanımlayan hediye kartıdır. " +
      "Bakiyeyle oyun, ek içerik ve abonelik satın alınabilir. " +
      "Kod, Türkiye bölgesindeki PlayStation Network hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    id: "p25",
    title: "It Takes Two",
    slug: "it-takes-two",
    platform: ["pc", "ea", "steam"],
    category: "pc-oyunlari",
    oldPrice: 1099,
    price: 329,
    rating: 4.8,
    ratingCount: 4420,
    stock: 24,
    badge: "yeni",
    blurb: "İki kişilik kooperatif macera",
    description:
      "Hazelight Studios tarafından geliştirilen ve Electronic Arts tarafından yayımlanan It Takes Two, 2021 çıkışlı bir aksiyon macera oyunudur. " +
      "Yalnızca iki kişilik ortak oynanış için tasarlanmıştır; bölünmüş ekranda ya da çevrimiçi olarak oynanır. " +
      "Oyuncular, oyuncak bebeklere dönüşen Cody ve May'i yöneterek her bölümde değişen mekanikler ve birlikte çözülen bulmacalarla ilerler. " +
      "Ürün, sipariş onayından sonra EA App üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p26",
    title: "Forza Horizon 5 Premium",
    slug: "forza-horizon-5-premium",
    platform: ["xbox", "pc", "microsoft-store"],
    category: "pc-oyunlari",
    oldPrice: 2299,
    price: 599,
    rating: 4.7,
    ratingCount: 3310,
    stock: 17,
    blurb: "Tüm genişlemeler dahil",
    description:
      "Playground Games imzalı Forza Horizon 5, Meksika'nın farklı coğrafyalarında geçen açık dünya bir yarış oyunudur. " +
      "Yüzlerce aracı kullanabilir, serbest sürüş yapabilir ve çevrimiçi etkinliklerde diğer sürücülerle buluşabilirsiniz. " +
      "Premium Edition; Hot Wheels ile Rally Adventure genişlemelerini, Car Pass'i, VIP üyeliğini ve Welcome Pack içeriğini kapsar, oyun Türkçe dil desteği sunar. " +
      "Ürün, sipariş onayından sonra Microsoft Store üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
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
    warrantyMonths: 3,
    delivery: "Anında teslimat",
  },
  {
    id: "p30",
    title: "Steam Cüzdan Kodu 1.000 ₺",
    slug: "steam-cuzdan-kodu-1000",
    platform: ["steam"],
    category: "epin",
    oldPrice: null,
    price: 1029,
    rating: 4.9,
    ratingCount: 9800,
    stock: 999,
    blurb: "Resmî bakiye kodu · anında teslim",
    description:
      "Steam cüzdanınıza 1.000 ₺ bakiye ekleyen resmî koddur. " +
      "Büyük bütçeli yapımları ya da birden fazla oyunu tek seferde almak için tercih edilir. " +
      "Kod, Türkiye bölgesindeki Steam hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p31",
    title: "Xbox Hediye Kartı 500 ₺",
    slug: "xbox-hediye-karti-500",
    platform: ["xbox", "microsoft-store"],
    category: "epin",
    oldPrice: null,
    price: 524,
    rating: 4.7,
    ratingCount: 4100,
    stock: 999,
    blurb: "TR bölgesi hediye kartı",
    description:
      "Microsoft ve Xbox mağazalarında 500 ₺ değerinde harcama hakkı tanımlayan hediye kartıdır. " +
      "Konsol ve PC tarafındaki alımlarda aynı bakiye kullanılabilir. " +
      "Kod, Türkiye bölgesindeki Microsoft hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    id: "p54",
    title: "The Witcher 3: Wild Hunt GOTY",
    slug: "the-witcher-3-wild-hunt-goty",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1299,
    price: 389,
    rating: 4.9,
    ratingCount: 6240,
    stock: 60,
    badge: "cok-satan",
    blurb: "İki büyük genişleme dahil",
    description:
      "CD PROJEKT RED'in geliştirdiği The Witcher 3: Wild Hunt, 2015'te çıkan ve canavar avcısı Rivialı Geralt'ı yöneteceğiniz açık dünya rol yapma oyunudur. " +
      "Yan görevler, kılıç ve iksir hazırlığına dayanan dövüş ile seçimlere göre dallanan hikâye öne çıkar. " +
      "Game of the Year sürümü ana oyunun yanında Hearts of Stone ve Blood and Wine genişlemelerini kapsar; Türkçe metin desteği sunar. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p55",
    title: "Sekiro: Shadows Die Twice",
    slug: "sekiro-shadows-die-twice",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1699,
    price: 599,
    rating: 4.8,
    ratingCount: 3410,
    stock: 34,
    blurb: "Tek kollu kurdun intikamı",
    description:
      "FromSoftware'in geliştirdiği Sekiro: Shadows Die Twice, 2019'da çıkan ve Sengoku dönemi Japonya'sında geçen tek oyunculu bir aksiyon-macera oyunudur. " +
      "Lordunu kurtarmaya çalışan şinobi Wolf olarak, savuşturma ve duruş kırma üzerine kurulu kılıç dövüşleriyle ilerlersiniz. " +
      "Protez kolun sunduğu araçlar keşif ve çatışmada farklı seçenekler açar, öldüğünüzde yerinde dirilme imkânı bulunur. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p56",
    title: "Dark Souls III",
    slug: "dark-souls-iii",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1499,
    price: 449,
    rating: 4.7,
    ratingCount: 2870,
    stock: 41,
    blurb: "Serinin son ana oyunu",
    description:
      "FromSoftware imzalı Dark Souls III, 2016 yılında Bandai Namco tarafından yayımlanan bir aksiyon rol yapma oyunudur. " +
      "Çöküşe sürüklenen Lothric diyarında ilerlerken zamanlama ve dayanıklılık yönetimine dayanan dövüşlerle, farklı silah ve büyü seçenekleriyle karşılaşırsınız. " +
      "Tek başına oynanabildiği gibi çevrimiçi olarak başka oyuncularla iş birliği yapmaya da imkân tanır. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p57",
    title: "Hollow Knight",
    slug: "hollow-knight",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 449,
    price: 169,
    rating: 4.9,
    ratingCount: 5120,
    stock: 99,
    blurb: "El çizimi metroidvania",
    description:
      "Team Cherry tarafından geliştirilen Hollow Knight, 2017 yılında çıkan ve el çizimi görsellere sahip bir aksiyon-macera oyunudur. " +
      "Hallownest adlı yıkılmış böcek krallığının yeraltı geçitlerini keşfeder, yeni yetenekler kazandıkça daha önce ulaşamadığınız bölgelere geçersiniz. " +
      "Tek oyunculu yapısıyla keşfe, dövüş becerisine ve harita çıkarmaya dayanır. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p58",
    title: "Stardew Valley",
    slug: "stardew-valley",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 379,
    price: 159,
    rating: 4.9,
    ratingCount: 7830,
    stock: 99,
    badge: "cok-satan",
    blurb: "Çiftlik kur, köyü canlandır",
    description:
      "ConcernedApe tarafından tek başına geliştirilen Stardew Valley, 2016 çıkışlı bir çiftlik ve kasaba yaşamı simülasyonudur. " +
      "Devraldığınız araziyi ekip biçer, madenleri keşfeder, balık tutar ve kasaba sakinleriyle ilişki kurarsınız. " +
      "Tek oyunculu oynanabildiği gibi çevrimiçi ve yerel kooperatif seçenekleri de sunar; oyun Türkçe dil desteğine sahiptir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p59",
    title: "Terraria",
    slug: "terraria",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 349,
    price: 139,
    rating: 4.8,
    ratingCount: 6910,
    stock: 99,
    blurb: "İki boyutlu kazma-inşa macerası",
    description:
      "Re-Logic tarafından geliştirilen Terraria, 2011 yılında çıkan iki boyutlu bir sandbox macera oyunudur. " +
      "Rastgele üretilen dünyaları kazar, malzeme toplayıp ekipman üretir, üsler inşa eder ve giderek güçlenen yaratıklarla dövüşürsünüz. " +
      "Tek başına oynanabildiği gibi çevrimiçi kooperatif ve oyuncular arası mücadele seçenekleri de bulunur. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p60",
    title: "Hades",
    slug: "hades",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 699,
    price: 249,
    rating: 4.9,
    ratingCount: 4380,
    stock: 72,
    blurb: "Yeraltından kaçış denemeleri",
    description:
      "Supergiant Games imzalı Hades, 2020 yılında çıkan ve Yunan mitolojisinden beslenen bir roguelike aksiyon oyunudur. " +
      "Yeraltı dünyasından kaçmaya çalışan Zagreus olarak her denemede farklı silahlar ve tanrı armağanlarıyla yeniden yola koyulursunuz. " +
      "Her ölüm hikâyeyi biraz daha ilerletir; oyun tek oyunculu bir yapıya sahiptir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p61",
    title: "Palworld",
    slug: "palworld",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 899,
    price: 429,
    rating: 4.4,
    ratingCount: 3260,
    stock: 45,
    badge: "yeni",
    blurb: "Yaratık toplama ve hayatta kalma",
    description:
      "Pocketpair tarafından geliştirilen Palworld, Pal adı verilen yaratıkları yakalayıp üretimde, inşada ve dövüşte kullandığınız açık dünya hayatta kalma oyunudur. " +
      "Üs kurar, kaynak toplar ve geniş bir haritayı keşfedersiniz. " +
      "Uzun süren erken erişim döneminin ardından 2026 yılında 1.0 sürümüne ulaştı; çevrimiçi kooperatif ve Türkçe dil desteği sunar. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p62",
    title: "Lethal Company",
    slug: "lethal-company",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 449,
    price: 199,
    rating: 4.6,
    ratingCount: 2910,
    stock: 88,
    blurb: "Arkadaşlarla hurda toplama korkusu",
    description:
      "Zeekerss tarafından geliştirilen Lethal Company, 2023 yılında yayımlanan kooperatif bir korku oyunudur. " +
      "Terk edilmiş uyduların sanayi tesislerine inip hurda toplar, topladıklarınızı Şirket için belirlenen kotaya yetiştirmeye çalışırsınız; ekipteki oyunculardan biri gemide kalıp telsizle yön verebilir. " +
      "Oyun Steam üzerinde hâlâ erken erişimde bulunuyor. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p63",
    title: "Phasmophobia",
    slug: "phasmophobia",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 499,
    price: 219,
    rating: 4.7,
    ratingCount: 3540,
    stock: 76,
    blurb: "Kooperatif hayalet avı",
    description:
      "Kinetic Games tarafından geliştirilen Phasmophobia, 2020 yılında çıkan ve dört kişiye kadar çevrimiçi kooperatif desteği sunan bir korku oyunudur. " +
      "EMF okuyucu, kamera ve ses kayıt cihazı gibi ekipmanlarla perili mekânları araştırır, hayaletin türünü belirlemek için kanıt toplarsınız. " +
      "Steam'de hâlâ erken erişimde olan oyun Türkçe dil desteğine sahiptir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p64",
    title: "Valheim",
    slug: "valheim",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 599,
    price: 239,
    rating: 4.7,
    ratingCount: 2680,
    stock: 64,
    blurb: "Viking temalı hayatta kalma",
    description:
      "Iron Gate tarafından geliştirilen Valheim, İskandinav mitolojisinden esinlenen bir hayatta kalma ve inşa oyunudur. " +
      "Prosedürel olarak üretilen dünyada barınak kurar, ekipman üretir ve her bölgenin efendisi konumundaki yaratıklarla dövüşürsünüz. 2021'de erken erişime açılan oyun hâlâ bu aşamada; on kişiye kadar kooperatif ve Türkçe dil desteği sunar. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p65",
    title: "Satisfactory",
    slug: "satisfactory",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1099,
    price: 449,
    rating: 4.8,
    ratingCount: 1920,
    stock: 38,
    blurb: "Birinci şahıs fabrika kurulumu",
    description:
      "Coffee Stain Studios tarafından geliştirilen Satisfactory, yabancı bir gezegende birinci şahıs bakış açısıyla fabrika kurduğunuz bir üretim ve otomasyon oyunudur. " +
      "Kaynakları çıkarır, bantlar ve makinelerle üretim hatları tasarlar, bu arada açık dünyayı keşfedersiniz. " +
      "Uzun bir erken erişim sürecinin ardından 2024 yılında 1.0 sürümüne ulaştı ve çevrimiçi kooperatif desteği sunuyor. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p66",
    title: "Cities: Skylines II",
    slug: "cities-skylines-ii",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1799,
    price: 629,
    rating: 4.0,
    ratingCount: 860,
    stock: 29,
    blurb: "Şehir kurma simülasyonu",
    description:
      "Colossal Order tarafından geliştirilip Paradox Interactive tarafından yayımlanan Cities: Skylines II, 2023 çıkışlı bir şehir kurma simülasyonudur. " +
      "Yol ağını planlar, altyapı ve hizmetleri yönetir, bütçeyi dengeleyerek küçük bir yerleşimi büyük bir metropole dönüştürürsünüz. " +
      "Ayrıntılı nüfus ve ekonomi simülasyonuna dayanan oyun tek oyunculu olarak oynanır. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p67",
    title: "Total War: WARHAMMER III",
    slug: "total-war-warhammer-iii",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1999,
    price: 699,
    rating: 4.3,
    ratingCount: 1140,
    stock: 26,
    blurb: "Strateji ve fantastik savaş",
    description:
      "Creative Assembly tarafından geliştirilip SEGA tarafından yayımlanan Total War: WARHAMMER III, 2022 yılında çıkan bir strateji oyunudur. " +
      "Warhammer Fantasy evreninde sıra tabanlı harita yönetimini gerçek zamanlı meydan savaşlarıyla birleştirir; her ırkın kendine özgü birlikleri ve mekanikleri vardır. " +
      "Kooperatif ve rekabetçi çok oyunculu modların yanı sıra Türkçe dil desteği de bulunur. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p68",
    title: "Sid Meier's Civilization VI",
    slug: "sid-meiers-civilization-vi",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1499,
    price: 379,
    rating: 4.6,
    ratingCount: 3080,
    stock: 52,
    blurb: "Sıra tabanlı medeniyet kurma",
    description:
      "Firaxis Games tarafından geliştirilip 2K tarafından yayımlanan Sid Meier's Civilization VI, 2016 çıkışlı sıra tabanlı bir strateji oyunudur. " +
      "Bir medeniyeti ilk çağlardan uzay çağına taşır; şehirlerinizi bölgelere ayırır, teknoloji ve kültür ağaçlarını ilerletir, diplomasi ya da savaş yoluyla zafere ulaşmaya çalışırsınız. " +
      "Tek oyunculu ve çok oyunculu modlar içerir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p69",
    title: "Subnautica",
    slug: "subnautica",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 799,
    price: 289,
    rating: 4.8,
    ratingCount: 4120,
    stock: 58,
    blurb: "Su altı keşif ve hayatta kalma",
    description:
      "Unknown Worlds tarafından geliştirilen Subnautica, 2018 yılında çıkan sualtı temalı bir hayatta kalma ve keşif oyunudur. " +
      "Uzay geminiz yabancı bir okyanus gezegenine düştükten sonra kaynak toplar, denizaltı ve üs inşa eder, derinlere indikçe artan tehlikelerle baş edersiniz. " +
      "Tek oyunculu yapıya sahip olan oyun Türkçe dil desteği sunar. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p70",
    title: "No Man's Sky",
    slug: "no-mans-sky",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1299,
    price: 479,
    rating: 4.5,
    ratingCount: 2740,
    stock: 44,
    blurb: "Prosedürel evren keşfi",
    description:
      "Hello Games tarafından geliştirilen No Man's Sky, 2016 yılında çıkan bir uzay keşif ve hayatta kalma oyunudur. " +
      "Prosedürel olarak üretilen gezegenlerde kaynak toplar, geminizi ve ekipmanınızı geliştirir, üs kurup evrenin merkezine doğru yol alırsınız. " +
      "Çıkışından bu yana çok sayıda ücretsiz güncelleme aldı; tek oyunculu ya da çevrimiçi çok oyunculu olarak oynanabilir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p71",
    title: "Dead by Daylight",
    slug: "dead-by-daylight",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 699,
    price: 269,
    rating: 4.2,
    ratingCount: 3910,
    stock: 67,
    blurb: "Dört kaçan, bir avcı",
    description:
      "Behaviour Interactive tarafından geliştirilen Dead by Daylight, 2016 yılında çıkan asimetrik bir çok oyunculu korku oyunudur. " +
      "Dört hayatta kalan jeneratörleri çalıştırıp alandan kaçmaya çalışırken, katil rolündeki oyuncu onları avlar. " +
      "Çok sayıda karakter ve yetenek kombinasyonu sunan oyun Türkçe dil desteğine sahiptir. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p72",
    title: "Metro Exodus",
    slug: "metro-exodus",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1199,
    price: 349,
    rating: 4.6,
    ratingCount: 1830,
    stock: 36,
    blurb: "Tren yolculuğuyla ilerleyen nişancı",
    description:
      "4A Games tarafından geliştirilen Metro Exodus, Deep Silver etiketiyle 2019'da çıkan tek oyunculu bir aksiyon oyunudur. " +
      "Nükleer savaş sonrası Rusya'da geçen hikâyede Artyom ve ekibi, Aurora adlı lokomotifle metro tünellerinden ayrılıp bir yıl süren bir yolculuğa çıkar. " +
      "Geniş açık alanlar, mevsim döngüsü ve sınırlı kaynaklarla silah üretimi oynanışın temelini oluşturur. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p73",
    title: "Dying Light 2: Stay Human",
    slug: "dying-light-2-stay-human",
    platform: ["pc", "steam"],
    category: "steam-key",
    oldPrice: 1699,
    price: 529,
    rating: 4.3,
    ratingCount: 1560,
    stock: 31,
    blurb: "Parkur ve gece avcıları",
    description:
      "Techland imzalı Dying Light 2 Stay Human, 2022'de çıkan ve salgın sonrası Villedor şehrinde geçen bir aksiyon rol yapma oyunudur. " +
      "Parkur temelli hareket ile yakın dövüş oynanışın merkezindedir; gece saatlerinde tehlike artar ve verdiğiniz kararlar şehrin farklı bölgelerinin kaderini belirler. " +
      "Kampanya dört oyuncuya kadar çevrimiçi ortak oynanışı ve Türkçe dil desteğini sunar. " +
      "Ürün kodu sipariş onayından sonra iletilir ve Steam kütüphanenize kalıcı olarak eklenir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p74",
    title: "Far Cry 6",
    slug: "far-cry-6",
    platform: ["pc", "ubisoft"],
    category: "pc-oyunlari",
    oldPrice: 1799,
    price: 399,
    rating: 4.1,
    ratingCount: 1420,
    stock: 28,
    blurb: "Yara adasında gerilla mücadelesi",
    description:
      "Ubisoft tarafından yayımlanan Far Cry 6, 2021'de çıkan birinci şahıs aksiyon macera oyunudur. " +
      "Diktatör Antón Castillo'nun yönettiği hayalî Karayip ülkesi Yara'da geçer ve gerilla direnişine katılan Dani Rojas'ı yönetirsiniz. " +
      "Geniş açık dünyada üslere baskın düzenleyebilir, doğaçlama silahlar ve yardımcı hayvanlarla kendi taktiklerinizi kurabilir, kampanyayı çevrimiçi ortak oynanışla da ilerletebilirsiniz. " +
      "Ürün, sipariş onayından sonra Ubisoft Connect üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p75",
    title: "Watch Dogs: Legion",
    slug: "watch-dogs-legion",
    platform: ["pc", "ubisoft"],
    category: "pc-oyunlari",
    oldPrice: 1599,
    price: 329,
    rating: 4.0,
    ratingCount: 1180,
    stock: 33,
    blurb: "Londra'da herkesi oynanabilir kılan hack",
    description:
      "Ubisoft Toronto tarafından geliştirilen Watch Dogs: Legion, 2020'de çıkan açık dünya aksiyon macera oyunudur. " +
      "Yakın geleceğin gözetim altındaki Londra'sında geçer ve DedSec direnişini yeniden kurmanız beklenir. " +
      "Oyunun öne çıkan özelliği, şehirdeki hemen her karakteri kadronuza katıp oynanabilir hale getirebilmenizdir; hackleme araçları, gizlilik seçenekleri ve çevrimiçi modlar bunu tamamlar. " +
      "Ürün, sipariş onayından sonra Ubisoft Connect üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p76",
    title: "Tom Clancy's Rainbow Six Siege",
    slug: "tom-clancys-rainbow-six-siege",
    platform: ["pc", "ubisoft"],
    category: "pc-oyunlari",
    oldPrice: 899,
    price: 259,
    rating: 4.4,
    ratingCount: 4260,
    stock: 55,
    blurb: "Taktiksel operatör nişancısı",
    description:
      "Ubisoft Montreal tarafından geliştirilen Tom Clancy's Rainbow Six Siege, 2015'te çıkan taktiksel birinci şahıs nişancı oyunudur. " +
      "Saldıran ve savunan ekiplerin karşı karşıya geldiği maçlarda her operatörün kendine özgü ekipmanı bulunur. " +
      "Duvarların ve zeminlerin yıkılabilir olması, keşif ile ekip iletişimini oynanışın merkezine taşır; oyun Türkçe dil desteği sunar. " +
      "Ürün, sipariş onayından sonra Ubisoft Connect üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p77",
    title: "Assassin's Creed Valhalla",
    slug: "assassins-creed-valhalla",
    platform: ["pc", "ubisoft"],
    category: "pc-oyunlari",
    oldPrice: 2199,
    price: 449,
    rating: 4.3,
    ratingCount: 2340,
    stock: 24,
    blurb: "Viking çağında açık dünya",
    description:
      "Ubisoft Montreal imzalı Assassin's Creed Valhalla, 2020'de çıkan tek oyunculu bir aksiyon rol yapma oyunudur. 9. yüzyılda geçen hikâyede, Norveç'ten İngiltere'ye yelken açan Viking şefi Eivor'u yönetirsiniz. " +
      "Akınlar düzenleyebilir, klanınızın yerleşkesini büyütebilir ve yetenek ağı üzerinden karakterinizi kendi oyun tarzınıza göre geliştirebilirsiniz. " +
      "Ürün, sipariş onayından sonra Ubisoft Connect üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p78",
    title: "The Sims 4 Deluxe",
    slug: "the-sims-4-deluxe",
    platform: ["pc", "ea"],
    category: "pc-oyunlari",
    oldPrice: 1499,
    price: 349,
    rating: 4.4,
    ratingCount: 3820,
    stock: 47,
    blurb: "Yaşam simülasyonu, ek paketlerle",
    description:
      "Maxis tarafından geliştirilen The Sims 4, karakter yaratma, ev kurma ve gündelik yaşamı yönlendirme üzerine kurulu tek oyunculu bir yaşam simülasyonudur. " +
      "Sim'lerinizin kişiliğini, ilişkilerini ve kariyerini siz belirlersiniz. " +
      "Deluxe sürüm, temel oyunun yanı sıra Life of the Party, Up All Night ve Awesome Animal Hats dijital içeriklerini ve oyunun dijital müzik albümünü kapsar. " +
      "Ürün, sipariş onayından sonra EA App üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p79",
    title: "Need for Speed Unbound",
    slug: "need-for-speed-unbound",
    platform: ["pc", "ea"],
    category: "pc-oyunlari",
    oldPrice: 1899,
    price: 399,
    rating: 4.1,
    ratingCount: 940,
    stock: 30,
    blurb: "Grafiti estetiğiyle sokak yarışı",
    description:
      "Criterion Games tarafından geliştirilen ve Electronic Arts tarafından yayımlanan Need for Speed Unbound, 2022 çıkışlı bir sokak yarışı oyunudur. " +
      "Lakeshore şehrinde geçen kampanyada araç toplayıp geliştirir, polis takiplerinden kaçarak yarış haftasına hazırlanırsınız. " +
      "Grafiti esintili çizgi film efektleri görsel tarzını belirler; tek oyunculu kariyerin yanında çevrimiçi çok oyunculu mod da bulunur. " +
      "Ürün, sipariş onayından sonra EA App üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p80",
    title: "Battlefield 2042",
    slug: "battlefield-2042",
    platform: ["pc", "ea"],
    category: "pc-oyunlari",
    oldPrice: 1999,
    price: 299,
    rating: 3.8,
    ratingCount: 760,
    stock: 35,
    blurb: "Geniş ölçekli çok oyunculu savaş",
    description:
      "DICE tarafından geliştirilen ve Electronic Arts tarafından yayımlanan Battlefield 2042, 2021'de çıkan çok oyunculu bir birinci şahıs nişancı oyunudur. " +
      "Yakın gelecekte geçen geniş haritalarda kara, hava ve deniz araçları bir arada kullanılır; PC'de maçlar 128 oyuncuya kadar çıkabilir. " +
      "Uzmanlık karakterleri, değişken hava koşulları ve birbirinden farklı oyun modları sunulur. " +
      "Ürün, sipariş onayından sonra EA App üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p81",
    title: "Halo: The Master Chief Collection",
    slug: "halo-the-master-chief-collection",
    platform: ["pc", "xbox", "microsoft-store"],
    category: "pc-oyunlari",
    oldPrice: 999,
    price: 289,
    rating: 4.7,
    ratingCount: 2180,
    stock: 42,
    blurb: "Altı Halo oyunu tek pakette",
    description:
      "343 Industries öncülüğünde hazırlanan Halo: The Master Chief Collection, serinin altı oyununu tek pakette bir araya getirir. " +
      "Halo: Reach, Halo: Combat Evolved Anniversary, Halo 2: Anniversary, Halo 3, Halo 3: ODST kampanyası ve Halo 4 koleksiyonda yer alır. " +
      "Kampanyalar tek başına veya ortak oynanışla bitirilebilir, çevrimiçi çok oyunculu modlar da dâhildir. " +
      "Ürün, sipariş onayından sonra Microsoft Store üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p82",
    title: "Sea of Thieves",
    slug: "sea-of-thieves",
    platform: ["pc", "xbox", "microsoft-store"],
    category: "pc-oyunlari",
    oldPrice: 1199,
    price: 319,
    rating: 4.4,
    ratingCount: 1670,
    stock: 39,
    blurb: "Arkadaşlarla korsanlık",
    description:
      "Rare tarafından geliştirilen ve Xbox Game Studios tarafından yayımlanan Sea of Thieves, paylaşımlı bir dünyada geçen korsan temalı aksiyon macera oyunudur. " +
      "Tek başınıza küçük bir tekneyle ya da mürettebatla büyük bir gemiyle denize açılır; yelken, dümen ve top kullanımını birlikte yönetirsiniz. " +
      "Hazine avları, deniz canavarları ve diğer oyuncularla karşılaşmalar deneyimin parçasıdır; Türkçe dil desteği bulunur. " +
      "Ürün, sipariş onayından sonra Microsoft Store üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
    delivery: "Anında teslimat",
  },
  {
    id: "p83",
    title: "Age of Empires IV",
    slug: "age-of-empires-iv",
    platform: ["pc", "microsoft-store"],
    category: "pc-oyunlari",
    oldPrice: 1399,
    price: 379,
    rating: 4.5,
    ratingCount: 1290,
    stock: 27,
    blurb: "Tarihî gerçek zamanlı strateji",
    description:
      "World's Edge ve Relic Entertainment tarafından geliştirilen Age of Empires IV, 2021'de çıkan gerçek zamanlı strateji oyunudur. " +
      "Orta Çağ'ı konu alan kampanyalarda tarihî seferleri takip eder, kaynak toplayıp şehrinizi ve ordunuzu kurarsınız. " +
      "Birbirinden farklı özelliklere sahip uygarlıklar, tek oyunculu maçlar ve çevrimiçi çok oyunculu karşılaşmalar sunulur; oyun Türkçe dil desteğine sahiptir. " +
      "Ürün, sipariş onayından sonra Microsoft Store üzerinde kullanılmak üzere teslim edilir.",
    warrantyMonths: 6,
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
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p89",
    title: "Steam Cüzdan Kodu 100 ₺",
    slug: "steam-cuzdan-kodu-100",
    platform: ["steam"],
    category: "epin",
    oldPrice: null,
    price: 105,
    rating: 4.9,
    ratingCount: 8900,
    stock: 999,
    blurb: "Resmî bakiye kodu",
    description:
      "Steam cüzdanınıza 100 ₺ bakiye ekleyen resmî koddur. " +
      "Bakiye; oyun, indirilebilir içerik ve oyun içi eşya alımlarında kullanılabilir. " +
      "Kod, Türkiye bölgesindeki Steam hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p90",
    title: "Steam Cüzdan Kodu 250 ₺",
    slug: "steam-cuzdan-kodu-250",
    platform: ["steam"],
    category: "epin",
    oldPrice: null,
    price: 259,
    rating: 4.9,
    ratingCount: 7420,
    stock: 999,
    blurb: "Resmî bakiye kodu",
    description:
      "Steam cüzdanınıza 250 ₺ bakiye ekleyen resmî koddur. " +
      "İndirim dönemlerinde birden fazla oyunu tek bakiyeyle almak isteyenler için uygun bir tutardır. " +
      "Kod, Türkiye bölgesindeki Steam hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p91",
    title: "PlayStation Store 500 ₺",
    slug: "playstation-store-500",
    platform: ["playstation"],
    category: "epin",
    oldPrice: null,
    price: 519,
    rating: 4.8,
    ratingCount: 5310,
    stock: 999,
    blurb: "TR bölgesi hediye kartı",
    description:
      "PlayStation Store'da 500 ₺ değerinde harcama hakkı tanımlayan hediye kartıdır. " +
      "Bakiye hesabınıza eklendikten sonra oyun, ek içerik ve abonelik alımlarında kullanılabilir. " +
      "Kod, Türkiye bölgesindeki PlayStation Network hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p92",
    title: "PlayStation Store 1.000 ₺",
    slug: "playstation-store-1000",
    platform: ["playstation"],
    category: "epin",
    oldPrice: null,
    price: 1035,
    rating: 4.8,
    ratingCount: 3980,
    stock: 999,
    blurb: "TR bölgesi hediye kartı",
    description:
      "PlayStation Store'da 1.000 ₺ değerinde harcama hakkı tanımlayan hediye kartıdır. " +
      "Yeni çıkan oyunlar ya da yıllık abonelik yenilemeleri için tercih edilen tutardır. " +
      "Kod, Türkiye bölgesindeki PlayStation Network hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p93",
    title: "Xbox Hediye Kartı 250 ₺",
    slug: "xbox-hediye-karti-250",
    platform: ["xbox", "microsoft-store"],
    category: "epin",
    oldPrice: null,
    price: 262,
    rating: 4.7,
    ratingCount: 2840,
    stock: 999,
    blurb: "TR bölgesi hediye kartı",
    description:
      "Microsoft ve Xbox mağazalarında 250 ₺ değerinde harcama hakkı tanımlayan hediye kartıdır. " +
      "Bakiyeyle oyun, ek içerik ve abonelik satın alınabilir. " +
      "Kod, Türkiye bölgesindeki Microsoft hesaplarında geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p94",
    title: "Riot Points 1.000 RP",
    slug: "riot-points-1000-rp",
    platform: ["pc"],
    category: "epin",
    oldPrice: null,
    price: 269,
    rating: 4.7,
    ratingCount: 9120,
    stock: 999,
    badge: "cok-satan",
    blurb: "League of Legends bakiyesi",
    description:
      "Riot Games hesabınıza 1.000 RP ekleyen koddur. " +
      "Riot Points; League of Legends ve Teamfight Tactics içinde şampiyon, kostüm ve dövüş bileti gibi içeriklerin alımında kullanılır. " +
      "Kod, Türkiye sunucusundaki hesaplarda geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p95",
    title: "Valorant 1.000 VP",
    slug: "valorant-1000-vp",
    platform: ["pc"],
    category: "epin",
    oldPrice: null,
    price: 279,
    rating: 4.7,
    ratingCount: 8640,
    stock: 999,
    blurb: "Valorant içi bakiye",
    description:
      "Valorant hesabınıza 1.000 VP ekleyen koddur. " +
      "Valorant Points; silah kostümleri, ajan açılımları ve dövüş bileti alımlarında kullanılır. " +
      "Bakiye hesabınıza tanımlandıktan sonra süresiz olarak kullanılabilir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p96",
    title: "PUBG Mobile 660 UC",
    slug: "pubg-mobile-660-uc",
    platform: ["pc"],
    category: "epin",
    oldPrice: null,
    price: 239,
    rating: 4.6,
    ratingCount: 6730,
    stock: 999,
    blurb: "Mobil oyun içi bakiye",
    description:
      "PUBG Mobile hesabınıza 660 UC ekleyen koddur. " +
      "UC; Royale Pass, sandık açılımları ve karakter ile silah kostümleri gibi oyun içi içeriklerin alımında kullanılır. " +
      "Yükleme, oyun içi kimlik numaranız üzerinden yapılır.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p97",
    title: "Roblox 800 Robux",
    slug: "roblox-800-robux",
    platform: ["pc"],
    category: "epin",
    oldPrice: null,
    price: 289,
    rating: 4.6,
    ratingCount: 7250,
    stock: 999,
    blurb: "Roblox içi bakiye",
    description:
      "Roblox hesabınıza 800 Robux ekleyen koddur. " +
      "Robux; avatar eşyaları, oyun içi geçiş hakları ve platformdaki deneyimlerde sunulan ek içeriklerin alımında kullanılır. " +
      "Bakiye hesabınıza tanımlandıktan sonra tüm Roblox deneyimlerinde geçerlidir.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    warrantyMonths: 12,
    delivery: "Anında teslimat",
  },
  {
    id: "p102",
    title: "Steam Random Key — Başlangıç",
    slug: "steam-random-key-baslangic",
    platform: ["steam"],
    category: "random-key",
    oldPrice: 149,
    price: 59,
    rating: 3.9,
    ratingCount: 4820,
    stock: 999,
    blurb: "Bütçe dostu sürpriz oyun",
    description:
      "Başlangıç seviyesi Steam rastgele anahtar paketidir. " +
      "Sipariş sonrası havuzdan rastgele seçilen bir oyunun Steam anahtarı iletilir; hangi oyunun çıkacağı önceden bilinmez. " +
      "Bütçe dostu bu seçenek, kütüphanesini düşük maliyetle genişletmek isteyenler için uygundur.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
  },
  {
    id: "p103",
    title: "Steam Random Key — Altın",
    slug: "steam-random-key-altin",
    platform: ["steam"],
    category: "random-key",
    oldPrice: 1499,
    price: 649,
    rating: 4.3,
    ratingCount: 1640,
    stock: 999,
    blurb: "Yüksek değerli oyun havuzu",
    description:
      "Altın seviye Steam rastgele anahtar paketidir. " +
      "Havuz, alt seviyelere göre daha yüksek mağaza değerine sahip oyunlardan oluşur; sipariş sonrası bu havuzdan rastgele seçilen bir Steam anahtarı iletilir. " +
      "Belirli bir oyun garantisi verilmez, seviye yalnızca havuzun değer aralığını tanımlar.",
    warrantyMonths: 0,
    delivery: "Anında key teslimatı",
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
    (p) => p.category === "dijital-yazilim" || p.category === "epin" || p.category === "abonelikler",
  ).slice(0, 10);
