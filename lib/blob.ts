/**
 * Depolama erişiminin TEK merkezi.
 *
 * Projede iki Blob store var:
 *   - katalog  → PRIVATE. products.json burada. Tutarlı okuma gerektiği
 *                için private: `get(..., { useCache: false })` yalnızca
 *                private store'da CDN yayılma gecikmesini atlar.
 *   - gorsel   → PUBLIC. Ürün kapakları. next/image doğrudan CDN URL'ini
 *                kullansın diye public; aksi halde her görsel bir
 *                fonksiyon çağrısı olurdu.
 *
 * ORTAM DEĞİŞKENİ ADLARI TAHMİN EDİLMEZ.
 * Vercel, store'u projeye bağlarken değişkenlere önek verdirebiliyor
 * (`KATALOG_`, `GORSEL_` gibi) ve gerçek adlar bağlama anında belli
 * oluyor. Bu yüzden adlar sabit yazılmak yerine `resolveStore()` ile
 * çalışma anında keşfediliyor: önce açık override, sonra bilinen önek
 * kalıpları, sonra öneksiz tekil kurulum. Adlar değişirse aşağıdaki
 * CANDIDATES listesine bir satır eklemek yeterli — başka hiçbir dosya
 * değişmez.
 */

import {
  get,
  head,
  put,
  del,
  BlobNotFoundError,
  BlobPreconditionFailedError,
} from "@vercel/blob";

export type StoreKind = "katalog" | "gorsel";

/**
 * Ortam değişkeni adları önekten TÜRETİLİR.
 *
 * Vercel bir Blob store'u projeye bağlarken verilen öneki varsayılan
 * `BLOB_` önekinin YERİNE koyuyor. Yani `GORSEL_` öneki
 * `GORSEL_BLOB_STORE_ID` değil `GORSEL_STORE_ID` üretiyor. Öneksiz
 * bağlanan store ise `BLOB_STORE_ID` olarak kalıyor.
 *
 * Bu yüzden her önek için iki biçim de deneniyor:
 *   <ÖNEK>STORE_ID        (Vercel'in gerçekte ürettiği)
 *   <ÖNEK>BLOB_STORE_ID   (öneki BLOB_'un önüne ekleyen kurulumlar)
 *
 * DİKKAT: `gorsel` listesinde öneksiz `BLOB_*` YOK. Öneksiz değişkenler
 * katalog store'una ait; görsel store'u oraya düşerse kapaklar private
 * katalog deposuna yazılır ve silme işlemi katalog nesnelerine
 * dokunabilirdi. Görsel store'u ancak kendi önekiyle çözülür.
 */
const PREFIXES: Record<StoreKind, string[]> = {
  katalog: ["KATALOG_", "CATALOG_", "BLOB_"],
  gorsel: ["GORSEL_", "IMAGES_", "IMAGE_"],
};

function candidates(kind: StoreKind) {
  const storeId: string[] = [];
  const token: string[] = [];
  for (const prefix of PREFIXES[kind]) {
    storeId.push(`${prefix}STORE_ID`, `${prefix}BLOB_STORE_ID`);
    token.push(`${prefix}READ_WRITE_TOKEN`, `${prefix}BLOB_READ_WRITE_TOKEN`);
  }
  return { storeId, token };
}

const CANDIDATES: Record<StoreKind, { storeId: string[]; token: string[] }> = {
  katalog: candidates("katalog"),
  gorsel: candidates("gorsel"),
};

function firstSet(names: string[]) {
  for (const name of names) {
    const value = process.env[name];
    if (value && value.trim() !== "") return { name, value: value.trim() };
  }
  return null;
}

export interface StoreConfig {
  kind: StoreKind;
  access: "private" | "public";
  /** OIDC ile kullanılan store kimliği (sır değil) */
  storeId?: string;
  /** Statik read-write token — yalnızca OIDC yoksa */
  token?: string;
  /** Hangi değişkenlerden çözüldüğü — teşhis için, DEĞER İÇERMEZ */
  resolvedFrom: string[];
}

