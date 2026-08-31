"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
   Saniyelik saat.

   Zaman React dışı bir kaynak, o yüzden useSyncExternalStore ile
   okunuyor: subscribe bir saniyelik interval kurar, getSnapshot o anki
   saniyeyi döner. Sunucuda null döndüğü için ilk render yer tutucu
   gösterir ve hidratasyon uyuşmazlığı olmaz.

   Efekt içinde setState çağrılmadığı için cascading render oluşmuyor.
   ------------------------------------------------------------------ */
function subscribeToSeconds(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** Saniyeye yuvarlanır; aynı saniye içinde referans değişmez. */
const getCurrentSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

function remaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    total: diff,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Gerçek zamanlı geri sayım.
 *
 * Sunucu ile istemcinin ilk render'ı aynı olsun diye mount öncesi
 * yer tutucu gösterilir — aksi halde hidratasyon uyuşmazlığı olur.
 */
export function Countdown({
  endsAt,
  className,
  compact = false,
}: {
  endsAt: string;
  className?: string;
  compact?: boolean;
}) {
  const target = new Date(endsAt).getTime();
  const currentSecond = useSyncExternalStore(
    subscribeToSeconds,
    getCurrentSecond,
    getServerSecond,
  );
  // Sunucuda (ve hidratasyon öncesi) null -> yer tutucu gösterilir.
  const time = currentSecond === null ? null : remaining(target);

  const units = time
    ? [
        { value: time.days, label: "gün", show: time.days > 0 },
        { value: time.hours, label: "saat", show: true },
        { value: time.minutes, label: "dk", show: true },
        { value: time.seconds, label: "sn", show: !compact || time.days === 0 },
      ].filter((u) => u.show)
    : [
        { value: null, label: "saat" },
        { value: null, label: "dk" },
        { value: null, label: "sn" },
      ];

  const ended = time !== null && time.total <= 0;

  if (ended) {
    return (
      <span className={cn("text-[12px] font-semibold text-muted", className)}>Kampanya bitti</span>
    );
  }

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      role="timer"
      aria-live="off"
      aria-label="Kampanyanın bitmesine kalan süre"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-1.5">
          <div className="flex min-w-[38px] flex-col items-center rounded-lg border border-line-strong bg-surface-2 px-1.5 py-1">
            <span className="font-display text-sm font-bold leading-none tabular-nums text-fg">
              {u.value === null ? "--" : String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[9px] uppercase tracking-wider text-muted-dark">
              {u.label}
            </span>
          </div>
          {i < units.length - 1 ? (
            <span className="text-muted-dark" aria-hidden="true">
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
