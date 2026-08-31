import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

import { IS_DEV } from "@/lib/admin-guard";
import { validateCatalog, normalizeProduct } from "@/lib/product-schema";

/**
 * Katalog okuma/yazma ucu — YALNIZCA yerel geliştirme.
 *
 * Üretimde kimlik doğrulaması olmayan bir yazma ucu bırakmamak için
 * her iki yöntem de dev dışında 404 döner (bkz. lib/admin-guard.ts).
 */

const DATA_FILE = path.join(process.cwd(), "data", "products.json");
const TEMP_FILE = `${DATA_FILE}.tmp`;
const BACKUP_FILE = `${DATA_FILE}.bak`;

const notFound = () => new NextResponse(null, { status: 404 });

export async function GET() {
  if (!IS_DEV) return notFound();
  const raw = await readFile(DATA_FILE, "utf8");
  return NextResponse.json(JSON.parse(raw));
}

export async function PUT(request: Request) {
  if (!IS_DEV) return notFound();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ issues: ["Gövde geçerli JSON değil"] }, { status: 400 });
  }

  const result = validateCatalog(body);
  if (!result.ok) {
    return NextResponse.json({ issues: result.issues }, { status: 400 });
  }

  const content = JSON.stringify(result.products.map(normalizeProduct), null, 2) + "\n";

  // Önce mevcut dosyayı yedekle, sonra geçici dosyaya yazıp yeniden
  // adlandır. Yazma sırasında bir hata olursa katalog yarım kalmaz.
  try {
    await writeFile(BACKUP_FILE, await readFile(DATA_FILE, "utf8"), "utf8");
  } catch {
    // Yedek alınamadıysa kaydı yine de sürdürüyoruz; asıl dosya
    // rename ile atomik değişeceği için veri kaybı riski yok.
  }
  await writeFile(TEMP_FILE, content, "utf8");
  await rename(TEMP_FILE, DATA_FILE);

  return NextResponse.json({ ok: true, count: result.products.length });
}
