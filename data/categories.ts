import type { Category, CategoryChip, Platform } from "@/lib/types";

/**
 * Ana navigasyon kategorileri.
 *
 * "Sosyal Medya Ürünleri" ve "Abonelikler" birbirinden bağımsız iki
 * ayrı kategoridir; ikisi de listede yer alır.
 */
export const CATEGORIES: Category[] = [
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
    ],
  },
  {
    id: "playstation",
    label: "PlayStation",
    href: "/kategori/playstation",
    icon: "Gamepad2",
    description: "PS4 ve PS5 oyunları",
    children: [
      { label: "PS5 Oyunları", href: "/kategori/playstation?platform=ps5" },
      { label: "PS4 Oyunları", href: "/kategori/playstation?platform=ps4" },
      { label: "Ön Siparişler", href: "/kategori/playstation?durum=on-siparis" },
    ],
  },
  {
    id: "pc-oyunlari",
    label: "PC Oyunları",
    href: "/kategori/pc-oyunlari",
    icon: "Monitor",
    description: "Tüm PC platformları",
    children: [
      { label: "Steam", href: "/kategori/pc-oyunlari?platform=steam" },
      { label: "Epic Games", href: "/kategori/pc-oyunlari?platform=epic" },
      { label: "EA App", href: "/kategori/pc-oyunlari?platform=ea" },
      { label: "Ubisoft Connect", href: "/kategori/pc-oyunlari?platform=ubisoft" },
    ],
  },
  {
    id: "steam-key",
    label: "Steam Key",
    href: "/kategori/steam-key",
    icon: "KeyRound",
    description: "Anında teslim edilen orijinal Steam anahtarları",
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
    ],
  },
  {
    id: "epin",
    label: "E-Pin",
    href: "/kategori/epin",
    icon: "CreditCard",
    description: "Cüzdan kodları ve hediye kartları",
    children: [
      { label: "Steam Cüzdan", href: "/kategori/epin?tur=steam" },
      { label: "PlayStation Store", href: "/kategori/epin?tur=psn" },
      { label: "Xbox", href: "/kategori/epin?tur=xbox" },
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
  {
    id: "abonelikler",
    label: "Abonelikler",
    href: "/kategori/abonelikler",
    icon: "Repeat",
    description: "Game Pass, VPN ve dijital abonelikler",
  },
  {
    id: "random-key",
    label: "Random Key",
    href: "/kategori/random-key",
    icon: "Dices",
    description: "Sürpriz oyun anahtarları",
  },
];

/** Navigasyonun altındaki renkli kategori chipleri */
export const CATEGORY_CHIPS: CategoryChip[] = [
  { id: "steam", label: "Steam Oyunları", href: "/kategori/steam-key", icon: "Gamepad2", from: "#1d4ed8", to: "#4f46e5" },
  { id: "ea", label: "EA Oyunları", href: "/kategori/pc-oyunlari?platform=ea", icon: "Trophy", from: "#c2410c", to: "#ea580c" },
  { id: "ubisoft", label: "Ubisoft Oyunları", href: "/kategori/pc-oyunlari?platform=ubisoft", icon: "Swords", from: "#0e7490", to: "#0891b2" },
  { id: "playstation", label: "PlayStation", href: "/kategori/playstation", icon: "Gamepad", from: "#4338ca", to: "#7c3aed" },
  { id: "microsoft", label: "Microsoft Store", href: "/kategori/pc-oyunlari?platform=microsoft-store", icon: "LayoutGrid", from: "#047857", to: "#059669" },
  { id: "yazilim", label: "Dijital Yazılım", href: "/kategori/dijital-yazilim", icon: "MonitorCog", from: "#be123c", to: "#e11d48" },
  { id: "sosyal-medya", label: "Sosyal Medya Ürünleri", href: "/kategori/sosyal-medya", icon: "Heart", from: "#9d174d", to: "#db2777" },
  { id: "abonelik", label: "Abonelikler", href: "/kategori/abonelikler", icon: "Repeat", from: "#7c3aed", to: "#a855f7" },
  { id: "random", label: "Random Key", href: "/kategori/random-key", icon: "Dices", from: "#b45309", to: "#d97706" },
];

export const PLATFORMS: Platform[] = [
  { id: "pc", label: "PC", href: "/kategori/pc-oyunlari", icon: "Monitor", accent: "#22d3ee", count: 148 },
  { id: "playstation", label: "PlayStation", href: "/kategori/playstation", icon: "Gamepad", accent: "#60a5fa", count: 212 },
  { id: "xbox", label: "Xbox", href: "/kategori/pc-oyunlari?platform=xbox", icon: "Gamepad2", accent: "#34d399", count: 96 },
  { id: "steam", label: "Steam", href: "/kategori/steam-key", icon: "KeyRound", accent: "#a78bfa", count: 340 },
  { id: "ea", label: "EA App", href: "/kategori/pc-oyunlari?platform=ea", icon: "Trophy", accent: "#fb923c", count: 54 },
  { id: "ubisoft", label: "Ubisoft", href: "/kategori/pc-oyunlari?platform=ubisoft", icon: "Swords", accent: "#22d3ee", count: 61 },
  { id: "microsoft-store", label: "Microsoft Store", href: "/kategori/pc-oyunlari?platform=microsoft-store", icon: "LayoutGrid", accent: "#4ade80", count: 73 },
  { id: "epic", label: "Epic Games", href: "/kategori/pc-oyunlari?platform=epic", icon: "Store", accent: "#e879f9", count: 38 },
];

export const getCategory = (id: string) => CATEGORIES.find((c) => c.id === id);
