"use client";

import { Heart } from "lucide-react";
import { useFavorites, useHydrated } from "@/lib/store";
import { cn } from "@/lib/utils";

/**
 * Bağımsız favori butonu — ürün detay sayfası için.
 * ProductCard'daki favori ikonu karta gömülü olduğu için ayrıldı;
 * ikisi de aynı useFavorites store'unu kullanır.
 */
export function FavoriteButton({
  productId,
  title,
  className,
}: {
  productId: string;
  title: string;
  className?: string;
}) {
  const ids = useFavorites((s) => s.ids);
  const toggle = useFavorites((s) => s.toggle);
  const hydrated = useHydrated();

  // Hidratasyon öncesi her zaman "eklenmemiş" görünür — sunucu HTML'i ile eşleşsin diye
  const isFav = hydrated && ids.includes(productId);

  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={isFav}
      aria-label={isFav ? `${title} favorilerden çıkar` : `${title} favorilere ekle`}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-all duration-200",
        isFav
          ? "border-danger/60 bg-danger-soft text-danger"
          : "border-line-strong text-fg-secondary hover:border-danger/50 hover:text-danger",
        className,
      )}
    >
      <Heart className={cn("h-4 w-4 transition-all", isFav && "fill-danger")} />
      <span className="whitespace-nowrap">{isFav ? "Favorilerde" : "Favorilere ekle"}</span>
    </button>
  );
}
