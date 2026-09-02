import { revalidatePath, revalidateTag } from "next/cache";

import { checkOrigin, guardAdminApi } from "@/lib/admin-auth";
import { validateCatalog } from "@/lib/product-schema";
import {
  PreconditionFailed,
  StorageUnavailable,
  readCatalog,
  writeCatalog,
} from "@/lib/catalog-store";
import { CATALOG_TAG } from "@/data/products";

/**
 * Katalog okuma/yazma.
 *
 * Kimlik kontrolü işleyicinin İÇİNDE: middleware'e güvenilmiyor.
 * ADMIN_PASSWORD yoksa 404, oturum yoksa 401.
 *
 * Yazma koşullu: panel okuduğu ETag'i geri gönderir, depodaki sürüm
 * o ETag'den farklıysa yazma yapılmaz ve 409 döner. Böylece iki sekme
 * ya da bayat bir sekme kimsenin değişikliğini ezemez.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await guardAdminApi();
  if (denied) return denied;

  try {
    const { products, etag, driver } = await readCatalog();
    return Response.json({ products, etag, driver });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Katalog okunamadı" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const origin = checkOrigin(request);
  if (origin) return origin;

  let body: { products?: unknown; etag?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ issues: ["Gövde geçerli JSON değil"] }, { status: 400 });
  }

  if (typeof body.etag !== "string" || body.etag === "") {
    return Response.json(
      { issues: ["Sürüm damgası (etag) eksik — sayfayı yenileyip tekrar deneyin"] },
      { status: 400 },
    );
  }

  const result = validateCatalog(body.products);
  if (!result.ok) return Response.json({ issues: result.issues }, { status: 400 });

  try {
    const { etag } = await writeCatalog(result.products, body.etag);

    // Vitrin önbelleğini düşür.
    //
    // `{ expire: 0 }` bilinçli: varsayılan davranış "bayat içeriği ver,
    // arkada tazele" olurdu. Panelden kaydeden kişi değişikliği HEMEN
    // görmek istiyor, o yüzden bir sonraki istek bloke tazeleme yapıyor.
    revalidateTag(CATALOG_TAG, { expire: 0 });
    revalidatePath("/");
    revalidatePath("/kategoriler");
    revalidatePath("/kategori/[slug]", "page");
    revalidatePath("/urun/[slug]", "page");

    return Response.json({ ok: true, count: result.products.length, etag });
  } catch (error) {
    if (error instanceof PreconditionFailed) {
      // Bilerek 409: ÜZERİNE YAZILMADI.
      const current = await readCatalog();
      return Response.json(
        {
          error:
            "Katalog siz düzenlerken başka bir yerden değiştirildi. Değişiklikleriniz kaydedilmedi.",
          conflict: true,
          etag: current.etag,
          /*
           * Her iki damgayı da bildiriyoruz. Sürüm damgası içerik
           * özetidir, sır değil — üstelik bu uç nokta zaten yalnızca
           * yöneticiye açık. İkisi FARKLIYSA gerçekten başka bir yerden
           * değişiklik gelmiştir; AYNIYSA damga biçimi uyuşmuyor
           * demektir ve sorun kodda aranmalıdır. Bu ayrımı görünür
           * kılmak, aynı hatayı bir daha tahminle kovalamamak için.
           */
          tani: { gonderilen: body.etag, depodaki: current.etag },
        },
        { status: 409 },
      );
    }
    if (error instanceof StorageUnavailable) {
      return Response.json({ error: error.message }, { status: 503 });
    }
    return Response.json(
      { error: error instanceof Error ? error.message : "Kaydedilemedi" },
      { status: 500 },
    );
  }
}
