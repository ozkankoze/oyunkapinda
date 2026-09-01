import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { hasAdminPassword, isAuthenticated } from "@/lib/admin-auth";
import { CATEGORIES } from "@/data/categories";
import { activeDriver, readCatalog } from "@/lib/catalog-store";
import { isBlobConfigured, storageDiagnostics } from "@/lib/blob";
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

  const { products, etag } = await readCatalog();
  const categories = CATEGORIES.map((c) => ({ id: c.id, label: c.label }));

  return (
    <AdminPanel
      initialProducts={products}
      initialEtag={etag}
      categories={categories}
      driver={activeDriver()}
      storage={{
        gorselHazir: isBlobConfigured("gorsel"),
        uretim: process.env.NODE_ENV === "production",
        // Yalnızca değişken ADLARI — hiçbir değer taşınmıyor.
        tani: storageDiagnostics(),
      }}
    />
  );
}
