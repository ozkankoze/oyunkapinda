import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { getProducts } from "@/data/products";
import { categoriesWithCounts } from "@/lib/catalog-stats";
import { BRAND } from "@/lib/brand";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/product/ProductSection";
import { ProductBrowser } from "@/components/category/ProductBrowser";
import { BrowserSkeleton } from "@/components/category/BrowserSkeleton";

export const metadata: Metadata = {
  title: "Tüm Kategoriler",
  description: `${BRAND.name} kataloğundaki tüm kategoriler ve ürünler. ${BRAND.description}`,
  alternates: { canonical: "/kategoriler" },
};

export default async function CategoriesPage() {
  const [products, categories] = await Promise.all([getProducts(), categoriesWithCounts()]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-4 pt-5">
      <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Kategoriler" }]} />

      <header className="mb-8 mt-5">
        <h1 className="text-2xl leading-tight sm:text-3xl">Tüm Kategoriler</h1>
        <p className="mt-1.5 text-[14px] text-muted">
          Katalogdaki <span className="font-semibold tabular-nums text-fg-secondary">{products.length}</span>{" "}
          ürün {categories.length} kategoriye ayrılıyor.
        </p>
      </header>

      {/* Kategori kartları */}
      <ul className="mb-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const count = cat.count;
          return (
            <li key={cat.id}>
              <Link
                href={cat.href}
                className="group flex h-full items-start gap-3.5 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-accent"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-accent/50 bg-secondary-soft text-secondary">
                  <Icon name={cat.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[15px] font-semibold text-fg">
                    {cat.label}
                    <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </p>
                  {cat.description ? (
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {cat.description}
                    </p>
                  ) : null}
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-dark tabular-nums">
                    {count > 0 ? `${count} ürün` : "Yakında"}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Tüm ürünler — platform filtresi URL'den okunur */}
      <section aria-labelledby="tum-urunler">
        <SectionHeader id="tum-urunler" eyebrow="Kataloğun tamamı" title="Tüm Ürünler" />
        <Suspense fallback={<BrowserSkeleton />}>
          <ProductBrowser products={products} />
        </Suspense>
      </section>
    </div>
  );
}
