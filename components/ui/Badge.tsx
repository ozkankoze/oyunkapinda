import { cn } from "@/lib/utils";
import type { BadgeKind } from "@/lib/types";

const LABELS: Record<BadgeKind, string> = {
  yeni: "Yeni",
  "on-siparis": "Ön sipariş",
  "cok-satan": "Çok satan",
  firsat: "Fırsat",
  "stok-az": "Son birkaç adet",
};

const STYLES: Record<BadgeKind, string> = {
  yeni: "bg-success-soft text-success border-success/40",
  "on-siparis": "bg-secondary-soft text-secondary border-secondary/40",
  "cok-satan": "bg-primary-soft text-primary border-primary/40",
  firsat: "bg-accent/15 text-accent border-accent/40",
  "stok-az": "bg-danger-soft text-danger border-danger/40",
};

export function ProductBadge({ kind, className }: { kind: BadgeKind; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide backdrop-blur-sm",
        STYLES[kind],
        className,
      )}
    >
      {LABELS[kind]}
    </span>
  );
}

export function DiscountBadge({ value, className }: { value: number; className?: string }) {
  if (value <= 0) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-danger px-2 py-0.5 text-[11px] font-bold text-white tabular-nums",
        className,
      )}
    >
      %{value}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "primary" | "success" | "warning";
  className?: string;
}) {
  const tones = {
    neutral: "bg-surface-2 text-muted border-line",
    primary: "bg-primary-soft text-primary border-primary/40",
    success: "bg-success-soft text-success border-success/40",
    warning: "bg-accent/15 text-accent border-accent/40",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
