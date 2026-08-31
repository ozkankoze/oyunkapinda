"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw, TriangleAlert } from "lucide-react";

/**
 * Sayfa düzeyinde hata sınırı.
 * Bilinçli olarak sade tutuldu — global-error, loglama servisi veya
 * hata sınıflandırması bu aşamada kapsam dışı.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // İleride bir hata izleme servisine bağlanacak nokta
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-16 text-center sm:py-24">
      <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-danger/40 bg-danger-soft text-danger">
        <TriangleAlert className="h-6 w-6" aria-hidden="true" />
      </span>

      <h1 className="max-w-lg text-2xl leading-tight sm:text-3xl">Bir şeyler ters gitti</h1>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
        Sayfa yüklenirken beklenmeyen bir hata oluştu. Tekrar denemek çoğu zaman yeterli olur.
      </p>

      {error.digest ? (
        <p className="mt-3 font-mono text-[11px] text-muted-dark">Hata kodu: {error.digest}</p>
      ) : null}

      <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 text-[15px] font-semibold transition-all hover:brightness-110"
        >
          <RotateCcw className="h-4 w-4" />
          Tekrar dene
        </button>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line-strong px-6 text-[15px] font-semibold text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
        >
          <Home className="h-4 w-4" />
          Ana sayfa
        </Link>
      </div>
    </div>
  );
}
