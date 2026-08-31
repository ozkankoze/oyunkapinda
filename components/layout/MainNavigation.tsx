"use client";

import Link from "next/link";
import { ChevronDown, LayoutGrid, Crown } from "lucide-react";
import { useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function MainNavigation({ className }: { className?: string }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <nav className={cn("border-t border-line", className)} aria-label="Ana kategoriler">
      {/* Kaydırılan liste ile sabit CTA ayrı tutuldu; aksi halde dar
          ekranlarda CTA kaydırma alanının içinde kalıp kırpılıyordu. */}
      <div className="mx-auto flex max-w-[1600px] items-stretch gap-3 px-4">
        <ul className="no-scrollbar flex min-w-0 flex-1 items-stretch gap-0.5 overflow-x-auto">
          {/* Tüm kategoriler — mega menü tetikleyicisi */}
          <li className="shrink-0">
            <Link
              href="/kategoriler"
              className="group flex h-[54px] items-center gap-2 rounded-t-lg px-3 text-[13px] font-semibold text-fg transition-colors hover:bg-surface-2"
            >
              <LayoutGrid className="h-[18px] w-[18px] text-primary" />
              Kategoriler
            </Link>
          </li>

          <li className="my-3 w-px shrink-0 bg-line" aria-hidden="true" />

          {CATEGORIES.map((cat) => {
            const hasChildren = Boolean(cat.children?.length);
            const isOpen = openId === cat.id;
            return (
              <li
                key={cat.id}
                className="relative shrink-0"
                onMouseEnter={() => hasChildren && setOpenId(cat.id)}
                onMouseLeave={() => setOpenId(null)}
              >
                <Link
                  href={cat.href}
                  aria-expanded={hasChildren ? isOpen : undefined}
                  className={cn(
                    "group flex h-[54px] items-center gap-1.5 border-b-2 px-3 text-[13px] font-medium transition-all duration-200",
                    isOpen
                      ? "border-primary text-primary"
                      : "border-transparent text-fg-secondary hover:border-line-accent hover:text-fg",
                  )}
                >
                  <Icon
                    name={cat.icon}
                    className={cn(
                      "h-[18px] w-[18px] transition-colors",
                      isOpen ? "text-primary" : "text-muted group-hover:text-fg-secondary",
                    )}
                  />
                  {cat.label}
                  {hasChildren ? (
                    <ChevronDown
                      className={cn(
                        "h-3 w-3 text-muted transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  ) : null}
                </Link>

                {hasChildren && isOpen ? (
                  <div className="absolute left-0 top-full z-50 min-w-56 rise-in overflow-hidden rounded-b-xl border border-t-0 border-line-strong bg-surface p-1.5 shadow-[var(--shadow-lift)]">
                    {cat.description ? (
                      <p className="px-2.5 pb-1.5 pt-1 text-[11px] text-muted-dark">
                        {cat.description}
                      </p>
                    ) : null}
                    {cat.children!.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-2.5 py-2 text-[13px] text-fg-secondary transition-colors hover:bg-surface-2 hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}

        </ul>

        {/* Sabit vurgulu giriş — kaydırma alanının dışında */}
        <div className="hidden shrink-0 items-center 2xl:flex">
          <Link
            href="/kategori/firsat-paketleri"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-accent/40 bg-accent/10 px-3.5 py-2 text-[13px] font-semibold text-accent transition-all hover:border-accent/70 hover:bg-accent/20"
          >
            <Crown className="h-4 w-4" />
            Efsane Fırsatlar
          </Link>
        </div>
      </div>
    </nav>
  );
}
