import type { Product } from "@/lib/types";

/**
 * Yönetim panelinden gelen ürün kaydının doğrulanması.
 *
 * Bağımsız bir doğrulama kütüphanesi eklemek yerine elle yazıldı:
 * kurallar birkaç alandan ibaret ve projede zaten sıfır ekstra
 * bağımlılık hedefi var. Doğrulama YAZMA tarafında yapılıyor; böylece
 * data/products.json dosyasına asla geçersiz bir kayıt düşmüyor ve
 * okuma tarafındaki tip daraltması güvenli kalıyor.
 */

export const PLATFORM_IDS = [
  "pc",
  "steam",
  "playstation",
  "xbox",
  "ea",
  "ubisoft",
  "microsoft-store",
  "epic",
] as const;

export const CATEGORY_IDS = [
  "playstation",
  "combo-paketler",
  "dijital-yazilim",
  "abonelikler",
  "firsat-paketleri",
  "sosyal-medya",
] as const;

export const BADGE_KINDS = ["yeni", "on-siparis", "cok-satan", "firsat", "stok-az"] as const;

/** Panelden gelen ham kayıt — image alanı zorunlu değil */
export type ProductInput = Omit<Product, "discount" | "image"> & { image?: string };

type Issue = string;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function num(value: unknown, field: string, issues: Issue[], opts: { min?: number; max?: number } = {}) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    issues.push(`${field}: sayı olmalı`);
    return;
  }
  if (opts.min !== undefined && value < opts.min) issues.push(`${field}: ${opts.min} değerinden küçük olamaz`);
  if (opts.max !== undefined && value > opts.max) issues.push(`${field}: ${opts.max} değerinden büyük olamaz`);
}

function str(value: unknown, field: string, issues: Issue[], opts: { max?: number } = {}) {
  if (typeof value !== "string" || value.trim() === "") {
    issues.push(`${field}: boş olamaz`);
    return;
  }
  if (opts.max && value.length > opts.max) issues.push(`${field}: en fazla ${opts.max} karakter`);
}

/**
 * Görsel adresi doğrulaması.
 *
 * İki biçim kabul edilir:
 *  - `/art/<dosya>`  → repodaki tohum kapaklar ve yerel geliştirme yüklemeleri
 *  - `https://<store>.public.blob.vercel-storage.com/...` → canlıdaki yüklemeler
 *
 * Başka hiçbir host kabul edilmez; `next.config.ts` içindeki
 * `images.remotePatterns` ile birebir aynı kısıt.
 */
const LOCAL_IMAGE = /^\/art\/[a-z0-9][a-z0-9._-]*\.(svg|png|jpg|jpeg|webp|avif)$/i;
const BLOB_IMAGE =
  /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[A-Za-z0-9/._-]+\.(png|jpg|jpeg|webp|avif)$/i;

export function isSafeImagePath(value: string) {
  return LOCAL_IMAGE.test(value) || BLOB_IMAGE.test(value);
}

