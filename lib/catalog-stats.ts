import { CATEGORIES, PLATFORMS } from "@/data/categories";
import { categoryCounts, platformCounts } from "@/data/products";
import type { Category, Platform } from "@/lib/types";

/**
 * Katalogdan türeyen sayaçlar — YALNIZCA SUNUCU.
 *
 * Bu dosya ürün verisini okur, o yüzden bir istemci bileşeninden
 * import EDİLMEMELİ. Aynı sebeple `data/categories.ts` (sayaçsız) ve
 * `data/campaigns.ts` (kampanya metinleri) katalogla bağlarını
 * kesti: bir istemci bileşeni onları import edince tüm katalog ve
 * depolama katmanı tarayıcı paketine giriyordu.
 */

export async function categoriesWithCounts(): Promise<(Category & { count: number })[]> {
  const counts = await categoryCounts();
  return CATEGORIES.map((c) => ({ ...c, count: counts[c.id] ?? 0 }));
}

/** Ürünü olmayan platform listelenmez; sayılar katalogdan gelir */
export async function platformsWithCounts(): Promise<Platform[]> {
  const counts = await platformCounts();
  return PLATFORMS.map((p) => ({ ...p, count: counts[p.id] ?? 0 })).filter(
    (p) => (p.count ?? 0) > 0,
  );
}
