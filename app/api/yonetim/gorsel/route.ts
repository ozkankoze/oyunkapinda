import { writeFile, unlink, readdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

import { IS_DEV } from "@/lib/admin-guard";
import { slugify } from "@/lib/utils";

/**
 * Kapak görseli yükleme ucu — YALNIZCA yerel geliştirme.
 *
 * Güvenlik notları:
 *  - Dosya adı istemciden ALINMAZ; ürünün slug'ından yeniden üretilir,
 *    böylece "../../" gibi yol geçişi denemeleri anlamsız kalır.
 *  - Yalnızca raster formatlara izin verilir. SVG kabul edilmez: SVG
 *    betik taşıyabilir ve panel görselleri doğrudan gösteriyor.
 *  - Uzantı, dosyanın ilk baytlarındaki imzadan (magic bytes) tespit
 *    edilir; istemcinin bildirdiği content-type'a güvenilmez.
 */

const ART_DIR = path.join(process.cwd(), "public", "art");
const MAX_BYTES = 5 * 1024 * 1024;

const notFound = () => new NextResponse(null, { status: 404 });
const fail = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

/** İçerik imzasından gerçek dosya türünü bulur */
function detectType(bytes: Uint8Array): "png" | "jpg" | "webp" | "avif" | null {
  const b = bytes;
  if (b.length < 16) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  const ascii = (i: number, s: string) =>
    [...s].every((ch, k) => b[i + k] === ch.charCodeAt(0));
  if (ascii(0, "RIFF") && ascii(8, "WEBP")) return "webp";
  if (ascii(4, "ftyp") && (ascii(8, "avif") || ascii(8, "avis"))) return "avif";
  return null;
}

export async function POST(request: Request) {
  if (!IS_DEV) return notFound();

  const form = await request.formData();
  const file = form.get("dosya");
  const slugRaw = form.get("slug");

  if (!(file instanceof File)) return fail("Dosya bulunamadı");
  if (typeof slugRaw !== "string" || slugRaw.trim() === "") return fail("Ürün slug'ı gerekli");

  // Dosya adı istemciden değil, slug'dan üretilir.
  const slug = slugify(slugRaw);
  if (!slug) return fail("Slug geçersiz");

  if (file.size === 0) return fail("Dosya boş");
  if (file.size > MAX_BYTES) return fail("Dosya 5 MB sınırını aşıyor");

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectType(bytes);
  if (!type) return fail("Yalnızca PNG, JPG, WebP veya AVIF yüklenebilir");

  const filename = `${slug}.${type}`;
  await writeFile(path.join(ART_DIR, filename), bytes);

  // Aynı ürünün başka uzantılı eski kapağı varsa (ör. üretilmiş .svg)
  // artık kullanılmadığı için siliniyor; klasörde ölü dosya kalmasın.
  const removed: string[] = [];
  for (const entry of await readdir(ART_DIR)) {
    if (entry === filename) continue;
    if (entry.startsWith(`${slug}.`) && /\.(svg|png|jpe?g|webp|avif)$/i.test(entry)) {
      await unlink(path.join(ART_DIR, entry));
      removed.push(entry);
    }
  }

  return NextResponse.json({
    path: `/art/${filename}`,
    bytes: file.size,
    type,
    removed,
  });
}
