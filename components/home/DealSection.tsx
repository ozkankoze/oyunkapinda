import Image from "next/image";
import Link from "next/link";
import { Flame } from "lucide-react";
import type { Deal } from "@/lib/types";
import { Countdown } from "@/components/ui/Countdown";
import { Price } from "@/components/ui/Price";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { SectionHeader } from "@/components/product/ProductSection";

export function DealSection({ deals }: { deals: Deal[] }) {
  return (
    <section aria-labelledby="firsatlar-baslik">
      <SectionHeader
        id="firsatlar-baslik"
        eyebrow="Süre dolmadan"
        title="Haftanın Fırsatları"
        href="/kategori/firsat-paketleri"
      />
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-4">
        {deals.map((deal) => (
          <DealCard key={deal.product.id} deal={deal} />
        ))}
      </div>
    </section>
  );
}

function DealCard({ deal }: { deal: Deal }) {
  const { product, totalStock, soldStock } = deal;
  const remaining = Math.max(0, totalStock - soldStock);
  const soldPercent = Math.min(100, Math.round((soldStock / totalStock) * 100));

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[var(--shadow-lift)]">
      <div className="relative flex gap-3 p-3">
        <Link
          href={`/urun/${product.slug}`}
          className="relative aspect-[3/4] w-[86px] shrink-0 overflow-hidden rounded-xl bg-surface-2"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={product.image}
            alt=""
            fill
            sizes="86px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            <Flame className="h-3 w-3" />
            Fırsat
          </span>
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-fg">
            <Link href={`/urun/${product.slug}`} className="hover:text-primary">
              {product.title}
            </Link>
          </h3>
          <Price price={product.price} oldPrice={product.oldPrice} discount={product.discount} size="sm" />
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-2.5 border-t border-line px-3 py-3">
        <Countdown endsAt={deal.endsAt} compact />

        <div>
          <div className="mb-1 flex items-baseline justify-between text-[11px]">
            <span className="text-muted">
              <span className="font-semibold tabular-nums text-fg-secondary">{soldStock}</span> satıldı
            </span>
            <span className={remaining <= 20 ? "font-semibold text-danger" : "text-muted"}>
              {remaining} adet kaldı
            </span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-surface-3"
            role="progressbar"
            aria-valuenow={soldPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Kampanya stok durumu"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-danger transition-[width] duration-500"
              style={{ width: `${soldPercent}%` }}
            />
          </div>
        </div>

        <AddToCartButton product={product} size="sm" />
      </div>
    </article>
  );
}
