import { Users, UserRound, ShieldCheck, Zap, Info } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Paylaşım şeffaflığı.
 *
 * Bu bloğun tamamı gerçek `product.sharing` verisinden gelir; hiçbir
 * değer varsayılmaz. Alan yoksa bileşen paylaşım yerine teslimat
 * bilgisini gösterir (bkz. DeliveryPanel).
 */
export function SharingPanel({ sharing, className }: { sharing: NonNullable<Product["sharing"]>; className?: string }) {
  const { max, used } = sharing;
  const free = Math.max(0, max - used);
  const full = free === 0;

  return (
    <section
      aria-labelledby="paylasim-basligi"
      className={cn(
        "rounded-2xl border bg-surface p-5",
        full ? "border-danger/40" : "border-primary/40",
        className,
      )}
    >
      <div className="mb-4 flex items-start gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-xl border",
            full
              ? "border-danger/40 bg-danger-soft text-danger"
              : "border-primary/40 bg-primary-soft text-primary",
          )}
        >
          <Users className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id="paylasim-basligi" className="text-[15px] font-semibold text-fg">
            Paylaşım şeffaflığı
          </h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Bu hesabı kaç kişinin kullandığını satın almadan önce görürsünüz.
          </p>
        </div>
      </div>

      {/* Doluluk göstergesi — her kutu bir kullanıcı hakkı */}
      <div
        className="mb-3 flex gap-2"
        role="img"
        aria-label={`${max} kişilik hesap, ${used} yer dolu, ${free} yer boş`}
      >
        {Array.from({ length: max }).map((_, i) => {
          const occupied = i < used;
          return (
            <div
              key={i}
              className={cn(
                "flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl border text-[10px] font-medium transition-colors",
                occupied
                  ? "border-line-strong bg-surface-2 text-muted-dark"
                  : "border-dashed border-success/50 bg-success-soft/40 text-success",
              )}
            >
              <UserRound className="h-4 w-4" aria-hidden="true" />
              {occupied ? "Dolu" : "Boş"}
            </div>
          );
        })}
      </div>

      <p className="text-[13px] text-fg-secondary">
        <span className="font-semibold text-fg tabular-nums">{max} kişilik</span> hesap ·{" "}
        <span className="tabular-nums">{used} dolu</span> ·{" "}
        {full ? (
          <span className="font-semibold text-danger">yer kalmadı</span>
        ) : (
          <span className="font-semibold text-success tabular-nums">{free} yer boş</span>
        )}
      </p>
    </section>
  );
}

/** Paylaşım bilgisi olmayan ürünler için — teslimat vurgusu */
export function DeliveryPanel({ delivery, className }: { delivery?: string; className?: string }) {
  return (
    <section
      aria-labelledby="teslimat-basligi"
      className={cn("rounded-2xl border border-line bg-surface p-5", className)}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
          <Zap className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id="teslimat-basligi" className="text-[15px] font-semibold text-fg">
            {delivery ?? "Dijital teslimat"}
          </h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Ödeme onaylandıktan sonra sipariş bilgileriniz hesabınıza tanımlanır.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Garanti / teslimat / destek — yalnızca veri varsa satır gösterilir */
export function AssurancePanel({
  warrantyMonths,
  delivery,
  hasSharing,
  className,
}: {
  warrantyMonths?: number;
  delivery?: string;
  hasSharing: boolean;
  className?: string;
}) {
  const rows: { Icon: typeof ShieldCheck; label: string; value: string }[] = [];

  if (typeof warrantyMonths === "number" && warrantyMonths > 0) {
    rows.push({
      Icon: ShieldCheck,
      label: "Garanti",
      value: `${warrantyMonths} ay${hasSharing ? " · sorun olursa yenisiyle değiştirilir" : ""}`,
    });
  }
  if (delivery) {
    rows.push({ Icon: Zap, label: "Teslimat", value: delivery });
  }

  if (rows.length === 0) return null;

  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden rounded-2xl border border-line bg-line",
        rows.length > 1 && "sm:grid-cols-2",
        className,
      )}
    >
      {rows.map(({ Icon, label, value }) => (
        <div key={label} className="flex items-start gap-3 bg-surface p-4">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-[11px] uppercase tracking-wider text-muted-dark">{label}</dt>
            <dd className="mt-0.5 text-[13px] text-fg-secondary">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

/**
 * Uzun açıklama yoksa gösterilen zarif boş durum.
 * Kısa açıklama (blurb) başlığın hemen altında zaten gösterildiği için
 * burada tekrar edilmez.
 */
export function DescriptionFallback() {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface/60 p-5">
      <p className="flex items-start gap-2 text-[13px] leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-dark" aria-hidden="true" />
        Bu ürün için ayrıntılı açıklama henüz eklenmedi. Ürünle ilgili sorularınızı canlı
        destek üzerinden sorabilirsiniz.
      </p>
    </div>
  );
}
