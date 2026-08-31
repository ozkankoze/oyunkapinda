import Link from "next/link";
import { platformsWithCounts } from "@/lib/catalog-stats";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/product/ProductSection";

/** Sunucu bileşeni — sayaçlar katalogdan geliyor */
export async function PlatformSection() {
  const platforms = await platformsWithCounts();

  return (
    <section aria-labelledby="platformlar-baslik">
      <SectionHeader
        id="platformlar-baslik"
        eyebrow="Nereden oynuyorsun"
        title="Platformlar"
        href="/kategoriler"
        hrefLabel="Tüm kategoriler"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {platforms.map((platform) => (
          <Link
            key={platform.id}
            href={platform.href}
            className="group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-2xl border border-line bg-surface p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-line-accent hover:bg-surface-2"
          >
            {/* Hover'da altta beliren renk aurası */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
              style={{ background: platform.accent }}
            />
            <span
              className="relative grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-surface-2 transition-transform duration-300 group-hover:scale-110"
              style={{ color: platform.accent }}
            >
              <Icon name={platform.icon} className="h-5 w-5" />
            </span>
            <span className="relative">
              <span className="block text-[13px] font-semibold text-fg">{platform.label}</span>
              <span className="block text-[11px] tabular-nums text-muted">
                {platform.count} ürün
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
