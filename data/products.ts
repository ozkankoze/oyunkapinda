import type { Product } from "@/lib/types";
import { discountPercent } from "@/lib/utils";
import rawSeeds from "./products.json";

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
 * Ürün kataloğu.
 *
 * Kaynak veri `data/products.json` dosyasında tutuluyor. Bunun iki
 * sebebi var:
 *  1. Yerel yönetim paneli (/yonetim) veriyi buraya yazıyor —
 *     TypeScript kaynağını yamalamaktan çok daha güvenli.
 *  2. Gerçek API bağlandığında yalnızca bu dosya değişecek;
 *     bileşenler yalnızca `Product` tipini tanıyor.
 *
 * JSON içe aktarımı geniş tipler (string) ürettiği için tek bir yerde
 * `Product`'a daraltıyoruz. Doğrulama yazma tarafında yapılıyor:
 * panelin PUT ucu kaydetmeden önce her alanı denetliyor, bu yüzden
 * dosyaya geçersiz bir kayıt yazılamıyor.
 */
type Seed = Omit<Product, "discount" | "image"> & { image?: string };

const seeds = rawSeeds as unknown as Seed[];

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
