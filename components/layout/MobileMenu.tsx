"use client";

import Link from "next/link";
import { X, ChevronRight, Headphones } from "lucide-react";
import { useEffect } from "react";
import { CATEGORIES, PLATFORMS } from "@/data/categories";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  /* Açıkken arkadaki sayfa kaymasın, Esc ile kapansın */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Örtü */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menü"
        aria-hidden={!open}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col border-r border-line-strong bg-bg-elevated",
          "transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Logo size={32} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Menüyü kapat"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-fg-secondary transition-colors hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto overscroll-contain p-4">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-dark">
            Kategoriler
          </p>
          <ul className="flex flex-col gap-0.5">
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg-secondary transition-colors hover:bg-surface-2 hover:text-fg"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-primary">
                    <Icon name={cat.icon} className="h-4 w-4" />
                  </span>
                  <span className="flex-1">{cat.label}</span>
                  <ChevronRight className="h-4 w-4 text-muted-dark" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mb-2 mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-dark">
            Platformlar
          </p>
          <div className="grid grid-cols-2 gap-2">
            {PLATFORMS.slice(0, 6).map((p) => (
              <Link
                key={p.id}
                href={p.href}
                onClick={onClose}
                className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-[13px] text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
              >
                <Icon name={p.icon} className="h-4 w-4" />
                {p.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="shrink-0 border-t border-line p-4">
          <a
            href={`mailto:${BRAND.support.email}`}
            className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-3 text-[13px] transition-colors hover:bg-surface-3"
          >
            <Headphones className="h-4 w-4 text-primary" />
            <span className="flex-1 text-fg-secondary">
              {BRAND.support.hours} destek
              <span className="block text-[11px] text-muted">{BRAND.support.email}</span>
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
