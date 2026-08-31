import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { CATEGORIES, getCategory } from "@/data/categories";
import { byCategory } from "@/data/products";
import { BRAND } from "@/lib/brand";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Icon } from "@/components/ui/Icon";
import { ProductBrowser } from "@/components/category/ProductBrowser";
import { EmptyCategory } from "@/components/category/EmptyCategory";
import { BrowserSkeleton } from "@/components/category/BrowserSkeleton";

/** Kategorilerin tamamı build sırasında statik üretilir */
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.id }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return { title: "Kategori bulunamadı", robots: { index: false, follow: false } };
  }

  const count = (await byCategory(category.id)).length;
  const description =
    category.description ??
    `${category.label} kategorisindeki dijital ürünler ${BRAND.name}'da.`;

  return {
    title: category.label,
    description: count > 0 ? `${description} — ${count} ürün.` : description,
    alternates: { canonical: category.href },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: BRAND.name,
      title: `${category.label} | ${BRAND.name}`,
      description,
      url: category.href,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const products = await byCategory(category.id);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-4 pt-5">
      <Breadcrumb
        items={[
          { label: "Ana sayfa", href: "/" },
          { label: "Kategoriler", href: "/kategoriler" },
          { label: category.label },
        ]}
      />

      <header className="mb-6 mt-5 flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line-accent/50 bg-secondary-soft text-secondary">
          <Icon name={category.icon} className="h-[22px] w-[22px]" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl leading-tight sm:text-3xl">{category.label}</h1>
          {category.description ? (
            <p className="mt-1.5 text-[14px] text-muted">{category.description}</p>
          ) : null}
        </div>
      </header>

      {products.length > 0 ? (
        /* ProductBrowser başlangıç filtresini URL'den okuyor; statik
           üretimde useSearchParams bir Suspense sınırı gerektiriyor. */
        <Suspense fallback={<BrowserSkeleton />}>
          <ProductBrowser products={products} />
        </Suspense>
      ) : (
        <EmptyCategory label={category.label} />
      )}
    </div>
  );
}
