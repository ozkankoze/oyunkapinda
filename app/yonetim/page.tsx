import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { IS_DEV } from "@/lib/admin-guard";
import { CATEGORIES } from "@/data/categories";
import type { ProductInput } from "@/lib/product-schema";
import { AdminPanel } from "@/components/admin/AdminPanel";

/**
 * Yerel yönetim paneli.
 *
 * Yalnızca `npm run dev` ile açılır. Üretim derlemesinde IS_DEV false
 * olduğu için sayfa 404 döner ve arama motorlarına kapalıdır.
 *
 * Katalog burada, sunucuda okunup prop olarak veriliyor; böylece
 * istemcide "önce boş, sonra fetch" adımı hiç yaşanmıyor.
 */
export const metadata: Metadata = {
  title: "Yönetim",
  robots: { index: false, follow: false },
};

/** Panel her açılışta dosyadaki güncel hali göstermeli */
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!IS_DEV) notFound();

  const raw = await readFile(path.join(process.cwd(), "data", "products.json"), "utf8");
  const products = JSON.parse(raw) as ProductInput[];

  // Kategori listesini prop olarak veriyoruz; böylece tüm katalog
  // istemci paketine ikinci kez girmiyor.
  const categories = CATEGORIES.map((c) => ({ id: c.id, label: c.label }));

  return <AdminPanel initialProducts={products} categories={categories} />;
}
