"use client";

import { Flame, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "oyunkapinda-notify-choice";

/**
 * Kampanya bildirimi izni.
 *
 * Not: Bu bir çerez onayı değil, bildirim tercihidir. KVKK/çerez
 * aydınlatması ayrı bir bileşen olarak eklenecek — bu ikisini
 * birleştirmek mevzuat açısından doğru olmaz.
 *
 * Tercih localStorage'da tutulur; okuma try/catch içinde çünkü
 * gizli sekmede veya site verisi engelliyse erişim hata fırlatabilir.
 */
export function CookiePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Depolamaya erişilemiyor — kullanıcıyı yine de rahatsız etmeyelim
      return;
    }
    if (choice) return;
    const id = window.setTimeout(() => setVisible(true), 2200);
    return () => window.clearTimeout(id);
  }, []);

  function decide(value: "allowed" | "dismissed") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // sessizce geç
    }
    setVisible(false);
  }

  return (
    <div
      role="region"
      aria-label="Kampanya bildirimleri"
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl",
        "border border-line-strong bg-surface p-4 shadow-[var(--shadow-lift)]",
        "transition-all duration-400 ease-out sm:bottom-6 sm:left-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <button
        type="button"
        onClick={() => decide("dismissed")}
        aria-label="Kapat"
        className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
          <Flame className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-fg">
            İndirimlerden ilk sen haberdar ol
          </p>
          <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
            Haftalık fırsatlar ve takip ettiğin oyunların indirimleri için bildirim gönderelim mi?
          </p>
        </div>
      </div>

      <div className="mt-3.5 flex gap-2">
        <button
          type="button"
          onClick={() => decide("dismissed")}
          className="h-9 flex-1 rounded-xl border border-line text-[13px] font-medium text-fg-secondary transition-colors hover:bg-surface-2"
        >
          Şimdi değil
        </button>
        <button
          type="button"
          onClick={() => decide("allowed")}
          className="h-9 flex-1 rounded-xl bg-brand-gradient text-[13px] font-semibold transition-opacity hover:brightness-110"
        >
          İzin ver
        </button>
      </div>
    </div>
  );
}
