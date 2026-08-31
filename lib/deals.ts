import type { Deal } from "@/lib/types";
import { getProducts } from "@/data/products";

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

export async function getDeals(): Promise<Deal[]> {
  const products = await getProducts();
  const hours = [7, 19, 34, 52];
  const stocks = [
    { total: 80, sold: 63 },
    { total: 200, sold: 154 },
    { total: 60, sold: 39 },
    { total: 150, sold: 118 },
  ];
  return dealSlugs
    .map((slug, i) => {
      const product = products.find((p) => p.slug === slug);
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
