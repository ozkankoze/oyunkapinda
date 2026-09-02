import type { ProductInput } from "@/lib/product-schema";
import { normalizeProduct, validateCatalog } from "@/lib/product-schema";
import {
  PreconditionFailed,
  isBlobConfigured,
  readText,
  readVersioned,
  resolveStore,
  writeText,
} from "@/lib/blob";
import seedProducts from "@/data/products.json";

/**
 * Katalog deposu.
 *
 * Gerçeğin kaynağı artık repodaki dosya DEĞİL, Vercel Blob'daki
 * `katalog/products.json`. Repodaki `data/products.json` yalnızca
 * TOHUM: Blob boşsa ilk okumada oraya yazılır ve bir daha kullanılmaz.
 *
 * Üç sürücü var:
 *   blob   → Blob kimlikleri varsa (canlı ve `vercel env pull` yapılmış yerel)
 *   yerel  → yalnızca üretim DIŞINDA, Blob yapılandırılmamışsa. `.data/`
 *            altına yazar; böylece panel Blob olmadan da geliştirilebilir.
 *   salt   → üretimde Blob yoksa. Tohumu okur, YAZMAYI REDDEDER.
 *
 * Üretimde dosya sistemine yazma yolu YOKTUR: `node:fs` yalnızca yerel
 * sürücünün içinde ve dinamik import ile yükleniyor, o sürücü de
 * `NODE_ENV === "production"` iken hiç seçilmiyor.
 */

const CATALOG_PATH = "katalog/products.json";
const BACKUP_PREFIX = "katalog/yedek";
const LOCAL_FILE = ".data/products.json";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

export type DriverName = "blob" | "yerel" | "salt-okunur";

export interface CatalogSnapshot {
  products: ProductInput[];
  /** Koşullu yazma için sürüm damgası. Yeni kayıt için geri gönderilir. */
  etag: string;
  driver: DriverName;
}

export class StorageUnavailable extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageUnavailable";
  }
}

export { PreconditionFailed };

const SEED = seedProducts as unknown as ProductInput[];

export function activeDriver(): DriverName {
  if (isBlobConfigured("katalog")) return "blob";
  return IS_PRODUCTION ? "salt-okunur" : "yerel";
}

function parse(text: string, kaynak: string): ProductInput[] {
  const result = validateCatalog(JSON.parse(text));
  if (!result.ok) {
    throw new Error(
      `${kaynak} içindeki katalog geçersiz: ${result.issues.slice(0, 3).join("; ")}`,
    );
  }
  return result.products;
}

const serialize = (products: ProductInput[]) =>
  JSON.stringify(products.map(normalizeProduct), null, 2) + "\n";

/* ------------------------------------------------------------------ */
/*  Yerel sürücü — yalnızca geliştirme                                  */
/* ------------------------------------------------------------------ */

/** `node:fs` sadece burada ve sadece dinamik import ile yükleniyor. */
async function localFs() {
  if (IS_PRODUCTION) {
    throw new StorageUnavailable(
      "Üretimde yerel dosya sürücüsü kullanılamaz — Blob store bağlanmalı.",
    );
  }
  const [fs, path, crypto] = await Promise.all([
    import("node:fs/promises"),
    import("node:path"),
    import("node:crypto"),
  ]);
  const file = path.join(process.cwd(), LOCAL_FILE);
  const etagOf = (text: string) =>
    `"${crypto.createHash("sha256").update(text).digest("hex").slice(0, 32)}"`;
  return { fs, path, file, etagOf };
}

async function localRead(): Promise<CatalogSnapshot> {
  const { fs, etagOf, file } = await localFs();
  try {
    const text = await fs.readFile(file, "utf8");
    return { products: parse(text, LOCAL_FILE), etag: etagOf(text), driver: "yerel" };
  } catch {
    const text = serialize(SEED);
    await localWriteRaw(text);
    return { products: parse(text, "tohum"), etag: etagOf(text), driver: "yerel" };
  }
}

