import Link from "next/link";
import { ArrowRight, Home, SearchX } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const popular = CATEGORIES.slice(0, 6);

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-16 text-center sm:py-24">
      <div className="relative mb-8">
        <LogoMark size={64} className="opacity-25" />
        <span className="absolute -bottom-2 -right-2 grid h-9 w-9 place-items-center rounded-full border border-line-strong bg-surface text-danger">
          <SearchX className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <p className="mb-3 font-display text-[13px] font-bold uppercase tracking-[0.2em] text-primary">
        Hata 404
      </p>
      <h1 className="max-w-lg text-3xl leading-tight sm:text-4xl">Aradığınız sayfa burada değil</h1>
      <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
        Sayfa kaldırılmış, adresi değişmiş ya da hiç var olmamış olabilir. Aşağıdan devam
        edebilirsiniz.
      </p>

      <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 text-[15px] font-semibold transition-all hover:brightness-110"
        >
          <Home className="h-4 w-4" />
          Ana sayfaya dön
        </Link>
        <Link
          href="/kategoriler"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line-strong px-6 text-[15px] font-semibold text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
        >
          Tüm kategoriler
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-14 w-full max-w-3xl">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-dark">
          Popüler kategoriler
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {popular.map((c) => (
            <Link
              key={c.id}
              href={c.href}
              className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-3 text-left text-[13px] text-fg-secondary transition-all hover:-translate-y-0.5 hover:border-line-accent hover:text-fg"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-primary">
                <Icon name={c.icon} className="h-4 w-4" />
              </span>
              <span className="truncate">{c.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
