"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Check, Users, Zap } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useCart, useFavorites, useHydrated } from "@/lib/store";
import { ProductBadge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";

const PLATFORM_LABELS: Record<string, string> = {
  pc: "PC",
  steam: "Steam",
  playstation: "PS4 / PS5",
  xbox: "Xbox",
  ea: "EA",
  ubisoft: "Ubisoft",
  "microsoft-store": "MS Store",
  epic: "Epic",
};

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const add = useCart((s) => s.add);
  const favIds = useFavorites((s) => s.ids);
  const toggleFav = useFavorites((s) => s.toggle);
  const hydrated = useHydrated();
  const [justAdded, setJustAdded] = useState(false);

  const isFav = hydrated && favIds.includes(product.id);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    add(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  function handleFav(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleFav(product.id);
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface",
        "shadow-[var(--shadow-card)] transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-line-accent hover:shadow-[var(--shadow-lift)]",
        "focus-within:-translate-y-1 focus-within:border-line-accent",
      )}
    >
      {/* Kapak */}
      <Link
        href={`/urun/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden bg-surface-2"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {/* Alt karartma — rozet ve fiyat okunabilirliği için */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Sol üst rozetler */}
        <div className="absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {product.badge ? <ProductBadge kind={product.badge} /> : null}
          {product.discount > 0 ? (
            <span className="rounded-md bg-danger px-2 py-0.5 text-[11px] font-bold text-white tabular-nums shadow-lg">
              %{product.discount}
            </span>
          ) : null}
        </div>

        {/* Platform etiketi */}
        <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
          {PLATFORM_LABELS[product.platform[0]] ?? product.platform[0]}
        </span>
      </Link>

      {/* Favori butonu — kapağın üstünde, her zaman erişilebilir */}
      <button
        type="button"
        onClick={handleFav}
        aria-label={isFav ? `${product.title} favorilerden çıkar` : `${product.title} favorilere ekle`}
        aria-pressed={isFav}
        className={cn(
          "absolute right-2.5 top-2.5 z-10 grid h-8 w-8 place-items-center rounded-full",
          "border border-white/15 bg-black/45 backdrop-blur-sm transition-all duration-200",
          "hover:scale-110 hover:border-danger/60 hover:bg-black/70",
          isFav && "border-danger/60 bg-danger/20",
        )}
      >
        <Heart
          className={cn(
            "h-4 w-4 transition-colors",
            isFav ? "fill-danger text-danger" : "text-white/80",
          )}
        />
      </button>

      {/* Gövde */}
      <div className="flex flex-1 flex-col gap-2.5 p-3.5">
        <div className="flex-1">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-fg">
            <Link
              href={`/urun/${product.slug}`}
              className="outline-none after:absolute after:inset-0 after:content-[''] hover:text-primary focus-visible:text-primary"
            >
              {product.title}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-muted">{product.blurb}</p>
        </div>

        <Rating value={product.rating} count={product.ratingCount} />

        {/* Paylaşım şeffaflığı — rakiplerde olmayan ayrıştırıcı bilgi */}
        {product.sharing ? (
          <div className="flex items-center gap-1.5 text-[11px] text-muted">
            <Users className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              {product.sharing.max} kişilik hesap ·{" "}
              <span className="font-semibold text-fg-secondary tabular-nums">
                {product.sharing.used}/{product.sharing.max} dolu
              </span>
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-[11px] text-muted">
            <Zap className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span>{product.delivery ?? "Anında teslimat"}</span>
          </div>
        )}

        <Price price={product.price} oldPrice={product.oldPrice} size="md" />

        {/* Sepete ekle — z-10 ile başlık linkinin kapsayıcı alanının üstünde kalır */}
        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            "relative z-10 mt-0.5 inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl",
            "text-[13px] font-semibold transition-all duration-200",
            justAdded
              ? "bg-success text-[#06231a]"
              : "bg-surface-3 text-fg-secondary hover:bg-brand-gradient hover:text-[#07121a]",
          )}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" /> Sepete eklendi
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" /> Sepete ekle
            </>
          )}
        </button>
      </div>
    </article>
  );
}

/** Yükleme iskeleti — grid'in yüksekliğini korur */
export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="skeleton aspect-[3/4] w-full" />
      <div className="flex flex-col gap-2.5 p-3.5">
        <div className="skeleton h-4 w-4/5 rounded" />
        <div className="skeleton h-3 w-3/5 rounded" />
        <div className="skeleton h-3 w-2/5 rounded" />
        <div className="skeleton h-6 w-1/2 rounded" />
        <div className="skeleton h-9 w-full rounded-xl" />
      </div>
    </div>
  );
}