/**
 * Bir store'un yapılandırmasını ortamdan çözer.
 * Hiçbir kimlik bulunamazsa null döner — çağıran taraf buna göre
 * yerel sürücüye düşer ya da hata verir.
 */
export function resolveStore(kind: StoreKind): StoreConfig | null {
  const access = kind === "katalog" ? "private" : "public";

  const storeId = firstSet(CANDIDATES[kind].storeId);
  const token = firstSet(CANDIDATES[kind].token);
  let config: StoreConfig | null = null;

  /*
   * OIDC yolu: store kimliği yeterli.
   *
   * `process.env.VERCEL_OIDC_TOKEN` BURADA ARANMAZ. Vercel üretimde
   * OIDC jetonunu ortam değişkeni olarak değil, İSTEK BAŞLIĞI olarak
   * veriyor; SDK onu şuradan okuyor (@vercel/oidc):
   *
   *   getContext().headers?.["x-vercel-oidc-token"]
   *     ?? process.env.VERCEL_OIDC_TOKEN
   *
   * Yani env değişkeni yalnızca yerel geliştirmede (`vercel env pull`
   * sonrası) devreye giren bir yedek. Onu ön koşul saymak, OIDC açık
   * ve çalışır durumdayken store'u "yapılandırılmamış" göstermeye yol
   * açıyordu. Jetonu bulmak SDK'nın işi; bizim işimiz doğru store
   * kimliğini vermek.
   */
  if (storeId) {
    config = {
      kind,
      access,
      storeId: storeId.value,
      resolvedFrom: [storeId.name, "OIDC (istek başlığı ya da env)"],
    };
  } else if (token) {
    // Vercel dışında ya da OIDC kapalıyken statik read-write token
    config = { kind, access, token: token.value, resolvedFrom: [token.name] };
  }

  if (!config) return null;

  /*
   * Emniyet: görsel store'u kataloğunkiyle AYNI store'a çözülmemeli.
   * Kapaklar public store'a, katalog JSON'u private store'a ait; ikisi
   * aynı olsaydı kapaklar private depoya yazılır ve silme işlemi
   * katalog nesnesine dokunabilirdi.
   */
  if (kind === "gorsel") {
    const katalog = resolveStore("katalog");
    const ayni =
      katalog &&
      ((config.storeId && config.storeId === katalog.storeId) ||
        (config.token && config.token === katalog.token));
    if (ayni) return null;
  }

  return config;
}

export const isBlobConfigured = (kind: StoreKind) => resolveStore(kind) !== null;

/** Bir store'un kurulum durumu — teşhis için */
export type StoreStatus =
  | { durum: "bagli"; kaynak: string[] }
  /** Görsel store'u kataloğunkiyle aynı store'a çözülüyor */
  | { durum: "katalogla-ayni"; storeIdVar: string }
  | { durum: "yok" };

/**
 * Bir store'un neden çözülemediğini AYIRT EDER.
 *
 * `resolveStore` yalnızca "oldu / olmadı" döndürüyor; oysa
 * "store id var ama kimlik yok" ile "hiçbir şey yok" çok farklı iki
 * sorun ve çözümleri de farklı. Panel bu ayrımı gösteriyor.
 */
export function describeStore(kind: StoreKind): StoreStatus {
  const resolved = resolveStore(kind);
  if (resolved) return { durum: "bagli", kaynak: resolved.resolvedFrom };

  const storeId = firstSet(CANDIDATES[kind].storeId);
  if (!storeId) return { durum: "yok" };

  // Store kimliği var ama çözülemedi -> tek olasılık: katalogla aynı store
  return { durum: "katalogla-ayni", storeIdVar: storeId.name };
}