async function localWriteRaw(text: string) {
  const { fs, path, file } = await localFs();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(`${file}.tmp`, text, "utf8");
  await fs.rename(`${file}.tmp`, file);
}

/**
 * Yerel yazma. Oku-karşılaştır-yaz arası kilitlenmiyor: tek geliştirici
 * makinesinde eşzamanlı iki kayıt pratikte olmuyor. Canlıdaki gerçek
 * koruma Blob'un `ifMatch` koşullu yazması.
 */
async function localWrite(products: ProductInput[], ifMatch: string) {
  const current = await localRead();
  if (current.etag !== ifMatch) throw new PreconditionFailed();
  const { etagOf } = await localFs();
  const text = serialize(products);
  await localWriteRaw(text);
  return { etag: etagOf(text) };
}

/* ------------------------------------------------------------------ */
/*  Genel API                                                          */
/* ------------------------------------------------------------------ */

/**
 * Kataloğu okur. Blob boşsa tohumu yazıp onu döndürür.
 *
 * Tohumlama yarışı: iki istek aynı anda tohumlamaya çalışırsa ikincisi
 * `allowOverwrite: false` sayesinde hata alır; o durumda tekrar okunur.
 */
export async function readCatalog(): Promise<CatalogSnapshot> {
  const driver = activeDriver();

  if (driver === "salt-okunur") {
    return { products: SEED, etag: "seed", driver };
  }
  if (driver === "yerel") return localRead();

  const config = resolveStore("katalog")!;
  // `readVersioned` — damga META API'sinden gelir. İçerik başlığındaki
  // ETag koşullu yazmada eşleşmiyor (bkz. lib/blob.ts, readVersion).
  const existing = await readVersioned(config, CATALOG_PATH);
  if (existing) {
    return { products: parse(existing.text, CATALOG_PATH), etag: existing.etag, driver };
  }

  // Blob boş → tohumla
  const text = serialize(SEED);
  try {
    const created = await writeText(config, CATALOG_PATH, text, { ifMatch: null });
    return { products: parse(text, "tohum"), etag: created.etag, driver };
  } catch {
    const afterRace = await readVersioned(config, CATALOG_PATH);
    if (!afterRace) throw new StorageUnavailable("Katalog tohumlanamadı");
    return { products: parse(afterRace.text, CATALOG_PATH), etag: afterRace.etag, driver };
  }
}

/**
 * Kataloğu yazar.
 *
 * `ifMatch` okuma sırasında alınan ETag'dir. Depodaki sürüm o
 * ETag'den beri değiştiyse yazma yapılmaz ve PreconditionFailed
 * fırlatılır — üzerine yazma yok, veri kaybı yok.
 */
export async function writeCatalog(
  products: ProductInput[],
  ifMatch: string,
): Promise<{ etag: string }> {
  const driver = activeDriver();

  if (driver === "salt-okunur") {
    throw new StorageUnavailable(
      "Katalog deposu yapılandırılmamış. Vercel'de Blob store'u projeye bağlayın.",
    );
  }
  if (driver === "yerel") return localWrite(products, ifMatch);

  const config = resolveStore("katalog")!;

  // Önce koşullu yazma. Başarısız olursa (bayat ETag) hiçbir şey
  // yazılmaz — yedek de oluşmaz. Yedeği önce alsaydık, her başarısız
  // denemede depoda gereksiz bir kopya birikirdi.
  const previous = await readText(config, CATALOG_PATH);
  const written = await writeText(config, CATALOG_PATH, serialize(products), { ifMatch });

  // Yazma başarılı: önceki sürümü yedeğe kopyala. Yedek başarısız
  // olursa kaydı geri almıyoruz — asıl veri zaten güvende.
  if (previous) {
    try {
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      await writeText(config, `${BACKUP_PREFIX}/${stamp}.json`, previous, {
        ifMatch: null,
      });
    } catch {
      // yedek alınamadı — sessizce devam
    }
  }

  return { etag: written.etag };
}
