"use client";

import { Check, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/store";
import { cn } from "@/lib/utils";

/** Kart dışında da kullanılabilen bağımsız sepete ekle butonu */
export function AddToCartButton({
  product,
  size = "md",
  className,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  const sizes = {
    sm: "h-9 text-[13px] rounded-xl",
    md: "h-10 text-sm rounded-xl",
    lg: "h-12 text-[15px] rounded-xl",
  } as const;

  return (
    <button
      type="button"
      onClick={() => {
        add(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 font-semibold transition-all duration-200",
        sizes[size],
        added
          ? "bg-success text-[#06231a]"
          : "bg-surface-3 text-fg-secondary hover:bg-brand-gradient hover:text-[#07121a]",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" /> Sepete eklendi
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" /> Sepete ekle
        </>
      )}
    </button>
  );
}
