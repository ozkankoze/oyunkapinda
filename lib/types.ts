/**
 * Veri modelleri.
 *
 * Bu tipler ileride gerçek API'ye bağlanacak şekilde tasarlandı:
 * mock data dosyaları bu tipleri uyguluyor, bileşenler yalnızca
 * bu tipleri tanıyor. Backend geldiğinde sadece data katmanı değişir.
 */

export type PlatformId =
  | "pc"
  | "steam"
  | "playstation"
  | "xbox"
  | "ea"
  | "ubisoft"
  | "microsoft-store"
  | "epic";

export type CategoryId =
  | "playstation"
  | "combo-paketler"
  | "dijital-yazilim"
  | "firsat-paketleri"
  | "sosyal-medya"
  | "abonelikler";

export type BadgeKind = "yeni" | "on-siparis" | "cok-satan" | "firsat" | "stok-az";

export interface Product {
  id: string;
  title: string;
  slug: string;
  /** public/art altındaki özgün kapak görseli */
  image: string;
  platform: PlatformId[];
  category: CategoryId;
  /** İndirim öncesi liste fiyatı (TL). İndirim yoksa null. */
  oldPrice: number | null;
  /** Güncel satış fiyatı (TL) */
  price: number;
  /** Yüzde cinsinden indirim — oldPrice varsa hesaplanır */
  discount: number;
  /** 0–5 arası, tek ondalık */
  rating: number;
  ratingCount: number;
  stock: number;
  badge?: BadgeKind;
  /** Kısa vitrin açıklaması */
  blurb: string;
  /** Ürün detay sayfası için uzun açıklama */
  description?: string;
  /**
   * Kategori içi alt kırılım etiketleri. Ürünün kendi kimliğinden
   * türetilir (ör. "Windows 11 Pro" -> "windows"); uydurma sınıflandırma
   * yapılmaz. Navigasyon alt menüleri ve ?tur= filtresi bunu kullanır.
   */
  tags?: string[];
  /**
   * Paylaşımlı hesap ürünlerinde şeffaflık göstergesi.
   * Rakiplerin hiçbirinde yok — ana farklılaşma noktamız.
   */
  sharing?: { max: number; used: number };
  /** Garanti süresi (ay). 0 = garantisiz. */
  warrantyMonths?: number;
  /** Teslimat süresi metni */
  delivery?: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  href: string;
  /** lucide-react ikon adı */
  icon: string;
  description?: string;
  /** Navigation dropdown içeriği */
  children?: { label: string; href: string }[];
}

export interface CategoryChip {
  id: string;
  label: string;
  href: string;
  icon: string;
  /** Tailwind gradient sınıfı yerine token bazlı iki renk */
  from: string;
  to: string;
}

export interface Platform {
  id: PlatformId;
  label: string;
  href: string;
  icon: string;
  accent: string;
  /**
   * Katalogdaki ürün sayısı. Statik listede yok (istemci bileşenleri
   * katalog okumaz); `platformsWithCounts()` doldurur.
   */
  count?: number;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
  image: string;
  /** Arka plan gradyanı için iki renk */
  from: string;
  to: string;
}

export interface CampaignBannerData {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  from: string;
  to: string;
}

export interface Deal {
  product: Product;
  /** ISO tarih — geri sayım bu ana kadar işler */
  endsAt: string;
  /** Kampanyaya ayrılan toplam adet */
  totalStock: number;
  soldStock: number;
}

/* ---------- Sepet ve favoriler ---------- */

export interface CartItem {
  productId: string;
  title: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
}
