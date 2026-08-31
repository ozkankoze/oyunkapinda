import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Yönetim paneli kimlik doğrulaması.
 *
 * Kütüphane yok, JWT yok. İmzalı ve süreli bir HttpOnly çerez:
 *
 *     ok_admin = v1.<bitiş-zamanı>.<HMAC-SHA256 imza>
 *
 * İmza anahtarı ADMIN_PASSWORD'den türetilir. Bunun iki faydası var:
 * ikinci bir sır yönetmiyoruz ve şifre değiştirildiğinde tüm mevcut
 * oturumlar kendiliğinden geçersiz oluyor.
 *
 * Çerezde kullanıcı adı, rol, şifre ya da şifrenin özeti TAŞINMAZ.
 * Çalınan bir çerez ne şifreyi ele verir ne de süresiz yaşar.
 *
 * Bu dosya YALNIZCA sunucuda çalışmalı. `node:crypto` importu bunu
 * pratikte zorlar, ama tek güvence bu değil: sır yalnızca burada
 * okunuyor, hiçbir bileşene prop olarak geçmiyor ve hiçbir cevaba
 * konmuyor.
 */

const COOKIE_NAME = "ok_admin";
const SESSION_SECONDS = 8 * 60 * 60; // 8 saat
const KEY_INFO = "oyunkapinda-admin-session-v1";
const IS_PRODUCTION = process.env.NODE_ENV === "production";

/* ------------------------------------------------------------------ */
/*  Şifre                                                              */
/* ------------------------------------------------------------------ */

function adminPassword() {
  const value = process.env.ADMIN_PASSWORD;
  return value && value.length > 0 ? value : null;
}

/** ADMIN_PASSWORD tanımlı mı? Değer hiçbir yere sızmaz. */
export function hasAdminPassword() {
  return adminPassword() !== null;
}

/**
 * Sabit zamanlı karşılaştırma.
 * İki taraf da SHA-256'dan geçirilir: uzunlukları her zaman eşit olur,
 * böylece `timingSafeEqual` uzunluk sızdırmadan çalışır.
 */
export function verifyPassword(candidate: string) {
  const secret = adminPassword();
  if (!secret) return false;
  const a = createHash("sha256").update(candidate, "utf8").digest();
  const b = createHash("sha256").update(secret, "utf8").digest();
  return timingSafeEqual(a, b);
}

/* ------------------------------------------------------------------ */
/*  Oturum jetonu                                                      */
/* ------------------------------------------------------------------ */

function sessionKey(secret: string) {
  return createHmac("sha256", secret).update(KEY_INFO).digest();
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", sessionKey(secret)).update(payload).digest("base64url");
}

export function createSessionValue() {
  const secret = adminPassword();
  if (!secret) throw new Error("ADMIN_PASSWORD tanımlı değil");
  const payload = `v1.${Math.floor(Date.now() / 1000) + SESSION_SECONDS}`;
  return `${payload}.${sign(payload, secret)}`;
}

function isValidSession(value: string | undefined) {
  const secret = adminPassword();
  if (!secret || !value) return false;

  const parts = value.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;

  const expiry = Number(parts[1]);
  if (!Number.isFinite(expiry) || expiry <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(`v1.${parts[1]}`, secret), "utf8");
  const received = Buffer.from(parts[2], "utf8");
  if (expected.length !== received.length) return false;
  return timingSafeEqual(expected, received);
}

/* ------------------------------------------------------------------ */
/*  Sunucu tarafı kontroller                                           */
/* ------------------------------------------------------------------ */

/** Sayfa ve rota işleyicilerinde kullanılan tek kontrol noktası. */
export async function isAuthenticated() {
  if (!hasAdminPassword()) return false;
  const jar = await cookies();
  return isValidSession(jar.get(COOKIE_NAME)?.value);
}

