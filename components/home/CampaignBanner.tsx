import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAMPAIGN_BANNERS } from "@/data/campaigns";

/**
 * Hero'nun yanındaki dikey kampanya bannerları.
 * Masaüstünde üst üste, mobilde yatay kaydırmalı.
 */
export function CampaignBanners() {
  return (
    <>
      {/* Masaüstü: dikey yığın */}
      <div className="hidden h-[420px] flex-col gap-4 lg:flex">
        {CAMPAIGN_BANNERS.map((b) => (
          <BannerCard key={b.id} banner={b} />
        ))}
      </div>

      {/* Mobil/tablet: yatay kaydırma */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 lg:hidden">
        {CAMPAIGN_BANNERS.map((b) => (
          <div key={b.id} className="h-32 w-[78%] shrink-0 snap-start sm:w-[46%]">
            <BannerCard banner={b} />
          </div>
        ))}
      </div>
    </>
  );
}

function BannerCard({ banner }: { banner: (typeof CAMPAIGN_BANNERS)[number] }) {
  return (
    <Link
      href={banner.href}
      className="group relative flex-1 overflow-hidden rounded-2xl border border-line transition-all duration-300 hover:border-line-accent hover:shadow-[var(--shadow-lift)]"
    >
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(120deg, ${banner.from}, ${banner.to})` }}
      />
      <div className="absolute inset-y-0 right-0 w-1/2 opacity-50 transition-transform duration-500 group-hover:scale-105">
        <Image src={banner.image} alt="" fill sizes="240px" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#07060f]/92 via-[#07060f]/55 to-transparent" />

      <div className="relative flex h-full flex-col justify-center gap-1 p-5">
        <h3 className="text-[15px] font-bold leading-snug text-white">{banner.title}</h3>
        <p className="text-[12px] text-white/70">{banner.subtitle}</p>
        <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold text-primary">
          İncele
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
