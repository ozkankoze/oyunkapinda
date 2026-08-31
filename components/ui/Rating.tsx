import { Star } from "lucide-react";
import { cn, formatCompact } from "@/lib/utils";

export function Rating({
  value,
  count,
  showCount = true,
  className,
}: {
  value: number;
  count?: number;
  showCount?: boolean;
  className?: string;
}) {
  if (value <= 0) {
    return (
      <span className={cn("text-[11px] text-muted-dark", className)}>Henüz değerlendirilmedi</span>
    );
  }
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.5;

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`5 üzerinden ${value.toLocaleString("tr-TR")} puan`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full || (i === full && hasHalf);
          return (
            <Star
              key={i}
              className={cn(
                "h-3 w-3",
                filled ? "fill-accent text-accent" : "fill-transparent text-muted-dark",
              )}
              strokeWidth={2}
            />
          );
        })}
      </div>
      <span className="text-[11px] font-medium text-fg-secondary tabular-nums">
        {value.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
      </span>
      {showCount && count ? (
        <span className="text-[11px] text-muted-dark tabular-nums">({formatCompact(count)})</span>
      ) : null}
    </div>
  );
}
