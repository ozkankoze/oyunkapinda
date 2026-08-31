"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { KeyRound, Loader2, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

/**
 * Yönetim girişi.
 *
 * Şifre yalnızca POST gövdesinde gider; cevapta hiçbir sır dönmez.
 * Başarılı girişte sunucu HttpOnly çerezi yazar ve sayfa yenilenir —
 * oturum bilgisi istemcide hiç tutulmaz.
 */
export function AdminLogin() {
  const router = useRouter();
  const [sifre, setSifre] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/yonetim/oturum", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sifre }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Giriş yapılamadı.");
        setSifre("");
        return;
      }
      router.refresh();
    } catch {
      setError("Sunucuya ulaşılamadı.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-line bg-surface p-7 shadow-[var(--shadow-card)]">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo className="mb-4" />
          <h1 className="text-xl">Yönetim girişi</h1>
          <p className="mt-1.5 text-[13px] text-muted">
            Devam etmek için yönetici şifresini girin.
          </p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="block">
            <span className="mb-1.5 block text-[11px] uppercase tracking-wider text-muted-dark">
              Şifre
            </span>
            <div className="relative">
              <KeyRound
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="password"
                value={sifre}
                onChange={(e) => setSifre(e.target.value)}
                autoFocus
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-line bg-surface-2 py-2.5 pl-9 pr-3 text-[14px] text-fg outline-none transition-colors focus-visible:border-primary"
              />
            </div>
          </label>

          {error ? (
            <p role="alert" className="rounded-lg border border-danger/40 bg-danger-soft px-3 py-2 text-[13px] text-danger">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy || sifre.length === 0}
            className={cn(
              "mt-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-all",
              busy || sifre.length === 0
                ? "cursor-not-allowed border border-line bg-surface-2 text-muted-dark"
                : "bg-primary text-white hover:brightness-110",
            )}
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            Giriş yap
          </button>
        </form>
      </div>

      <p className="mt-4 flex items-start gap-2 px-1 text-[12px] leading-relaxed text-muted-dark">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Oturum 8 saat geçerlidir ve yalnızca HttpOnly bir çerezde tutulur.
      </p>
    </div>
  );
}
