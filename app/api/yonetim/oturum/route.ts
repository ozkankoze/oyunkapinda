import {
  checkOrigin,
  clearRateLimit,
  clientKey,
  endSession,
  failureDelay,
  hasAdminPassword,
  rateLimit,
  startSession,
  verifyPassword,
} from "@/lib/admin-auth";

/**
 * Oturum açma / kapatma.
 *
 * ADMIN_PASSWORD tanımlı değilse uç hiç yokmuş gibi 404 döner.
 * Hata mesajları jeneriktir; şifre hiçbir cevapta ya da logda geçmez.
 */

export const runtime = "nodejs";

const notFound = () => new Response(null, { status: 404 });

export async function POST(request: Request) {
  if (!hasAdminPassword()) return notFound();

  const origin = checkOrigin(request);
  if (origin) return origin;

  const key = clientKey(request);
  const limit = rateLimit(key);
  if (!limit.allowed) {
    return Response.json(
      { error: "Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin." },
      { status: 429, headers: { "retry-after": String(limit.retryAfter) } },
    );
  }

  let sifre = "";
  try {
    const body = (await request.json()) as { sifre?: unknown };
    if (typeof body.sifre === "string") sifre = body.sifre;
  } catch {
    // gövde okunamadı — aşağıdaki jenerik hataya düşer
  }

  if (!sifre || !verifyPassword(sifre)) {
    await failureDelay();
    return Response.json({ error: "Şifre hatalı." }, { status: 401 });
  }

  clearRateLimit(key);
  await startSession();
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  // POST ile aynı: şifre tanımlı değilse uç hiç yokmuş gibi davranır.
  if (!hasAdminPassword()) return notFound();

  const origin = checkOrigin(request);
  if (origin) return origin;
  await endSession();
  return Response.json({ ok: true });
}
