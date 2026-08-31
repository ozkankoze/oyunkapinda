"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";

import type { Product, PlatformId } from "@/lib/types";
import { ProductGrid } from "@/components/product/ProductSection";
import { cn } from "@/lib/utils";

/**
 * Kategori ve "tüm kategoriler" sayfalarının filtre + sıralama aracı.
 *
 * Filtreler yalnızca Product üzerinde GERÇEKTEN var olan alanlara
 * dayanır: platform, tags, badge, discount, stock, price. Karşılığı
 * olmayan bir filtre (ör. yaş sınırı, tür etiketi olmayan kategoride
 * "tür") hiç gösterilmez.
 *
 * Filtreleme istemci tarafında yapılır; böylece sayfa statik üretilmeye
 * devam eder ve etkileşim anında olur. Başlangıç değerleri URL'den
 * okunur, bu yüzden /kategori/x?tur=rpg gibi bağlantılar çalışır.
 */

const PLATFORM_LABELS: Record<PlatformId, string> = {
  pc: "PC",
  steam: "Steam",
  playstation: "PlayStation",
  xbox: "Xbox",
  ea: "EA App",
  ubisoft: "Ubisoft Connect",
  "microsoft-store": "Microsoft Store",
  epic: "Epic Games",
};

const TAG_LABELS: Record<string, string> = {
  rpg: "RPG",
  fps: "FPS",
  spor: "Spor",
  yaris: "Yarış",
  strateji: "Strateji",
  korku: "Korku",
  indie: "Indie",
  windows: "Windows",
  office: "Office",
  antivirus: "Antivirüs",
  arac: "Yardımcı araçlar",
  vpn: "VPN",
  bulut: "Bulut depolama",
  "game-pass": "Game Pass",
  "ps-plus": "PlayStation Plus",
};

const DURUM_LABELS: Record<string, string> = {
  "on-siparis": "Ön sipariş",
  "cok-satan": "Çok satan",
  yeni: "Yeni",
  indirimli: "İndirimli",
  stokta: "Stokta",
};

type SortId = "onerilen" | "fiyat-artan" | "fiyat-azalan" | "indirim" | "puan";

const PAGE_SIZE = 40;

const SORTS: { id: SortId; label: string }[] = [
  { id: "onerilen", label: "Önerilen" },
  { id: "fiyat-artan", label: "Fiyat: düşükten yükseğe" },
  { id: "fiyat-azalan", label: "Fiyat: yüksekten düşüğe" },
  { id: "indirim", label: "En çok indirim" },
  { id: "puan", label: "En yüksek puan" },
];

function matchesDurum(product: Product, durum: string) {
  switch (durum) {
    case "indirimli":
      return product.discount > 0;
    case "stokta":
      return product.stock > 0;
    default:
      return product.badge === durum;
  }
}

function sortProducts(list: Product[], sort: SortId) {
  const copy = [...list];
  switch (sort) {
    case "fiyat-artan":
      return copy.sort((a, b) => a.price - b.price);
    case "fiyat-azalan":
      return copy.sort((a, b) => b.price - a.price);
    case "indirim":
      return copy.sort((a, b) => b.discount - a.discount);
    case "puan":
      return copy.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
    default:
      // Önerilen: stokta olanlar önce, sonra puan ağırlığı
      return copy.sort(
        (a, b) =>
          Number(b.stock > 0) - Number(a.stock > 0) ||
          b.rating * Math.log10(b.ratingCount + 10) -
            a.rating * Math.log10(a.ratingCount + 10),
      );
  }
}

function FilterChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors",
        active
          ? "border-primary/60 bg-primary-soft text-primary"
          : "border-line bg-surface-2 text-fg-secondary hover:border-line-accent hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

