import Link from "next/link";
import { CATEGORY_CHIPS } from "@/data/categories";
import { Icon } from "@/components/ui/Icon";

/**
 * Navigasyonun altındaki renkli kategori chipleri.
 * Masaüstünde tek satır, mobilde yatay kaydırmalı.
 */
export function CategoryChips() {
  return (
    <div className="relative">
      {/* Tek satır, yatay kaydırmalı. Kategori sayısı arttıkça masaüstünde
          sarmalanıp tek başına kalan chip satırı oluşmasın diye flex-wrap yok. */}
      <div className="no-scrollbar flex gap-2.5 overflow-x-auto px-3 py-3.5 sm:px-4">
        {CATEGORY_CHIPS.map((chip) => (
          <Link
            key={chip.id}
            href={chip.href}
            className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border border-white/10 py-2 pl-2 pr-4 transition-all duration-200 hover:scale-[1.03] hover:border-white/25"
            style={{
              background: `linear-gradient(100deg, ${chip.from}, ${chip.to})`,
              boxShadow: `0 6px 20px -10px ${chip.to}`,
            }}
          >
            {/* Hover parlaması */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              style={{ background: "linear-gradient(100deg, rgba(255,255,255,.22), transparent 60%)" }}
            />
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-black/25">
              <Icon name={chip.icon} className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="relative whitespace-nowrap text-[13px] font-semibold text-white drop-shadow-sm">
              {chip.label}
            </span>
          </Link>
        ))}
      </div>
      {/* Mobilde kaydırma olduğunu belli eden kenar yumuşatma */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg to-transparent lg:hidden" />
    </div>
  );
}
