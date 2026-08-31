import { checkOrigin, guardAdminApi } from "@/lib/admin-auth";
import { StorageUnavailable } from "@/lib/catalog-store";
import { MAX_IMAGE_BYTES, detectImageType, storeImage } from "@/lib/image-store";
import { slugify } from "@/lib/utils";

/**
 * Kapak görseli yükleme.
 *
 * Güvenlik:
 *  - Kimlik kontrolü işleyicinin içinde (middleware'e güvenilmiyor).
 *  - Dosya adı İSTEMCİDEN ALINMAZ; ürünün slug'ından üretilir, bu yüzden
 *    yol geçişi denemesi anlamsız.
 *  - Tür, istemcinin bildirdiği content-type'a değil dosyanın ilk
 *    baytlarındaki imzaya bakılarak belirlenir. SVG kabul edilmez.
 *  - Sınır 4 MB: Vercel'in fonksiyon gövde sınırı 4,5 MB.
 *
 * Yükleme yalnızca dosyayı depoya koyar ve URL döndürür. URL'in ürüne
 * yazılması ve ESKİ GÖRSELİN SİLİNMESİ katalog kaydından sonra olur
 * (bkz. PUT /api/yonetim/urunler ve panelin kaydetme akışı).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (message: string, status = 400) =>
  Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const origin = checkOrigin(request);
  if (origin) return origin;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Form verisi okunamadı");
  }

  const file = form.get("dosya");
  const slugRaw = form.get("slug");

  if (!(file instanceof File)) return fail("Dosya bulunamadı");
  if (typeof slugRaw !== "string" || slugRaw.trim() === "") return fail("Ürün slug'ı gerekli");

  const slug = slugify(slugRaw);
  if (!slug) return fail("Slug geçersiz");

  if (file.size === 0) return fail("Dosya boş");
  if (file.size > MAX_IMAGE_BYTES) {
    return fail("Dosya 4 MB sınırını aşıyor", 413);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectImageType(bytes);
  if (!type) return fail("Yalnızca PNG, JPG, WebP veya AVIF yüklenebilir");

  try {
    const { url } = await storeImage(slug, bytes, type);
    return Response.json({ url, bytes: file.size, type });
  } catch (error) {
    if (error instanceof StorageUnavailable) {
      return Response.json({ error: error.message }, { status: 503 });
    }
    return Response.json(
      { error: error instanceof Error ? error.message : "Yüklenemedi" },
      { status: 500 },
    );
  }
}

/**
 * Artık kullanılmayan bir görseli siler.
 * Panel bunu YALNIZCA katalog kaydı başarılı olduktan sonra çağırır.
 */
export async function DELETE(request: Request) {
  const denied = await guardAdminApi();
  if (denied) return denied;

  const origin = checkOrigin(request);
  if (origin) return origin;

  const { deleteImage } = await import("@/lib/image-store");
  const url = new URL(request.url).searchParams.get("url");
  if (!url) return fail("url parametresi gerekli");

  await deleteImage(url);
  return Response.json({ ok: true });
}
