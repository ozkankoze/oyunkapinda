"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X, CornerDownLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { cn, formatPrice, normalizeForSearch } from "@/lib/utils";

/**
 * Arama sonucu kaydı.
 *
 * Katalog artık uzak depoda tutulduğu için istemciye gömülemiyor;
 * ürün sonuçları `/api/arama` ucundan geliyor. Uç yalnızca burada
 * gösterilen alanları döndürüyor. Kategoriler statik olduğu için
 * eskisi gibi anında, ağ beklemeden eşleşiyor.
 */
type SearchHit = {
  slug: string;
  title: string;
  blurb: string;
  price: number;
  image: string;
};

const PLACEHOLDERS = [
  "Ürün, oyun veya kategori ara...",
  "GTA V ara...",
  "Steam cüzdan kodu ara...",
  "Windows 11 lisans ara...",
];

export function SearchBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Dönen placeholder — arama kutusuna hareket katar */
  useEffect(() => {
    const id = window.setInterval(
      () => setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length),
      3800,
    );
    return () => window.clearInterval(id);
  }, []);

  /* Dışarı tıklayınca kapat */
  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  /* Cmd/Ctrl + K ile odaklan */
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* Ürün sonuçları: yazmayı bıraktıktan 180 ms sonra tek istek.
     Önceki istek iptal edilir, geç dönen cevap ekranı bozmaz. */
  const [hits, setHits] = useState<SearchHit[]>([]);

  useEffect(() => {
    const q = query.trim();
    // Kısa sorguda istek atılmaz. Eldeki sonuçlar temizlenmiyor:
    // aşağıdaki `results` zaten kısa sorguda boş liste döndürüyor ve
    // böylece kullanıcı bir harf silince liste "boş"a düşüp geri
    // gelmiyor.
    if (q.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetch(`/api/arama?q=${encodeURIComponent(q)}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : { products: [] }))
        .then((data: { products?: SearchHit[] }) => setHits(data.products ?? []))
        .catch(() => {
          /* iptal veya ağ hatası — sonuç listesi olduğu gibi kalır */
        });
    }, 180);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const results = useMemo(() => {
    const q = normalizeForSearch(query.trim());
    if (q.length < 2) return { products: [] as SearchHit[], categories: [] };
    const categories = CATEGORIES.filter((c) => normalizeForSearch(c.label).includes(q)).slice(0, 3);
    return { products: hits, categories };
  }, [query, hits]);

  const flat = [...results.products, ...results.categories];
  const hasResults = flat.length > 0;

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!hasResults) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + flat.length) % flat.length);
    }
  }

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex h-11 items-center gap-2 rounded-xl border bg-surface px-3.5 transition-all duration-200",
          open && query.length > 0
            ? "border-primary/60 shadow-[0_0_0_3px_rgba(34,211,238,0.12)]"
            : "border-line hover:border-line-strong",
        )}
      >
        <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={PLACEHOLDERS[placeholderIndex]}
          aria-label="Ürün ara"
          aria-expanded={open && hasResults}
          aria-controls="arama-sonuclari"
          role="combobox"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted-dark [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Aramayı temizle"
            className="grid h-6 w-6 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="hidden shrink-0 rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted-dark lg:block">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Öneri paneli */}
      {open && query.trim().length >= 2 ? (
        <div
          id="arama-sonuclari"
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[var(--shadow-lift)]"
        >
          {hasResults ? (
            <>
              {results.products.length > 0 ? (
                <div className="p-1.5">
                  <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-dark">
                    Ürünler
                  </p>
                  {results.products.map((p, i) => (
                    <Link
                      key={p.slug}
                      href={`/urun/${p.slug}`}
                      role="option"
                      aria-selected={active === i}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors",
                        active === i ? "bg-surface-3" : "hover:bg-surface-2",
                      )}
                    >
                      <div className="relative h-11 w-8 shrink-0 overflow-hidden rounded bg-surface-2">
                        <Image src={p.image} alt="" fill sizes="32px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-fg">{p.title}</p>
                        <p className="truncate text-[11px] text-muted">{p.blurb}</p>
                      </div>
                      <span className="shrink-0 text-[13px] font-semibold tabular-nums text-primary">
                        {formatPrice(p.price)}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : null}

              {results.categories.length > 0 ? (
                <div className="border-t border-line p-1.5">
                  <p className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-dark">
                    Kategoriler
                  </p>
                  {results.categories.map((c) => (
                    <Link
                      key={c.id}
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] text-fg-secondary transition-colors hover:bg-surface-2 hover:text-fg"
                    >
                      {c.label}
                      <CornerDownLeft className="h-3.5 w-3.5 text-muted-dark" />
                    </Link>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <p className="px-4 py-6 text-center text-[13px] text-muted">
              <span className="font-medium text-fg-secondary">“{query}”</span> için sonuç bulunamadı.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