export function ProductBrowser({ products }: { products: Product[] }) {
  const params = useSearchParams();

  const [platform, setPlatform] = useState<string | null>(params.get("platform"));
  const [tag, setTag] = useState<string | null>(params.get("tur"));
  const [durum, setDurum] = useState<string | null>(params.get("durum"));
  const [sort, setSort] = useState<SortId>("onerilen");

  /* Katalog birkaç yüz ürüne çıkabildiği için hepsi tek seferde
     basılmıyor: 40'ar 40'ar gösteriliyor. Filtre ya da sıralama
     değişince baştan başlar. */
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Seçenekler ürün listesinden türetilir — boş filtre gösterilmez.
  const platformOptions = useMemo(() => {
    const ids = new Set<PlatformId>();
    products.forEach((p) => p.platform.forEach((id) => ids.add(id)));
    return [...ids].sort((a, b) => PLATFORM_LABELS[a].localeCompare(PLATFORM_LABELS[b], "tr"));
  }, [products]);

  const tagOptions = useMemo(() => {
    const ids = new Set<string>();
    products.forEach((p) => p.tags?.forEach((t) => ids.add(t)));
    return [...ids].sort((a, b) =>
      (TAG_LABELS[a] ?? a).localeCompare(TAG_LABELS[b] ?? b, "tr"),
    );
  }, [products]);

  const durumOptions = useMemo(() => {
    const ids = new Set<string>();
    products.forEach((p) => {
      if (p.badge && p.badge !== "stok-az" && p.badge !== "firsat") ids.add(p.badge);
      if (p.discount > 0) ids.add("indirimli");
    });
    return [...ids];
  }, [products]);

  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!platform || p.platform.includes(platform as PlatformId)) &&
        (!tag || Boolean(p.tags?.includes(tag))) &&
        (!durum || matchesDurum(p, durum)),
    );
    return sortProducts(list, sort);
  }, [products, platform, tag, durum, sort]);

  const activeCount = [platform, tag, durum].filter(Boolean).length;

  /* Her filtre/sıralama değişiminde listenin başına dön. */
  const pick = <T,>(setter: (v: T) => void) => (value: T) => {
    setter(value);
    setVisible(PAGE_SIZE);
  };

  const clearAll = () => {
    setPlatform(null);
    setTag(null);
    setDurum(null);
    setVisible(PAGE_SIZE);
  };

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  return (
    <div>
      <div className="rounded-2xl border border-line bg-surface p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-fg">
            <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
            Filtrele ve sırala
          </p>

          <label className="flex items-center gap-2 text-[12px] text-muted">
            Sırala
            <select
              value={sort}
              onChange={(e) => pick(setSort)(e.target.value as SortId)}
              className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[12px] text-fg-secondary outline-none transition-colors focus-visible:border-primary"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-col gap-3">
          {tagOptions.length > 1 ? (
            <FilterRow label="Tür">
              {tagOptions.map((t) => (
                <FilterChip
                  key={t}
                  active={tag === t}
                  onClick={() => pick(setTag)(tag === t ? null : t)}
                >
                  {TAG_LABELS[t] ?? t}
                </FilterChip>
              ))}
            </FilterRow>
          ) : null}

          {platformOptions.length > 1 ? (
            <FilterRow label="Platform">
              {platformOptions.map((id) => (
                <FilterChip
                  key={id}
                  active={platform === id}
                  onClick={() => pick(setPlatform)(platform === id ? null : id)}
                >
                  {PLATFORM_LABELS[id]}
                </FilterChip>
              ))}
            </FilterRow>
          ) : null}

          {durumOptions.length > 0 ? (
            <FilterRow label="Durum">
              {durumOptions.map((d) => (
                <FilterChip
                  key={d}
                  active={durum === d}
                  onClick={() => pick(setDurum)(durum === d ? null : d)}
                >
                  {DURUM_LABELS[d] ?? d}
                </FilterChip>
              ))}
            </FilterRow>
          ) : null}
        </div>
      </div>

      <div className="mb-5 mt-4 flex flex-wrap items-center gap-3">
        <p className="text-[13px] text-muted">
          <span className="font-semibold tabular-nums text-fg">{filtered.length}</span> ürün
          {activeCount > 0 ? ` (${products.length} üründen filtrelendi)` : null}
          {remaining > 0 ? (
            <span className="tabular-nums"> · ilk {shown.length} gösteriliyor</span>
          ) : null}
        </p>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1 text-[12px] text-fg-secondary transition-colors hover:border-danger/50 hover:text-danger"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            Filtreleri temizle
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <>
          <ProductGrid products={shown} priorityCount={5} />
          {remaining > 0 ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-2.5 text-[13px] font-semibold text-fg-secondary transition-colors hover:border-line-accent hover:text-primary"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                Daha fazla göster
                <span className="tabular-nums text-muted">({remaining})</span>
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-surface/60 p-8 text-center">
          <p className="text-[14px] text-fg-secondary">Bu filtrelere uyan ürün bulunamadı.</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-3 rounded-lg border border-line px-3 py-1.5 text-[13px] text-primary transition-colors hover:border-primary/60"
          >
            Filtreleri temizle
          </button>
        </div>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-20 shrink-0 text-[11px] uppercase tracking-wider text-muted-dark">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
