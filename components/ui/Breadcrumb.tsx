import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  /** Son öğede href verilmez — o geçerli sayfadır */
  href?: string;
}

export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Sayfa yolu" className={cn("min-w-0", className)}>
      <ol className="no-scrollbar flex items-center gap-1 overflow-x-auto text-[12px]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex shrink-0 items-center gap-1">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="whitespace-nowrap text-muted transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className="max-w-[52vw] truncate whitespace-nowrap text-fg-secondary sm:max-w-none"
                >
                  {item.label}
                </span>
              )}
              {!last ? (
                <ChevronRight className="h-3 w-3 shrink-0 text-muted-dark" aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
