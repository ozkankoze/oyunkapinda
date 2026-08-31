import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Package, Star } from "lucide-react";

import { getProducts, getProductBySlug, byCategory } from "@/data/products";
import { getCategory } from "@/data/categories";
import { BRAND } from "@/lib/brand";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductBadge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { FavoriteButton } from "@/components/product/FavoriteButton";
import { ProductGrid, SectionHeader } from "@/components/product/ProductSection";
import {
  SharingPanel,
  DeliveryPanel,
  AssurancePanel,
  DescriptionFallback,
} from "@/components/product/SharingPanel";

const PLATFORM_LABELS: Record<string, string> = {
  pc: "PC",
  steam: "Steam",
  playstation: "PlayStation",
  xbox: "Xbox",
  ea: "EA App",
  ubisoft: "Ubisoft Connect",
  "microsoft-store": "Microsoft Store",
  epic: "Epic Games",
};

/** 32 ürünün tamamı build sırasında statik üretilir */
export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Ürün bulunamadı", robots: { index: false, follow: false } };
  }

  const url = `/urun/${product.slug}`;
  const description = `${product.title} — ${product.blurb}. ${formatPrice(product.price)}. ${
    product.delivery ?? "Dijital teslimat"
  }.`;

  return {
    title: product.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: BRAND.name,
      title: `${product.title} | ${BRAND.name}`,
      description,
      url,
      images: [{ url: product.image, width: 600, height: 800, alt: product.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | ${BRAND.name}`,
      description,
      images: [product.image],
    },
  };
}

/**
 * JSON-LD'yi güvenli biçimde metne çevirir.
 * `<` karakteri kaçırılmazsa içerikte geçen bir `</script>` etiketi
 * script bloğunu erken kapatabilir.
 */
function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function buildJsonLd(product: Product) {
  const base = `https://${BRAND.domain}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description ?? product.blurb,
    image: `${base}${product.image}`,
    url: `${base}/urun/${product.slug}`,
    sku: product.id,
    category: getCategory(product.category)?.label ?? product.category,
    brand: { "@type": "Brand", name: BRAND.name },
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "TRY",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${base}/urun/${product.slug}`,
    },
    // Puanı olmayan ürünlerde aggregateRating hiç eklenmez
    ...(product.rating > 0 && product.ratingCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.ratingCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const category = getCategory(product.category);
  const similar = (await byCategory(product.category))
    .filter((p) => p.id !== product.id)
    .slice(0, 5);

  const lowStock = product.stock > 0 && product.stock <= 10;
  const outOfStock = product.stock <= 0;
  const platformLabels = product.platform.map((p) => PLATFORM_LABELS[p] ?? p);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildJsonLd(product)) }}
      />

      <div className="mx-auto max-w-[1600px] px-4 pb-4 pt-5">
        <Breadcrumb
          items={[
            { label: "Ana sayfa", href: "/" },
            ...(category ? [{ label: category.label, href: category.href }] : []),
            { label: product.title },
          ]}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-4">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-10">
          {/* ---------- Sol: kapak ---------- */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-[var(--shadow-card)]">
              <Image
                src={product.image}
                alt={`${product.title} kapak görseli`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
                {product.badge ? <ProductBadge kind={product.badge} /> : null}
                {product.discount > 0 ? (
                  <span className="rounded-md bg-danger px-2 py-0.5 text-[11px] font-bold tabular-nums text-white shadow-lg">
                    %{product.discount}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* ---------- Sağ: bilgi ve satın alma ---------- */}
          <div className="flex flex-col gap-6">
            <header>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {platformLabels.map((label) => (
                  <span
                    key={label}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-fg-secondary"
                  >
                    {label}
                  </span>
                ))}
                {/* Kategori etiketi, platform etiketlerinden biriyle aynı yazıyorsa
                    tekrar göstermeye gerek yok (ör. PlayStation platformu +
                    PlayStation kategorisi). */}
                {category && !platformLabels.includes(category.label) ? (
                  <span className="rounded-lg border border-line-accent/50 bg-secondary-soft px-2.5 py-1 text-[11px] font-medium text-secondary">
                    {category.label}
                  </span>
                ) : null}
              </div>

              <h1 className="text-2xl leading-tight sm:text-3xl lg:text-4xl">{product.title}</h1>
              <p className="mt-2 text-[14px] text-muted">{product.blurb}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                {product.rating > 0 ? (
                  <Rating value={product.rating} count={product.ratingCount} />
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-dark">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    Henüz değerlendirilmedi
                  </span>
                )}

                <span
                  className={
                    outOfStock
                      ? "inline-flex items-center gap-1.5 text-[12px] font-medium text-danger"
                      : lowStock
                        ? "inline-flex items-center gap-1.5 text-[12px] font-medium text-accent"
                        : "inline-flex items-center gap-1.5 text-[12px] text-muted"
                  }
                >
                  <Package className="h-3.5 w-3.5" aria-hidden="true" />
                  {outOfStock
                    ? "Stokta yok"
                    : lowStock
                      ? `Son ${product.stock} adet`
                      : `Stokta ${product.stock} adet`}
                </span>
              </div>
            </header>

            {/* Fiyat ve aksiyonlar */}
            <div className="rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
              <Price
                price={product.price}
                oldPrice={product.oldPrice}
                discount={product.discount}
                size="lg"
              />
              {product.oldPrice ? (
                <p className="mt-1.5 text-[12px] text-success">
                  Liste fiyatına göre{" "}
                  <span className="font-semibold tabular-nums">
                    {formatPrice(product.oldPrice - product.price)}
                  </span>{" "}
                  avantaj
                </p>
              ) : null}

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <AddToCartButton product={product} size="lg" className="sm:flex-1" />
                <FavoriteButton productId={product.id} title={product.title} />
              </div>

              {outOfStock ? (
                <p className="mt-3 text-[12px] text-danger">
                  Bu ürün şu anda stokta yok. Sepete ekleyebilirsiniz ancak teslimat stok
                  girişinden sonra yapılır.
                </p>
              ) : null}
            </div>

            {/* Paylaşım şeffaflığı — yalnızca veri varsa */}
            {product.sharing ? (
              <SharingPanel sharing={product.sharing} />
            ) : (
              <DeliveryPanel delivery={product.delivery} />
            )}

            <AssurancePanel
              warrantyMonths={product.warrantyMonths}
              delivery={product.delivery}
              hasSharing={Boolean(product.sharing)}
            />

            {/* Açıklama */}
            <section aria-labelledby="aciklama-basligi">
              <h2 id="aciklama-basligi" className="mb-3 text-lg">
                Ürün açıklaması
              </h2>
              {product.description ? (
                <div className="rounded-2xl border border-line bg-surface p-5">
                  <p className="text-[14px] leading-relaxed text-fg-secondary">
                    {product.description}
                  </p>
                </div>
              ) : (
                <DescriptionFallback />
              )}
            </section>
          </div>
        </div>

        {/* ---------- Benzer ürünler ---------- */}
        {similar.length > 0 ? (
          <section aria-labelledby="benzer-basligi" className="mt-14 sm:mt-16">
            <SectionHeader
              id="benzer-basligi"
              eyebrow="Aynı kategoriden"
              title="Benzer ürünler"
              href={category?.href}
            />
            <ProductGrid products={similar} />
          </section>
        ) : null}
      </div>
    </>
  );
}
