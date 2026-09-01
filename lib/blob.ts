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

import { get, put, del, BlobPreconditionFailedError } from "@vercel/blob";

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
  const resolvedFrom: string[] = [];

  const storeId = firstSet(CANDIDATES[kind].storeId);
  const hasOidc = Boolean(process.env.VERCEL_OIDC_TOKEN);
  let config: StoreConfig | null = null;

  if (storeId && hasOidc) {
    resolvedFrom.push(storeId.name, "VERCEL_OIDC_TOKEN");
    config = { kind, access, storeId: storeId.value, resolvedFrom };
  } else {
    const token = firstSet(CANDIDATES[kind].token);
    if (token) {
      resolvedFrom.push(token.name);
      config = { kind, access, token: token.value, resolvedFrom };
    }
  }

  if (!config) return null;

  /*
   * Emniyet: görsel store'u kataloğunkiyle AYNI store'a çözülmemeli.
   * Kapaklar public store'a, katalog JSON'u private store'a ait; ikisi
   * aynı olsaydı kapaklar private depoya yazılır ve silme işlemi
   * katalog nesnesine dokunabilirdi. Böyle bir yapılandırmayı
   * "yapılandırılmamış" saymak sessizce yanlış yere yazmaktan iyidir.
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

/**
 * Kurulum teşhisi — YALNIZCA DEĞİŞKEN ADLARI.
 *
 * Store bağlandığında Vercel'in hangi adları yazdığı önek ayarına göre
 * değişiyor. Bu fonksiyon, sunucunun ortamda GÖRDÜĞÜ depolama ile
 * ilgili değişken adlarını listeler ki "neden bulamıyor" sorusu
 * tahminle değil bakarak çözülsün.
 *
 * Hiçbir DEĞER döndürülmez; yalnızca adlar. Çıktısı sadece kimliği
 * doğrulanmış yöneticiye gösterilir.
 */
export function storageDiagnostics() {
  return {
    katalog: resolveStore("katalog")?.resolvedFrom ?? null,
    gorsel: resolveStore("gorsel")?.resolvedFrom ?? null,
    /** Ortamda görünen depolamayla ilgili değişken ADLARI */
    gorulenAdlar: Object.keys(process.env)
      .filter((k) => /BLOB|VERCEL_OIDC/i.test(k))
      .sort(),
    /** lib/blob.ts'in aradığı adlar */
    aranan: CANDIDATES,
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
  etag: string;
}

/**
 * Metin içerikli bir nesneyi okur.
 *
 * `useCache: false` — panelin ve kaydetme akışının HER ZAMAN en güncel
 * sürümü görmesi için. CDN'in 60 saniyeye kadar süren yayılma
 * gecikmesi burada kabul edilebilir değil: bayat okuma, bayat ETag ve
 * gereksiz 409 demek olurdu.
 */
export async function readText(
  config: StoreConfig,
  pathname: string,
): Promise<StoredObject | null> {
  const result = await get(pathname, {
    access: config.access,
    useCache: false,
    ...auth(config),
  });
  if (!result || result.statusCode !== 200) return null;
  return { text: await new Response(result.stream).text(), etag: result.blob.etag };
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
