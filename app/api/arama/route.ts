import { getProducts } from "@/data/products";
import { normalizeForSearch } from "@/lib/utils";

/**
 * Vitrin araması.
 *
 * Auth GEREKTİRMEZ — herkese açık bir arama kutusunu besliyor. Buna
 * karşılık YALNIZCA arama sonucunda gösterilen alanları döndürür:
 * başlık, slug, kısa açıklama, fiyat ve görsel. Stok, garanti,
 * paylaşım doluluğu, iç kimlikler ve etiketler dışarı çıkmaz.
 *
 * Katalog `unstable_cache` üzerinden okunduğu için bu uç her istekte
 * Blob'a gitmez.
 */

export const runtime = "nodejs";

const MAX_QUERY = 64;
const LIMIT = 6;

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("q") ?? "";
  const q = normalizeForSearch(raw.trim().slice(0, MAX_QUERY));

  if (q.length < 2) return Response.json({ products: [] });

  const products = await getProducts();
  const matches = products
    .filter(
      (p) =>
        normalizeForSearch(p.title).includes(q) ||
        normalizeForSearch(p.blurb).includes(q) ||
        p.platform.some((pl) => normalizeForSearch(pl).includes(q)),
    )
    .slice(0, LIMIT)
    // Sonuç kartında görünen alanlar dışında hiçbir şey gönderilmiyor.
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      blurb: p.blurb,
      price: p.price,
      image: p.image,
    }));

  return Response.json(
    { products: matches },
    { headers: { "cache-control": "public, max-age=30" } },
  );
}
