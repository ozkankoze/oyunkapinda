import { unstable_cache } from "next/cache";

import type { Product } from "@/lib/types";
import { discountPercent } from "@/lib/utils";
import { readCatalog } from "@/lib/catalog-store";

/**
 * PLACEHOLDER FİYAT UYARISI
 * ---------------------------------------------------------------
 * Fiyatlar gerçek tedarik maliyetine dayanmıyor; vitrinin dolu
 * görünmesi için konmuş yer tutuculardır. Canlıya çıkmadan önce
 * yönetim panelinden kendi tedarikçi listenizle değiştirin.
 *
 * Ürün başlıkları olgusal bilgidir. `description` metinleri bu proje
 * için yazılmıştır: oyunlarda geliştirici/yayıncı, çıkış yılı, tür,
 * sürüm içeriği ve dil desteği gibi OLGULAR kaynaklardan doğrulanıp
 * (dil desteği Steam appdetails API'siyle) kendi cümlelerimizle
 * aktarılmıştır. Hiçbir rakip siteden metin, görsel veya fiyat
 * kopyalanmamıştır.
 * ---------------------------------------------------------------
 */

/**
 * Ürün kataloğu — okuma tarafı.
 *
 * GERÇEĞİN KAYNAĞI ARTIK REPO DEĞİL. Katalog `lib/catalog-store.ts`
 * üzerinden Vercel Blob'dan okunuyor; `data/products.json` yalnızca
 * ilk açılışta kullanılan tohum. Bu yüzden buradaki seçiciler async.
 *
 * Okuma `unstable_cache` ile "katalog" etiketi altında önbelleklenir:
 * vitrin her istekte Blob'a gitmez. Panel kaydettiğinde
 * `revalidateTag("katalog")` çağrılır ve önbellek düşer.
 *
 * `Product` tipi ve türetilmiş alanların (image, discount) hesaplanma
 * biçimi eskisiyle birebir aynı — bileşenlerde hiçbir şey değişmedi.
 */

export const CATALOG_TAG = "katalog";

/** Ham kayıttan görüntülenebilir ürüne — eski davranışın aynısı */
function hydrate(seed: {
  slug: string;
  image?: string;
  oldPrice: number | null;
  price: number;
}): Product {
  return {
    ...(seed as unknown as Omit<Product, "discount" | "image">),
    image: seed.image ?? `/art/${seed.slug}.svg`,
    discount: discountPercent(seed.oldPrice, seed.price),
  };
}

const loadProducts = unstable_cache(
  async (): Promise<Product[]> => {
    const { products } = await readCatalog();
    return products.map(hydrate);
  },
  ["katalog-urunler"],
  { tags: [CATALOG_TAG] },
);

/** Vitrin tarafındaki tüm okumaların giriş noktası (önbellekli) */
export const getProducts = (): Promise<Product[]> => loadProducts();

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

/**
 * Vitrin seçkileri.
 *
 * Adetler 5'in katı tutuluyor — ana sayfa gridi xl'de 5 kolon,
 * eksik kalan satır seyrek görünüyor.
 */
export async function bestSellers() {
  const products = await getProducts();
  return products
    .filter((p) => p.badge === "cok-satan" || p.ratingCount > 2000)
    .slice(0, 10);
}

export async function newReleases() {
  const products = await getProducts();
  return products
    .filter((p) => p.badge === "yeni" || p.badge === "on-siparis")
    .concat(products.filter((p) => p.badge === undefined))
    .slice(0, 10);
}

export async function byCategory(category: Product["category"]) {
  return (await getProducts()).filter((p) => p.category === category);
}

export async function digitalProducts() {
  const products = await getProducts();
  return products
    .filter((p) => p.category === "dijital-yazilim" || p.category === "abonelikler")
    .slice(0, 10);
}

/** Kategori kartlarındaki ürün sayısı — uydurma sayaç yok */
export async function categoryCounts() {
  const products = await getProducts();
  return products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});
}

/** Platform kırılımı sayaçları */
export async function platformCounts() {
  const products = await getProducts();
  return products.reduce<Record<string, number>>((acc, p) => {
    p.platform.forEach((id) => {
      acc[id] = (acc[id] ?? 0) + 1;
    });
    return acc;
  }, {});
}