/**
 * Kurulum teşhisi — YALNIZCA DEĞİŞKEN ADLARI, hiçbir değer okunmaz.
 *
 * `gorulenAdlar` filtresi bilerek GENİŞ: Vercel öneki `BLOB_`'un yerine
 * koyduğu için `GORSEL_STORE_ID` gibi adlarda "BLOB" geçmiyor. Dar bir
 * filtre bu değişkenleri gizler ve "ortamda yok" sanılmasına yol açar.
 */
export function storageDiagnostics() {
  return {
    katalog: describeStore("katalog"),
    gorsel: describeStore("gorsel"),
    /** Kimlik kaynakları ortamda var mı (yalnızca varlık bilgisi) */
    kimlik: {
      oidc: Boolean(process.env.VERCEL_OIDC_TOKEN),
      tokenAdlari: Object.keys(process.env)
        .filter((k) => /READ_WRITE_TOKEN$/i.test(k))
        .sort(),
    },
    gorulenAdlar: Object.keys(process.env)
      .filter((k) => /BLOB|OIDC|STORE_ID|READ_WRITE_TOKEN|WEBHOOK_PUBLIC_KEY/i.test(k))
      .sort(),
    aranan: CANDIDATES,
    /** Canlıda hangi commit çalışıyor — Vercel otomatik yazar */
    dagitim: {
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      ortam: process.env.VERCEL_ENV ?? null,
    },
  };
}

/** SDK çağrılarına eklenecek kimlik seçenekleri */
function auth(config: StoreConfig) {
  // `token` ve `storeId` birbirini dışlar: OIDC varsa storeId, yoksa token.
  return config.storeId ? { storeId: config.storeId } : { token: config.token };
}

/* ------------------------------------------------------------------ */
/*  Düşük seviye işlemler                                              */
/* ------------------------------------------------------------------ */

export interface StoredObject {
  text: string;
  /** Koşullu yazmaya verilebilir sürüm damgası — META API kaynaklı */
  etag: string;
}

/**
 * Bir nesnenin SÜRÜM DAMGASI.
 *
 * ÖNEMLİ — buradaki kaynak seçimi bir hata düzeltmesidir:
 *
 * SDK'da ETag iki ayrı yerden geliyor ve İKİSİ AYNI DEĞER DEĞİL.
 *   - `head()` / `put()` / `list()` / `copy()` → Blob API'sinin JSON
 *     gövdesindeki `etag`. `x-if-match` başlığı bununla karşılaştırılır.
 *     SDK tip tanımlarında hepsinin başında şu not var:
 *     "Can be used with `ifMatch` for conditional writes."
 *   - `get()` → içeriği SUNAN uç noktanın HTTP `etag` YANIT BAŞLIĞI
 *     (`response.headers.get("etag")`). Tip tanımında o not YOK.
 *     Bu değer tırnaklı/zayıf (`W/`) biçimde olabiliyor ve sıkıştırılmış
 *     yanıtlarda dönüştürülüyor.
 *
 * Katalog ~500 KB'lık bir JSON; sıkıştırılarak sunuluyor. `get()`'in
 * başlıktan okuduğu damga koşullu yazmaya verildiğinde Blob API'si onu
 * ASLA eşleştiremiyordu: tek sekmede, hiçbir değişiklik olmadan yapılan
 * her kayıt 409 dönüyordu. Yerel sürücüde damgayı iki tarafta da biz
 * hesapladığımız için sorun orada hiç görünmüyordu.
 *
 * Bu yüzden damga artık YALNIZCA `head()`'den alınır.
 */
export async function readVersion(
  config: StoreConfig,
  pathname: string,
): Promise<string | null> {
  try {
    const meta = await head(pathname, auth(config));
    return meta.etag;
  } catch (error) {
    if (error instanceof BlobNotFoundError) return null;
    throw error;
  }
}