export async function startSession() {
  const jar = await cookies();
  jar.set(COOKIE_NAME, createSessionValue(), {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: IS_PRODUCTION,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * API uçları için kapı.
 *
 * - ADMIN_PASSWORD yoksa 404: rotanın varlığı bile sızdırılmaz.
 * - Oturum yoksa 401.
 * - Uygunsa null döner ve işleyici devam eder.
 *
 * Her rota işleyicisi bunu KENDİ İÇİNDE çağırır. Middleware'e
 * güvenilmiyor: tek bir bypass tüm korumayı düşürürdü.
 */
export async function guardAdminApi(): Promise<Response | null> {
  if (!hasAdminPassword()) return new Response(null, { status: 404 });
  if (!(await isAuthenticated())) {
    return Response.json({ error: "Yetkisiz" }, { status: 401 });
  }
  return null;
}

/**
 * Durum değiştiren isteklerde köken denetimi.
 * SameSite=Lax zaten çapraz site POST/PUT'a çerez göndermiyor; bu
 * ikinci katman.
 */
export function checkOrigin(request: Request): Response | null {
  const origin = request.headers.get("origin");
  if (!origin) return null; // aynı köken fetch'lerinde bulunmayabilir

  // Proxy arkasında `host` dağıtım adresi, `x-forwarded-host` ise özel
  // alan adı olabiliyor; ikisinden biri eşleşirse yeterli. Aksi halde
  // canlıda teşhisi zor bir 403 çıkardı.
  const allowed = [request.headers.get("host"), request.headers.get("x-forwarded-host")].filter(
    (h): h is string => Boolean(h),
  );
  try {
    if (!allowed.includes(new URL(origin).host)) {
      return Response.json({ error: "Geçersiz köken" }, { status: 403 });
    }
  } catch {
    return Response.json({ error: "Geçersiz köken" }, { status: 403 });
  }
  return null;
}

/* ------------------------------------------------------------------ */
/*  Kaba kuvvet frenlemesi                                             */
/* ------------------------------------------------------------------ */

/**
 * Basit bellek içi sayaç.
 *
 * DÜRÜST SINIRLAR:
 *  - Serverless'ta her fonksiyon örneğinin kendi sayacı olur; dağıtık
 *    denemeyi tam durdurmaz.
 *  - Asıl koruma güçlü bir ADMIN_PASSWORD.
 */
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

function prune(now: number) {
  if (attempts.size < 500) return;
  for (const [key, entry] of attempts) if (entry.resetAt < now) attempts.delete(key);
}

export function rateLimit(key: string) {
  const now = Date.now();
  prune(now);
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true as const };
  }
  entry.count += 1;
  if (entry.count > MAX_ATTEMPTS) {
    return { allowed: false as const, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true as const };
}

/** Başarılı girişte sayacı sıfırla — meşru kullanıcı kendini kilitlemesin */
export function clearRateLimit(key: string) {
  attempts.delete(key);
}

/**
 * İstemci anahtarı.
 *
 * `x-vercel-forwarded-for` platform tarafından yazılır ve istemci
 * tarafından taklit EDİLEMEZ; önce o denenir. Yoksa `x-forwarded-for`
 * kullanılır (proxy arkasında değilken taklit edilebilir, bu yüzden
 * ikinci sırada). Hiçbiri yoksa SABİT bir anahtara düşülür: böylece
 * sınır en azından genel olarak uygulanır — rastgele anahtar üretmek
 * sınırı tamamen devre dışı bırakırdı.
 */
export function clientKey(request: Request) {
  const vercel = request.headers.get("x-vercel-forwarded-for");
  if (vercel) return `v:${vercel.split(",")[0]!.trim()}`;
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return `f:${forwarded.split(",")[0]!.trim()}`;
  return "genel";
}

/** Hatalı denemede sabit gecikme — zamanlama farkını da düzler */
export const failureDelay = () => new Promise((r) => setTimeout(r, 400));
