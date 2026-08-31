import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import { DiscountBadge } from "./Badge";

export function Price({
  price,
  oldPrice,
  discount,
  size = "md",
  className,
}: {
  price: number;
  oldPrice?: number | null;
  discount?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: { now: "text-base", was: "text-[11px]" },
    md: { now: "text-lg", was: "text-xs" },
    lg: { now: "text-3xl", was: "text-sm" },
  } as const;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      {oldPrice ? (
        <span className={cn("text-muted-dark line-through tabular-nums", sizes[size].was)}>
          {formatPrice(oldPrice)}
        </span>
      ) : null}
      <span className={cn("font-display font-bold text-fg tabular-nums", sizes[size].now)}>
        {formatPrice(price)}
      </span>
      {discount ? <DiscountBadge value={discount} /> : null}
    </div>
  );
}
