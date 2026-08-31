import type { CampaignBannerData, Deal, HeroSlide } from "@/lib/types";
import { PRODUCTS } from "./products";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "h1",
    eyebrow: "Haftanın öne çıkanı",
    title: "Yeni sezon burada",
    subtitle:
      "Yeni çıkan oyunları liste fiyatının çok altında keşfet. Siparişin saniyeler içinde teslim edilir.",
    cta: { label: "Şimdi keşfet", href: "/kategori/playstation" },
    image: "/art/marvels-spider-man-2.svg",
    from: "#4338ca",
    to: "#0e7490",
  },
  {
    id: "h2",
    eyebrow: "Ön sipariş",
    title: "Çıkmadan senin olsun",
    subtitle:
      "Ön siparişte fiyatı bugünden kilitle, oyun çıktığı gün hesabına otomatik tanımlansın.",
    cta: { label: "Ön siparişleri gör", href: "/kategori/playstation?durum=on-siparis" },
    image: "/art/ea-sports-fc-27-on-siparis.svg",
    from: "#7c3aed",
    to: "#be185d",
  },
  {
    id: "h3",
    eyebrow: "Kombo paketler",
    title: "Bir al, beşini oyna",
    subtitle:
      "Seçilmiş oyun paketleriyle tek seferde kütüphaneni büyüt. Paket başına %55'e varan avantaj.",
    cta: { label: "Paketleri incele", href: "/kategori/combo-paketler" },
    image: "/art/rpg-kombo-paketi-5-oyun.svg",
    from: "#065f46",
    to: "#0e7490",
  },
];

export const CAMPAIGN_BANNERS: CampaignBannerData[] = [
  {
    id: "c1",
    title: "PlayStation indirimleri",
    subtitle: "Seçili PS4 & PS5 oyunlarında fırsat",
    href: "/kategori/playstation",
    image: "/art/god-of-war-ragnarok.svg",
    from: "#1e3a8a",
    to: "#4338ca",
  },
  {
    id: "c2",
    title: "Abonelik fırsatları",
    subtitle: "Game Pass, PS Plus ve daha fazlası",
    href: "/kategori/abonelikler",
    image: "/art/xbox-game-pass-ultimate-3-ay.svg",
    from: "#581c87",
    to: "#0369a1",
  },
  {
    id: "c3",
    title: "Haftanın fırsatları",
    subtitle: "Süre dolmadan yakala",
    href: "/kategori/firsat-paketleri",
    image: "/art/haftanin-firsat-paketi.svg",
    from: "#7c2d12",
    to: "#b45309",
  },
];

/**
 * Geri sayımlı fırsatlar.
 * endsAt değerleri sabit ISO tarihler yerine "şu andan itibaren N saat"
 * olarak üretilir; böylece demo her açıldığında canlı görünür.
 */
function hoursFromNow(h: number) {
  return new Date(Date.now() + h * 3600 * 1000).toISOString();
}

const dealSlugs = [
  "grand-theft-auto-v",
  "windows-11-pro-lisans",
  "assassins-creed-mirage",
  "xbox-game-pass-ultimate-3-ay",
];

export function getDeals(): Deal[] {
  const hours = [7, 19, 34, 52];
  const stocks = [
    { total: 80, sold: 63 },
    { total: 200, sold: 154 },
    { total: 60, sold: 39 },
    { total: 150, sold: 118 },
  ];
  return dealSlugs
    .map((slug, i) => {
      const product = PRODUCTS.find((p) => p.slug === slug);
      if (!product) return null;
      return {
        product,
        endsAt: hoursFromNow(hours[i]),
        totalStock: stocks[i].total,
        soldStock: stocks[i].sold,
      } satisfies Deal;
    })
    .filter((d): d is Deal => d !== null);
}

/** Duyuru barındaki dönen mesajlar */
export const ANNOUNCEMENTS = [
  { tag: "İNDİRİM", text: 'İlk siparişine özel "HOSGELDIN10" koduyla %10 indirim' },
  { tag: "TESLİMAT", text: "Otomatik teslimatlı ürünlerde ortalama teslim süresi 30 saniye" },
  { tag: "GARANTİ", text: "Hesap ürünlerinde 12 ay garanti — sorun olursa sormadan yeniliyoruz" },
  { tag: "DESTEK", text: "7/24 canlı destek, ortalama ilk yanıt süresi 12 dakika" },
];