export function validateProduct(raw: unknown, index: number): Issue[] {
  const at = `#${index + 1}`;
  if (!isPlainObject(raw)) return [`${at}: kayıt bir nesne olmalı`];
  const issues: Issue[] = [];
  const p = raw;

  if (typeof p.id !== "string" || !/^p\d{2,4}$/.test(p.id)) issues.push(`${at} id: p01 biçiminde olmalı`);
  str(p.title, `${at} başlık`, issues, { max: 120 });
  if (typeof p.slug !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) {
    issues.push(`${at} slug: yalnızca küçük harf, rakam ve tire içerebilir`);
  }
  str(p.blurb, `${at} kısa açıklama`, issues, { max: 160 });

  if (!Array.isArray(p.platform) || p.platform.length === 0) {
    issues.push(`${at} platform: en az bir platform seçilmeli`);
  } else if (p.platform.some((x) => !PLATFORM_IDS.includes(x as (typeof PLATFORM_IDS)[number]))) {
    issues.push(`${at} platform: tanınmayan değer`);
  }

  if (!CATEGORY_IDS.includes(p.category as (typeof CATEGORY_IDS)[number])) {
    issues.push(`${at} kategori: tanınmayan değer`);
  }

  if (p.oldPrice !== null) num(p.oldPrice, `${at} liste fiyatı`, issues, { min: 0, max: 1_000_000 });
  num(p.price, `${at} fiyat`, issues, { min: 0, max: 1_000_000 });
  if (typeof p.oldPrice === "number" && typeof p.price === "number" && p.oldPrice > 0 && p.oldPrice <= p.price) {
    issues.push(`${at} liste fiyatı: satış fiyatından yüksek olmalı (indirim görünmesi için)`);
  }
  num(p.rating, `${at} puan`, issues, { min: 0, max: 5 });
  num(p.ratingCount, `${at} değerlendirme sayısı`, issues, { min: 0 });
  num(p.stock, `${at} stok`, issues, { min: 0 });

  if (p.badge !== undefined && !BADGE_KINDS.includes(p.badge as (typeof BADGE_KINDS)[number])) {
    issues.push(`${at} rozet: tanınmayan değer`);
  }
  if (p.description !== undefined && typeof p.description !== "string") {
    issues.push(`${at} açıklama: metin olmalı`);
  }
  if (p.delivery !== undefined && typeof p.delivery !== "string") {
    issues.push(`${at} teslimat: metin olmalı`);
  }
  if (p.warrantyMonths !== undefined) num(p.warrantyMonths, `${at} garanti`, issues, { min: 0, max: 120 });

  if (p.tags !== undefined) {
    if (!Array.isArray(p.tags) || p.tags.some((t) => typeof t !== "string")) {
      issues.push(`${at} etiketler: metin listesi olmalı`);
    }
  }

  if (p.sharing !== undefined) {
    if (!isPlainObject(p.sharing)) {
      issues.push(`${at} paylaşım: nesne olmalı`);
    } else {
      num(p.sharing.max, `${at} paylaşım kapasitesi`, issues, { min: 1, max: 20 });
      num(p.sharing.used, `${at} paylaşım doluluk`, issues, { min: 0, max: 20 });
      if (
        typeof p.sharing.max === "number" &&
        typeof p.sharing.used === "number" &&
        p.sharing.used > p.sharing.max
      ) {
        issues.push(`${at} paylaşım: dolu sayısı kapasiteden büyük olamaz`);
      }
    }
  }

  if (p.image !== undefined) {
    if (typeof p.image !== "string" || !isSafeImagePath(p.image)) {
      issues.push(`${at} görsel: /art/ altında ya da Blob deposunda bir dosya olmalı`);
    }
  }

  return issues;
}

/** Tüm katalog — kayıt bazlı doğrulama + benzersizlik kontrolü */
export function validateCatalog(raw: unknown): { ok: true; products: ProductInput[] } | { ok: false; issues: Issue[] } {
  if (!Array.isArray(raw)) return { ok: false, issues: ["Katalog bir dizi olmalı"] };
  if (raw.length === 0) return { ok: false, issues: ["Katalog boş olamaz"] };

  const issues = raw.flatMap((item, i) => validateProduct(item, i));

  const ids = new Map<string, number>();
  const slugs = new Map<string, number>();
  raw.forEach((item, i) => {
    if (!isPlainObject(item)) return;
    if (typeof item.id === "string") {
      if (ids.has(item.id)) issues.push(`id "${item.id}" iki kez kullanılmış (#${ids.get(item.id)! + 1} ve #${i + 1})`);
      else ids.set(item.id, i);
    }
    if (typeof item.slug === "string") {
      if (slugs.has(item.slug)) issues.push(`slug "${item.slug}" iki kez kullanılmış`);
      else slugs.set(item.slug, i);
    }
  });

  if (issues.length > 0) return { ok: false, issues };
  return { ok: true, products: raw as ProductInput[] };
}

/** Alan sırasını sabit tutar — JSON diff'leri okunabilir kalsın diye */
const FIELD_ORDER: (keyof ProductInput)[] = [
  "id", "title", "slug", "image", "platform", "category", "oldPrice", "price",
  "rating", "ratingCount", "stock", "badge", "blurb", "description", "tags",
  "sharing", "warrantyMonths", "delivery",
];

export function normalizeProduct(p: ProductInput): ProductInput {
  const out = {} as Record<string, unknown>;
  for (const key of FIELD_ORDER) {
    const value = p[key];
    if (value === undefined) continue;
    if (typeof value === "string" && value.trim() === "" && key !== "blurb" && key !== "title") continue;
    out[key] = typeof value === "string" ? value.trim() : value;
  }
  return out as unknown as ProductInput;
}
