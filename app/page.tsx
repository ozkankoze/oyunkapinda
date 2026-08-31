import { CategoryChips } from "@/components/layout/CategoryChips";
import { HeroSlider } from "@/components/home/HeroSlider";
import { CampaignBanners } from "@/components/home/CampaignBanner";
import { TrustStrip } from "@/components/home/TrustStrip";
import { DealSection } from "@/components/home/DealSection";
import { PlatformSection } from "@/components/home/PlatformSection";
import { ProductGrid, SectionHeader } from "@/components/product/ProductSection";
import { bestSellers, byCategory, digitalProducts, newReleases } from "@/data/products";
import { getDeals } from "@/lib/deals";
import { BRAND } from "@/lib/brand";

export default async function HomePage() {
  const [deals, featured, fresh, digital, combos] = await Promise.all([
    getDeals(),
    bestSellers(),
    newReleases(),
    digitalProducts(),
    byCategory("combo-paketler"),
  ]);

  /* Arama motorları için yapısal veri */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: `https://${BRAND.domain}`,
    description: BRAND.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `https://${BRAND.domain}/arama?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sayfanın tek ana başlığı. Hero bir kaydırıcı olduğu ve başlığı
          her slaytta değiştiği için ana başlık olarak kullanılamıyor;
          bu yüzden görsel hiyerarşiyi bozmayan sr-only bir h1 kullanıldı.
          Metin uydurulmadı — BRAND üzerinden geliyor. */}
      <h1 className="sr-only">
        {BRAND.name} — {BRAND.tagline}
      </h1>

      <CategoryChips />

      <div className="mx-auto max-w-[1600px] px-4">
        {/* Hero + kampanya bannerları */}
        <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <HeroSlider />
          <CampaignBanners />
        </section>

        <div className="mt-6">
          <TrustStrip />
        </div>

        <div className="mt-12 flex flex-col gap-12 sm:mt-14 sm:gap-14">
          <section aria-labelledby="cok-satanlar">
            <SectionHeader
              id="cok-satanlar"
              eyebrow="Bu hafta en çok tercih edilenler"
              title="Çok Satanlar"
              href="/kategoriler"
            />
            <ProductGrid products={featured} priorityCount={5} />
          </section>

          <DealSection deals={deals} />

          <section aria-labelledby="yeni-cikanlar">
            <SectionHeader
              id="yeni-cikanlar"
              eyebrow="Yeni ve yakında"
              title="Yeni Çıkanlar"
              href="/kategori/playstation"
            />
            <ProductGrid products={fresh} />
          </section>

          <PlatformSection />

          <section aria-labelledby="kombo">
            <SectionHeader
              id="kombo"
              eyebrow="Daha fazlası, daha uygun fiyata"
              title="Kombo Paketler"
              href="/kategori/combo-paketler"
            />
            <ProductGrid products={combos} />
          </section>

          <section aria-labelledby="dijital">
            <SectionHeader
              id="dijital"
              eyebrow="Oyun dışı"
              title="Dijital Ürünler"
              href="/kategori/dijital-yazilim"
            />
            <ProductGrid products={digital} />
          </section>
        </div>
      </div>
    </>
  );
}
