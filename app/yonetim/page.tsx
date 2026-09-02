import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { hasAdminPassword, isAuthenticated } from "@/lib/admin-auth";
import { CATEGORIES } from "@/data/categories";
import { activeDriver, readCatalog } from "@/lib/catalog-store";
import { isBlobConfigured, storageDiagnostics } from "@/lib/blob";
import seedProducts from "@/data/products.json";
import type { ProductInput } from "@/lib/product-schema";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { AdminLogin } from "@/components/admin/AdminLogin";

/**
 * Yönetim paneli.
 *
 * Koruma sunucuda, bu sayfanın içinde:
 *  - ADMIN_PASSWORD tanımlı değilse 404. Rotanın varlığı sızdırılmaz;
 *    "şifre yok" durumu panelin herkese açılması anlamına gelemez.
 *  - Oturum yoksa giriş ekranı render edilir (aynı URL, yönlendirme yok).
 *  - Oturum varsa katalog sunucuda okunup panele prop olarak verilir.
 *
 * Panel HTML'i yalnızca yetkili istekte üretilir; yetkisiz kullanıcıya
 * katalog verisi hiç gönderilmez.
 */
export const metadata: Metadata = {
  title: "Yönetim",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!hasAdminPassword()) notFound();
  if (!(await isAuthenticated())) return <AdminLogin />;

  /*
   * Depo okuması başarısız olursa (yanlış kimlik, erişim modu
   * uyuşmazlığı, servis hatası) sayfayı komple hata sınırına
   * düşürmüyoruz: yönetici o zaman jenerik bir "bir şeyler ters gitti"
   * ekranı görür ve NEDENİNİ öğrenemez. Bunun yerine tohumla
   * salt-okunur bir panel gösterip hatanın kendisini yazıyoruz.
   * `etag: ""` kaydetmeyi bloke eder — bozuk durumda yazmaya
   * çalışılmasın.
   */
  let products: ProductInput[];
  let etag: string;
  let hata: string | null = null;
  try {
    const snapshot = await readCatalog();
    products = snapshot.products;
    etag = snapshot.etag;
  } catch (err) {
    hata = err instanceof Error ? err.message : "Katalog okunamadı";
    products = seedProducts as unknown as ProductInput[];
    etag = "";
  }

  const categories = CATEGORIES.map((c) => ({ id: c.id, label: c.label }));

  return (
    <AdminPanel
      initialProducts={products}
      initialEtag={etag}
      categories={categories}
      driver={activeDriver()}
      storage={{
        gorselHazir: isBlobConfigured("gorsel"),
        hata,
        uretim: process.env.NODE_ENV === "production",
        // Yalnızca değişken ADLARI — hiçbir değer taşınmıyor.
        tani: storageDiagnostics(),
      }}
    />
  );
}
