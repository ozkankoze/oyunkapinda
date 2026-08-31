import { isBlobConfigured, remove, resolveStore, writeBinary } from "@/lib/blob";
import { StorageUnavailable } from "@/lib/catalog-store";

/**
 * Ürün kapağı deposu.
 *
 * Kapaklar PUBLIC Blob store'a `addRandomSuffix: true` ile yazılır:
 * her yükleme yeni bir URL üretir. Bu bilinçli — Vercel'in tavsiyesi
 * blob'ları değişmez kabul etmek; aynı yolun üzerine yazmak CDN'de
 * 60 saniyeye kadar bayat içerik demek olurdu.
 *
 * Üretimde dosya sistemine yazılmaz. Yerel sürücü yalnızca geliştirme
 * ortamında ve dinamik `node:fs` importuyla devrede.
 */

const IS_PRODUCTION = process.env.NODE_ENV === "production";

/** Bu modülün ürettiği Blob kapak URL'leri */
const UPLOADED_BLOB =
  /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/urun\/[A-Za-z0-9._-]+\.(png|jpe?g|webp|avif)$/i;

/** Vercel fonksiyon gövde sınırı 4,5 MB — altında güvenli bir tavan */
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export type ImageType = "png" | "jpg" | "webp" | "avif";

const CONTENT_TYPES: Record<ImageType, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
};

/**
 * Dosya türünü İÇERİK İMZASINDAN belirler.
 * İstemcinin bildirdiği content-type'a güvenilmez. SVG kabul edilmez:
 * betik taşıyabilir.
 */
export function detectImageType(bytes: Uint8Array): ImageType | null {
  const b = bytes;
  if (b.length < 16) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  const ascii = (i: number, s: string) => [...s].every((ch, k) => b[i + k] === ch.charCodeAt(0));
  if (ascii(0, "RIFF") && ascii(8, "WEBP")) return "webp";
  if (ascii(4, "ftyp") && (ascii(8, "avif") || ascii(8, "avis"))) return "avif";
  return null;
}

/** Kapağı depoya yazar ve ürün verisine kaydedilecek URL'i döndürür. */
export async function storeImage(
  slug: string,
  bytes: Uint8Array,
  type: ImageType,
): Promise<{ url: string }> {
  if (isBlobConfigured("gorsel")) {
    const config = resolveStore("gorsel")!;
    const { url } = await writeBinary(
      config,
      `urun/${slug}.${type}`,
      bytes,
      CONTENT_TYPES[type],
    );
    return { url };
  }

  if (IS_PRODUCTION) {
    throw new StorageUnavailable(
      "Görsel deposu yapılandırılmamış. Vercel'de public Blob store'u projeye bağlayın.",
    );
  }

  // Geliştirme: public/art altına yaz. Blob'daki gibi benzersiz ad üret ki
  // önbellek davranışı canlıyla aynı olsun.
  const [fs, path, crypto] = await Promise.all([
    import("node:fs/promises"),
    import("node:path"),
    import("node:crypto"),
  ]);
  const suffix = crypto.randomBytes(8).toString("hex");
  const filename = `${slug}-${suffix}.${type}`;
  const dir = path.join(process.cwd(), "public", "art");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, filename), bytes);
  return { url: `/art/${filename}` };
}

/**
 * Eskisini siler. YALNIZCA katalog kaydı başarılı olduktan sonra
 * çağrılır; aksi halde kayıt başarısız olsa bile görsel kaybolurdu.
 * Silme başarısız olursa sessizce geçilir — yetim dosya, kırık görselden
 * daha az zararlı.
 */
export async function deleteImage(url: string | undefined) {
  if (!url) return;

  try {
    if (url.startsWith("http")) {
      // Yalnızca bu modülün yazdığı kapaklar silinebilir: host Blob
      // olmalı ve yol `urun/` altında olmalı. Aksi halde oturumu ele
      // geçirilmiş bir yönetici `katalog/products.json` gibi başka bir
      // nesneyi sildirebilirdi (tek store'a düşen kurulumda mümkün).
      if (!UPLOADED_BLOB.test(url)) return;
      if (!isBlobConfigured("gorsel")) return;
      await remove(resolveStore("gorsel")!, url);
      return;
    }

    // Yerel dosya — üretimde bu yola hiç girilmez.
    // YALNIZCA panelden yüklenmiş dosyalar silinir: ad kalıbı
    // `<slug>-<16 hex>.<uzantı>`. Repodaki tohum kapaklar (.svg)
    // bu kalıba uymadığı için asla silinmez.
    if (IS_PRODUCTION) return;
    if (!/^\/art\/[a-z0-9][a-z0-9._-]*-[0-9a-f]{16}\.(png|jpe?g|webp|avif)$/i.test(url)) return;
    const [fs, path] = await Promise.all([import("node:fs/promises"), import("node:path")]);
    await fs.unlink(path.join(process.cwd(), "public", url.replace(/^\//, "")));
  } catch {
    // yetim dosya bırakmak, kayıp görselden iyidir
  }
}
