import type { Category, CategoryChip, Platform } from "@/lib/types";
import { PRODUCTS } from "@/data/products";

/**
 * Ana navigasyon kategorileri.
 *
 * Kapsam kararı: satış modeli hesap ağırlıklı olduğu için "PC Oyunları",
 * "Steam Key", "E-Pin" ve "Random Key" kategorileri kaldırıldı; bu
 * kategorilerdeki ürünler de katalogdan çıkarıldı.
 *
 * "Sosyal Medya" ve "Abonelikler" birbirinden bağımsız iki ayrı
 * kategoridir; ikisi de listede yer alır.
 *
 * `children` yalnızca ürün verisinde gerçekten karşılığı olan
 * kırılımları içerir — `tur` değerleri Product.tags ile, `durum`
 * değerleri Product.badge / discount / stock alanlarıyla eşleşir.
 * Karşılığı olmayan alt başlık (ör. PS4/PS5 ayrımı) eklenmez.
 */
export const CATEGORIES: Category[] = [
  {
    id: "playstation",
    label: "PlayStation",
    href: "/kategori/playstation",
    icon: "Gamepad2",
    description: "PS4 ve PS5 oyun hesapları",
    children: [
      { label: "Ön Siparişler", href: "/kategori/playstation?durum=on-siparis" },
      { label: "Çok Satanlar", href: "/kategori/playstation?durum=cok-satan" },
      { label: "İndirimdekiler", href: "/kategori/playstation?durum=indirimli" },
    ],
  },
  {
    id: "combo-paketler",
    label: "Kombo Paketler",
    href: "/kategori/combo-paketler",
    icon: "Gift",
    description: "Birden fazla oyunu indirimli tek pakette al",
    children: [
      { label: "RPG Paketleri", href: "/kategori/combo-paketler?tur=rpg" },
      { label: "FPS Paketleri", href: "/kategori/combo-paketler?tur=fps" },
      { label: "Spor Paketleri", href: "/kategori/combo-paketler?tur=spor" },
      { label: "Yarış Paketleri", href: "/kategori/combo-paketler?tur=yaris" },
      { label: "Strateji Paketleri", href: "/kategori/combo-paketler?tur=strateji" },
      { label: "Korku Paketleri", href: "/kategori/combo-paketler?tur=korku" },
      { label: "Indie Paketleri", href: "/kategori/combo-paketler?tur=indie" },
    ],
  },
  {
    id: "dijital-yazilim",
    label: "Dijital Yazılım",
    href: "/kategori/dijital-yazilim",
    icon: "MonitorCog",
    description: "Windows, Office, antivirüs lisansları",
    children: [
      { label: "Windows", href: "/kategori/dijital-yazilim?tur=windows" },
      { label: "Office", href: "/kategori/dijital-yazilim?tur=office" },
      { label: "Antivirüs", href: "/kategori/dijital-yazilim?tur=antivirus" },
      { label: "Yardımcı Araçlar", href: "/kategori/dijital-yazilim?tur=arac" },
    ],
  },
  {
    id: "abonelikler",
    label: "Abonelikler",
    href: "/kategori/abonelikler",
    icon: "Repeat",
    description: "Game Pass, PS Plus, VPN ve bulut abonelikleri",
    children: [
      { label: "PlayStation Plus", href: "/kategori/abonelikler?tur=ps-plus" },
      { label: "Game Pass", href: "/kategori/abonelikler?tur=game-pass" },
      { label: "VPN", href: "/kategori/abonelikler?tur=vpn" },
      { label: "Bulut Depolama", href: "/kategori/abonelikler?tur=bulut" },
    ],
  },
  {
    id: "firsat-paketleri",
    label: "Fırsat Paketleri",
    href: "/kategori/firsat-paketleri",
    icon: "Percent",
    description: "Haftalık yenilenen indirimli seçkiler",
  },
  {
    id: "sosyal-medya",
    label: "Sosyal Medya",
    href: "/kategori/sosyal-medya",
    icon: "Heart",
    description: "Sosyal medya ürünleri",
  },
];

export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id);

/** Kategorideki ürün sayısı — uydurma sayaç yok, katalogdan sayılır */
export const categoryCount = (id: string) =>
  PRODUCTS.filter((p) => p.category === id).length;

/**
 * Navigasyonun altındaki renkli kategori chipleri.
 * Hepsi var olan bir kategori sayfasına gider.
 */
export const CATEGORY_CHIPS: CategoryChip[] = [
  { id: "playstation", label: "PlayStation Oyunları", href: "/kategori/playstation", icon: "Gamepad", from: "#4338ca", to: "#7c3aed" },
  { id: "kombo", label: "Kombo Paketler", href: "/kategori/combo-paketler", icon: "Gift", from: "#1d4ed8", to: "#4f46e5" },
  { id: "yazilim", label: "Dijital Yazılım", href: "/kategori/dijital-yazilim", icon: "MonitorCog", from: "#be123c", to: "#e11d48" },
  { id: "abonelik", label: "Abonelikler", href: "/kategori/abonelikler", icon: "Repeat", from: "#7c3aed", to: "#a855f7" },
  { id: "firsat", label: "Fırsat Paketleri", href: "/kategori/firsat-paketleri", icon: "Percent", from: "#b45309", to: "#d97706" },
  { id: "sosyal-medya", label: "Sosyal Medya Ürünleri", href: "/kategori/sosyal-medya", icon: "Heart", from: "#9d174d", to: "#db2777" },
];

/**
 * Platform kırılımı.
 *
 * `count` katalogdan sayılır — elle girilen sayaç yok. Kataloğunda hiç
 * ürünü olmayan platform listeye girmez. Linkler /kategoriler sayfasına
 * platform filtresiyle gider; o sayfa filtreyi URL'den okur.
 */
const PLATFORM_META: { id: Platform["id"]; label: string; icon: string; accent: string }[] = [
  { id: "playstation", label: "PlayStation", icon: "Gamepad", accent: "#60a5fa" },
  { id: "pc", label: "PC", icon: "Monitor", accent: "#22d3ee" },
  { id: "steam", label: "Steam", icon: "KeyRound", accent: "#a78bfa" },
  { id: "xbox", label: "Xbox", icon: "Gamepad2", accent: "#34d399" },
  { id: "ea", label: "EA App", icon: "Trophy", accent: "#fb923c" },
  { id: "ubisoft", label: "Ubisoft", icon: "Swords", accent: "#22d3ee" },
  { id: "microsoft-store", label: "Microsoft Store", icon: "LayoutGrid", accent: "#4ade80" },
  { id: "epic", label: "Epic Games", icon: "Store", accent: "#e879f9" },
];

export const PLATFORMS: Platform[] = PLATFORM_META.map((meta) => ({
  ...meta,
  href: `/kategoriler?platform=${meta.id}`,
  count: PRODUCTS.filter((p) => p.platform.includes(meta.id)).length,
})).filter((p) => p.count > 0);