/**
 * Metin içerikli bir nesnenin İÇERİĞİ.
 *
 * `useCache: false` — okumanın HER ZAMAN en güncel sürümü görmesi için.
 * CDN'in 60 saniyeye kadar süren yayılma gecikmesi burada kabul
 * edilebilir değil.
 */
export async function readText(
  config: StoreConfig,
  pathname: string,
): Promise<string | null> {
  const result = await get(pathname, {
    access: config.access,
    useCache: false,
    ...auth(config),
  });
  if (!result || result.statusCode !== 200) return null;
  return new Response(result.stream).text();
}

/**
 * İçerik + koşullu yazmada kullanılabilir sürüm damgası.
 *
 * SIRA ÖNEMLİ: önce damga, sonra içerik. Arada başka bir yazma
 * girerse elimizde ESKİ damga + YENİ içerik kalır ve sonraki koşullu
 * yazma başarısız olur — yani güvenli yöne, "çakışma" tarafına düşeriz.
 * Ters sırada (önce içerik, sonra damga) eski içerik yeni damgayla
 * eşleşir ve araya giren yazma SESSİZCE ezilirdi.
 */
export async function readVersioned(
  config: StoreConfig,
  pathname: string,
): Promise<StoredObject | null> {
  const etag = await readVersion(config, pathname);
  if (etag === null) return null;
  const text = await readText(config, pathname);
  if (text === null) return null;
  return { text, etag };
}

export class PreconditionFailed extends Error {
  constructor() {
    super("Depodaki sürüm değişmiş");
    this.name = "PreconditionFailed";
  }
}

/**
 * Metin yazar. `ifMatch` verilirse koşullu yazma yapılır: nesne o
 * ETag'den beri değiştiyse yazma GERÇEKLEŞMEZ ve PreconditionFailed
 * fırlatılır. Kaybedilen güncelleme bu sayede mimari olarak imkânsız.
 *
 * `ifMatch: null` "nesne henüz yok" anlamına gelir; bu durumda
 * `allowOverwrite` kapalı bırakılır, yani araya başka bir yazma
 * girdiyse yine hata alınır.
 *
 * `ifMatch` BİLEREK zorunlu: opsiyonel bırakılsaydı, unutulan tek bir
 * çağrı koşulsuz üzerine yazarak kaybedilen-güncelleme korumasını
 * sessizce kapatırdı.
 */
export async function writeText(
  config: StoreConfig,
  pathname: string,
  text: string,
  options: { ifMatch: string | null; contentType?: string; cacheControlMaxAge?: number },
): Promise<StoredObject> {
  const { ifMatch, contentType = "application/json", cacheControlMaxAge } = options;
  try {
    const result = await put(pathname, text, {
      access: config.access,
      contentType,
      addRandomSuffix: false,
      allowOverwrite: ifMatch !== null,
      ...(ifMatch ? { ifMatch } : {}),
      ...(cacheControlMaxAge !== undefined ? { cacheControlMaxAge } : {}),
      ...auth(config),
    });
    return { text, etag: result.etag };
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw new PreconditionFailed();
    throw error;
  }
}

/**
 * İkili dosya yazar. Kapaklar için `addRandomSuffix: true` kullanılır:
 * her yükleme yeni bir URL üretir, böylece CDN önbelleği hiç bayatlamaz
 * ("blob'ları değişmez kabul et" tavsiyesi). Eski dosya silme işi
 * çağırana bırakılır — katalog kaydı BAŞARILI olduktan sonra.
 */
export async function writeBinary(
  config: StoreConfig,
  pathname: string,
  body: Uint8Array,
  contentType: string,
): Promise<{ url: string; pathname: string }> {
  const result = await put(pathname, Buffer.from(body), {
    access: config.access,
    contentType,
    addRandomSuffix: true,
    ...auth(config),
  });
  return { url: result.url, pathname: result.pathname };
}

export async function remove(config: StoreConfig, urlOrPathname: string) {
  await del(urlOrPathname, auth(config));
}
