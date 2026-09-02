"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  Save,
  Trash2,
  Upload,
  ImageIcon,
  AlertTriangle,
  Check,
  Loader2,
  RotateCcw,
  ExternalLink,
  LogOut,
  Cloud,
  HardDrive,
} from "lucide-react";

import { PLATFORM_IDS, BADGE_KINDS, type ProductInput } from "@/lib/product-schema";
import { cn, formatPrice, normalizeForSearch, slugify } from "@/lib/utils";

/**
 * Yerel ürün yönetim paneli.
 *
 * Katalog sunucudan prop olarak gelir, tüm düzenlemeler bellekte
 * yapılır ve "Kaydet" tek bir PUT ile kalıcı depoya (Vercel Blob)
 * yazar.
 *
 * Kaydetmede okunan ETag geri gönderilir. Depodaki sürüm o ETag'den
 * beri değiştiyse sunucu 409 döner ve HİÇBİR ŞEY YAZILMAZ; panel
 * çakışma uyarısı gösterir. Böylece ikinci bir sekme ya da bayat bir
 * sekme kimsenin değişikliğini ezemez.
 *
 * Doğrulama sunucuda yapıldığı için burada kural kopyalanmaz; sunucu
 * ne söylerse ekranda o gösterilir.
 */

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

const BADGE_LABELS: Record<string, string> = {
  yeni: "Yeni",
  "on-siparis": "Ön sipariş",
  "cok-satan": "Çok satan",
  firsat: "Fırsat",
  "stok-az": "Stok az",
};

type Category = { id: string; label: string };

type StoreStatus =
  | { durum: "bagli"; kaynak: string[] }
  | { durum: "katalogla-ayni"; storeIdVar: string }
  | { durum: "yok" };

type StorageTani = {
  katalog: StoreStatus;
  gorsel: StoreStatus;
  kimlik: { oidc: boolean; tokenAdlari: string[] };
  gorulenAdlar: string[];
  aranan: Record<string, { storeId: string[]; token: string[] }>;
  dagitim: { commit: string | null; ortam: string | null };
};

/** Store durumunu tek satırlık, eyleme dönük bir cümleye çevirir */
function storeMesaji(s: StoreStatus) {
  switch (s.durum) {
    case "bagli":
      return { renk: "text-success", metin: `bağlı (${s.kaynak.join(" + ")})` };
    case "katalogla-ayni":
      return {
        renk: "text-danger",
        metin: `${s.storeIdVar} katalog store'uyla aynı store'a işaret ediyor — ayrı bir public store gerekiyor`,
      };
    default:
      return { renk: "text-danger", metin: "hiçbir store değişkeni bulunamadı" };
  }
}

const DRIVER_LABELS: Record<string, { label: string; hint: string }> = {
  blob: { label: "Kalıcı depo", hint: "Değişiklikler Vercel Blob'a yazılır" },
  yerel: { label: "Yerel depo", hint: "Yerel geliştirme deposu (.data/products.json)" },
  "salt-okunur": {
    label: "Depo yapılandırılmamış",
    hint: "Blob store bağlı değil — kaydetme ve görsel yükleme çalışmaz",
  },
};

function nextId(items: ProductInput[]) {
  const max = items.reduce((acc, p) => {
    const n = Number(p.id.replace(/\D/g, ""));
    return Number.isFinite(n) ? Math.max(acc, n) : acc;
  }, 0);
  return `p${String(max + 1).padStart(2, "0")}`;
}

function uniqueSlug(base: string, items: ProductInput[], selfId: string) {
  // Taban boşsa "-2" gibi geçersiz bir slug üretmemek için önce
  // yedek tabana düşülür.
  const root = base || "urun";
  let slug = root;
  let i = 2;
  while (items.some((p) => p.slug === slug && p.id !== selfId)) slug = `${root}-${i++}`;
  return slug;
}

export function AdminPanel({
  initialProducts,
  initialEtag,
  categories,
  driver,
  storage,
}: {
  initialProducts: ProductInput[];
  initialEtag: string;
  categories: Category[];
  driver: "blob" | "yerel" | "salt-okunur";
  storage: {
    gorselHazir: boolean;
    uretim: boolean;
    /** Depo okunamadıysa hatanın kendisi */
    hata: string | null;
    tani: StorageTani;
  };
}) {
  const router = useRouter();
  const [items, setItems] = useState<ProductInput[]>(initialProducts);
  const [etag, setEtag] = useState(initialEtag);
  /* Çakışma anında iki damgayı da tutuyoruz: farklıysa gerçek bir
     çakışma, aynıysa damga biçimi sorunu. Bkz. lib/blob.ts. */
  const [conflict, setConflict] = useState<{
    gonderilen: string;
    depodaki: string;
  } | null>(null);
  const [sessionLost, setSessionLost] = useState(false);
  /* Yükleme sonrası artık kullanılmayan görseller. Silme, katalog
     kaydı BAŞARILI olduktan sonra yapılır — kayıt başarısız olursa
     görsel yerinde kalsın diye. */
  const staleImages = useRef<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(initialProducts[0]?.id ?? null);
  const [dirty, setDirty] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [issues, setIssues] = useState<string[]>([]);
  const [flash, setFlash] = useState<string | null>(null);

  /** "Geri al" — dosyadaki son kaydedilmiş hali yeniden okur */
  const reload = useCallback(async () => {
    try {
      const res = await fetch("/api/yonetim/urunler", { cache: "no-store" });
      if (!res.ok) throw new Error(`Katalog okunamadı (${res.status})`);
      const data: { products: ProductInput[]; etag: string } = await res.json();
      setItems(data.products);
      setEtag(data.etag);
      setSelectedId((current) =>
        data.products.some((p) => p.id === current) ? current : data.products[0]?.id ?? null,
      );
      setDirty(false);
      setIssues([]);
      setConflict(null);
      /* Depodan gelen hal, yüklenip kaydedilememiş görselleri geri
         alıyor olabilir. Kuyruğu temizlemezsek sonraki başarılı kayıt,
         yeniden kullanımda olan bir görseli silerdi. */
      staleImages.current = [];
    } catch (err) {
      setIssues([err instanceof Error ? err.message : "Katalog okunamadı"]);
    }
  }, []);

  // Kaydedilmemiş değişiklikle sekmeyi kapatmayı engelle
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const selected = items.find((p) => p.id === selectedId) ?? null;

  const patch = useCallback(
    (changes: Partial<ProductInput>) => {
      setItems((prev) => prev.map((p) => (p.id === selectedId ? { ...p, ...changes } : p)));
      setDirty(true);
      setIssues([]);
    },
    [selectedId],
  );

  const filtered = useMemo(() => {
    const q = normalizeForSearch(search.trim());
    return items.filter(
      (p) =>
        (!categoryFilter || p.category === categoryFilter) &&
        (!q || normalizeForSearch(`${p.title} ${p.slug}`).includes(q)),
    );
  }, [items, search, categoryFilter]);

  async function save() {
    setSaving(true);
    setIssues([]);
    setConflict(null);
    try {
      const res = await fetch("/api/yonetim/urunler", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ products: items, etag }),
      });

      if (res.status === 401) {
        setSessionLost(true);
        return;
      }

      const data = await res.json().catch(() => ({}));

      if (res.status === 409) {
        // Üzerine YAZILMADI. Kullanıcının işi ekranda duruyor.
        setConflict({
          gonderilen: etag,
          depodaki: typeof data.etag === "string" ? data.etag : "",
        });
        return;
      }
      if (!res.ok) {
        setIssues(data.issues ?? [data.error ?? "Kaydedilemedi"]);
        return;
      }

      setEtag(data.etag);
      setDirty(false);
      setFlash(`${data.count} ürün kaydedildi`);
      setTimeout(() => setFlash(null), 3000);

      // Kayıt başarılı — artık kullanılmayan görseller temizlenebilir.
      const stale = staleImages.current;
      staleImages.current = [];
      await Promise.all(
        stale.map((url) =>
          fetch(`/api/yonetim/gorsel?url=${encodeURIComponent(url)}`, {
            method: "DELETE",
          }).catch(() => undefined),
        ),
      );
    } catch {
      setIssues(["Sunucuya ulaşılamadı"]);
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/yonetim/oturum", { method: "DELETE" }).catch(() => undefined);
    router.refresh();
  }

  function addProduct() {
    setItems((prev) => {
      const id = nextId(prev);
      const fresh: ProductInput = {
        id,
        title: "Yeni ürün",
        slug: uniqueSlug("yeni-urun", prev, id),
        platform: ["pc"],
        category: (categoryFilter || categories[0].id) as ProductInput["category"],
        oldPrice: null,
        price: 0,
        rating: 0,
        ratingCount: 0,
        stock: 0,
        // Sunucu boş kısa açıklamayı reddediyor; kaydetmeden
        // önce düzenlensin diye yer tutucu veriliyor.
        blurb: "Kısa açıklama girin",
      };
      setSelectedId(id);
      return [fresh, ...prev];
    });
    setDirty(true);
  }

  function removeProduct(id: string) {
    setItems((prev) => {
      const rest = prev.filter((p) => p.id !== id);
      setSelectedId(rest[0]?.id ?? null);
      return rest;
    });
    setDirty(true);
  }

  return (
    <Shell>
      {/* ---------- Üst çubuk ---------- */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl leading-tight">Ürün yönetimi</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <span>{items.length} ürün</span>
            <span aria-hidden="true">·</span>
            <span
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[11px]"
              title={DRIVER_LABELS[driver].hint}
            >
              {driver === "blob" ? (
                <Cloud className="h-3 w-3" aria-hidden="true" />
              ) : driver === "yerel" ? (
                <HardDrive className="h-3 w-3" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-3 w-3 text-danger" aria-hidden="true" />
              )}
              {DRIVER_LABELS[driver].label}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {flash ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] text-success">
              <Check className="h-4 w-4" aria-hidden="true" />
              {flash}
            </span>
          ) : null}
          {dirty ? (
            <button
              type="button"
              onClick={() => void reload()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-[13px] text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Geri al
            </button>
          ) : null}
          <button
            type="button"
            onClick={addProduct}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-[13px] font-medium text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Yeni ürün
          </button>
          <button
            type="button"
            onClick={() => void save()}
            disabled={!dirty || saving}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold transition-all",
              dirty && !saving
                ? "bg-primary text-white hover:brightness-110"
                : "cursor-not-allowed border border-line bg-surface-2 text-muted-dark",
            )}
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            {dirty ? "Kaydet" : "Kaydedildi"}
          </button>
          <button
            type="button"
            onClick={() => void logout()}
            title="Oturumu kapat"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-[13px] text-fg-secondary transition-colors hover:border-danger/50 hover:text-danger"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Çıkış
          </button>
        </div>
      </div>

      {/* Depo kurulumu eksikse: hata mesajını beklemeden, ne eksik
          olduğunu ve sunucunun ortamda GÖRDÜĞÜ değişken adlarını göster.
          Hiçbir değer gösterilmiyor, yalnızca adlar. */}
      {driver !== "blob" || !storage.gorselHazir || storage.hata ? (
        <div
          className={cn(
            "mb-5 rounded-2xl border p-4",
            storage.uretim ? "border-danger/40 bg-danger-soft" : "border-line bg-surface",
          )}
        >
          <p
            className={cn(
              "flex items-center gap-2 text-[13px] font-semibold",
              storage.uretim ? "text-danger" : "text-fg",
            )}
          >
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            {storage.hata
              ? "Depoya erişilemedi"
              : storage.uretim
                ? "Depo yapılandırılmamış"
                : "Blob bağlı değil (yerel geliştirme)"}
          </p>

          {storage.hata ? (
            <p className="mt-2 rounded-lg border border-danger/30 bg-black/20 p-2.5 font-mono text-[12px] text-danger">
              {storage.hata}
            </p>
          ) : null}

          <ul className="mt-2 space-y-1 text-[12.5px] text-fg-secondary">
            <li>
              Katalog deposu:{" "}
              <span className={storeMesaji(storage.tani.katalog).renk}>
                {storeMesaji(storage.tani.katalog).metin}
              </span>
            </li>
            <li>
              Görsel deposu:{" "}
              <span className={storeMesaji(storage.tani.gorsel).renk}>
                {storeMesaji(storage.tani.gorsel).metin}
              </span>
            </li>
            <li className="text-muted">
              Kimlik: OIDC jetonu Vercel tarafından her isteğe{" "}
              <code>x-vercel-oidc-token</code> başlığıyla veriliyor; ortam
              değişkeni olarak görünmemesi normaldir.
              {storage.tani.kimlik.tokenAdlari.length > 0
                ? ` Ayrıca statik token var: ${storage.tani.kimlik.tokenAdlari.join(", ")}.`
                : null}
            </li>
            {storage.tani.dagitim.commit ? (
              <li className="text-muted">
                Çalışan dağıtım: <code>{storage.tani.dagitim.commit}</code>
                {storage.tani.dagitim.ortam ? ` · ${storage.tani.dagitim.ortam}` : null}
              </li>
            ) : null}
          </ul>

          <details className="mt-3">
            <summary className="cursor-pointer text-[12px] text-muted hover:text-fg-secondary">
              Sunucunun gördüğü değişken adları ({storage.tani.gorulenAdlar.length})
            </summary>
            <div className="mt-2 space-y-2 text-[11.5px] leading-relaxed">
              <p className="text-muted-dark">
                Yalnızca ADLAR gösteriliyor, hiçbir değer okunmuyor.
              </p>
              <code className="block break-words rounded-lg bg-surface-2 p-2.5 text-fg-secondary">
                {storage.tani.gorulenAdlar.length > 0
                  ? storage.tani.gorulenAdlar.join("  ·  ")
                  : "(depolamayla ilgili hiçbir değişken yok)"}
              </code>
              <p className="text-muted-dark">Aranan adlar:</p>
              <code className="block break-words rounded-lg bg-surface-2 p-2.5 text-muted">
                katalog → {storage.tani.aranan.katalog?.storeId.join(", ")}
                <br />
                görsel → {storage.tani.aranan.gorsel?.storeId.join(", ")}
              </code>
              <p className="text-muted">
                Vercel&apos;in yazdığı ad bu listede yoksa adı bana söyleyin; aranan listeye
                eklenmesi tek satırlık bir değişiklik (lib/blob.ts).
              </p>
            </div>
          </details>

          {storage.uretim ? (
            <p className="mt-3 text-[12.5px] text-danger/90">
              Bu durumda kaydetme ve görsel yükleme çalışmaz. Vercel → Storage → Blob
              store&apos;larını oluşturup projeye bağlayın (katalog: Private, görsel: Public),
              sonra yeniden dağıtın.
            </p>
          ) : null}
        </div>
      ) : null}

      {sessionLost ? (
        <div className="mb-5 rounded-2xl border border-accent/40 bg-accent/10 p-4">
          <p className="text-[13px] font-semibold text-accent">Oturum süresi doldu</p>
          <p className="mt-1 text-[12.5px] text-fg-secondary">
            Değişiklikleriniz ekranda duruyor ama kaydedilemedi. Yeniden giriş yapıp tekrar
            kaydedin.
          </p>
          <button
            type="button"
            onClick={() => router.refresh()}
            className="mt-3 rounded-lg border border-line px-3 py-1.5 text-[13px] text-fg-secondary transition-colors hover:border-line-accent"
          >
            Giriş ekranına dön
          </button>
        </div>
      ) : null}

      {conflict ? (
        <div className="mb-5 rounded-2xl border border-danger/40 bg-danger-soft p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-danger">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Çakışma — hiçbir şey kaydedilmedi
          </p>
          <p className="mt-1 text-[12.5px] text-danger/90">
            Katalog siz düzenlerken başka bir yerden (ör. ikinci bir sekme) değiştirildi.
            Üzerine yazmadık. &quot;Depodan yenile&quot; ile güncel hali alıp
            değişikliğinizi tekrar uygulayın.
          </p>
          {/* Damgalar içerik özetidir, sır değil. Aynı çıkarlarsa
              çakışma gerçek değildir — sorun sürüm damgasının
              kaynağındadır ve kodda aranmalıdır. */}
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-danger/70">
            gönderilen: {conflict.gonderilen || "—"}
            <br />
            depodaki: {conflict.depodaki || "—"}
            {conflict.gonderilen && conflict.gonderilen === conflict.depodaki ? (
              <>
                <br />
                <span className="font-sans">
                  Damgalar aynı: katalog aslında değişmemiş, sorun sürüm
                  damgasında. Bunu bildirin.
                </span>
              </>
            ) : null}
          </p>
          <button
            type="button"
            onClick={() => void reload()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[13px] text-fg-secondary transition-colors hover:border-line-accent"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Depodan yenile
          </button>
        </div>
      ) : null}

      {issues.length > 0 ? (
        <div className="mb-5 rounded-2xl border border-danger/40 bg-danger-soft p-4">
          <p className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-danger">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Kaydedilemedi — {issues.length} sorun
          </p>
          <ul className="list-inside list-disc space-y-1 text-[12.5px] text-danger/90">
            {issues.map((issue) => (
              <li key={issue}>{issue}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* ---------- Sol: liste ---------- */}
        <aside className="lg:sticky lg:top-4 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-3">
            <label className="relative mb-2 block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ürün ara…"
                className="w-full rounded-lg border border-line bg-surface-2 py-2 pl-9 pr-3 text-[13px] text-fg outline-none transition-colors placeholder:text-muted-dark focus-visible:border-primary"
              />
            </label>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="mb-3 w-full rounded-lg border border-line bg-surface-2 px-2.5 py-2 text-[13px] text-fg-secondary outline-none focus-visible:border-primary"
            >
              <option value="">Tüm kategoriler</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>

            <ul className="max-h-[62vh] space-y-1 overflow-y-auto pr-1">
              {filtered.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    aria-current={p.id === selectedId ? "true" : undefined}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg border p-2 text-left transition-colors",
                      p.id === selectedId
                        ? "border-primary/60 bg-primary-soft"
                        : "border-transparent hover:bg-surface-2",
                    )}
                  >
                    <Thumb key={p.image ?? p.slug} src={p.image ?? `/art/${p.slug}.svg`} alt="" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-fg">
                        {p.title}
                      </span>
                      <span className="block truncate text-[11px] text-muted tabular-nums">
                        {formatPrice(p.price)} · stok {p.stock}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 ? (
                <li className="px-2 py-6 text-center text-[13px] text-muted">Eşleşen ürün yok</li>
              ) : null}
            </ul>
          </div>
        </aside>

        {/* ---------- Sağ: form ---------- */}
        {selected ? (
          <ProductForm
            key={selected.id}
            product={selected}
            items={items}
            categories={categories}
            onPatch={patch}
            onDelete={() => removeProduct(selected.id)}
            onImageReplaced={(oldUrl) => {
              if (oldUrl) staleImages.current.push(oldUrl);
            }}
          />
        ) : (
          <p className="rounded-2xl border border-dashed border-line bg-surface/60 p-8 text-center text-[14px] text-muted">
            Katalogda ürün yok. &quot;Yeni ürün&quot; ile ekleyebilirsiniz.
          </p>
        )}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1400px] px-4 py-6">{children}</div>;
}

/**
 * Panelde görseller `next/image` yerine düz `<img>` ile gösterilir:
 * aynı yola yeni dosya yüklendiğinde önbelleği sorgu parametresiyle
 * kırmak gerekiyor ve optimizasyon burada bir işe yaramıyor.
 * Kapağı henüz olmayan yeni üründe kırık görsel yerine yer tutucu çıkar.
 */
function Thumb({ src, alt, className }: { src: string; alt: string; className?: string }) {
  // `src` değiştiğinde hata durumu sıfırlansın diye çağrı yerlerinde
  // `key={src}` veriliyor; efektle sıfırlamaya gerek yok.
  const [broken, setBroken] = useState(false);
  const boxCls = cn("h-10 w-8 shrink-0 rounded object-cover", className);

  if (broken) {
    return (
      <span
        className={cn(boxCls, "grid place-items-center border border-dashed border-line bg-surface-2 text-muted-dark")}
        title="Bu ürünün kapağı henüz yok"
      >
        <ImageIcon className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- yerel araç; yükleme sonrası önbellek kırma gerekiyor
    <img src={src} alt={alt} onError={() => setBroken(true)} className={boxCls} />
  );
}

function ProductForm({
  product,
  items,
  categories,
  onPatch,
  onDelete,
  onImageReplaced,
}: {
  product: ProductInput;
  items: ProductInput[];
  categories: Category[];
  onPatch: (changes: Partial<ProductInput>) => void;
  onDelete: () => void;
  /** Yerini yeni yüklemeye bırakan görselin URL'i (varsa) */
  onImageReplaced: (oldUrl: string | undefined) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  /* Her yükleme benzersiz bir URL ürettiği için önbellek kırmaya
     gerek yok — adres değişince tarayıcı zaten yeniden indiriyor. */
  const imagePath = product.image ?? `/art/${product.slug}.svg`;

  async function upload(file: File) {
    setUploading(true);
    setUploadError(null);
    try {
      const body = new FormData();
      body.append("dosya", file);
      body.append("slug", product.slug);
      const res = await fetch("/api/yonetim/gorsel", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUploadError(data.error ?? "Yüklenemedi");
        return;
      }
      // Her yükleme yeni bir URL üretiyor; eskisi kaydetmeden sonra silinecek.
      onImageReplaced(product.image);
      onPatch({ image: data.url });
    } catch {
      setUploadError("Sunucuya ulaşılamadı");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Görsel */}
      <Card title="Kapak görseli">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="w-[168px] shrink-0">
            <div className="aspect-[3/4] overflow-hidden rounded-xl border border-line bg-surface-2">
              <Thumb
                key={imagePath}
                src={imagePath}
                alt={`${product.title} kapağı`}
                className="h-full w-full"
              />
            </div>
            <p className="mt-1.5 truncate text-[11px] text-muted-dark">{imagePath}</p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void upload(file);
            }}
            className={cn(
              "flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors",
              dragging ? "border-primary bg-primary-soft" : "border-line bg-surface-2/40",
            )}
          >
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-6 w-6 text-muted" aria-hidden="true" />
            )}
            <p className="text-[13px] text-fg-secondary">
              Görseli buraya sürükleyin veya
            </p>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-fg-secondary transition-colors hover:border-primary/60 hover:text-primary"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Dosya seç
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/avif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file);
                e.target.value = "";
              }}
            />
            <p className="text-[11px] leading-relaxed text-muted-dark">
              PNG, JPG, WebP veya AVIF · en fazla 4 MB · dikey 3:4 en iyi sonucu verir.
              <br />
              Dosya adı ürünün slug&apos;ından üretilir, eski kapak silinir.
            </p>
            {uploadError ? (
              <p className="text-[12px] font-medium text-danger">{uploadError}</p>
            ) : null}
          </div>
        </div>
      </Card>

      {/* Temel bilgiler */}
      <Card title="Temel bilgiler">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Başlık" className="sm:col-span-2">
            <input
              value={product.title}
              onChange={(e) => onPatch({ title: e.target.value })}
              className={inputCls}
            />
          </Field>

          <Field
            label="Slug (adres)"
            hint="Değiştirirseniz ürünün adresi ve kapak dosyasının adı değişir."
            className="sm:col-span-2"
          >
            <div className="flex gap-2">
              <input
                value={product.slug}
                onChange={(e) => onPatch({ slug: slugify(e.target.value) })}
                className={inputCls}
              />
              <button
                type="button"
                onClick={() =>
                  onPatch({ slug: uniqueSlug(slugify(product.title), items, product.id) })
                }
                className="shrink-0 rounded-lg border border-line px-3 text-[12px] text-fg-secondary transition-colors hover:border-line-accent hover:text-fg"
              >
                Başlıktan üret
              </button>
              <a
                href={`/urun/${product.slug}`}
                target="_blank"
                rel="noreferrer"
                title="Ürün sayfasını aç"
                className="grid shrink-0 place-items-center rounded-lg border border-line px-3 text-fg-secondary transition-colors hover:border-line-accent hover:text-primary"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Field>

          <Field label="Kategori">
            <select
              value={product.category}
              onChange={(e) => onPatch({ category: e.target.value as ProductInput["category"] })}
              className={inputCls}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Rozet">
            <select
              value={product.badge ?? ""}
              onChange={(e) =>
                onPatch({ badge: (e.target.value || undefined) as ProductInput["badge"] })
              }
              className={inputCls}
            >
              <option value="">Yok</option>
              {BADGE_KINDS.map((b) => (
                <option key={b} value={b}>
                  {BADGE_LABELS[b]}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Platformlar" className="sm:col-span-2">
            <div className="flex flex-wrap gap-2">
              {PLATFORM_IDS.map((id) => {
                const active = product.platform.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onPatch({
                        platform: active
                          ? product.platform.filter((x) => x !== id)
                          : [...product.platform, id],
                      })
                    }
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-[12px] font-medium transition-colors",
                      active
                        ? "border-primary/60 bg-primary-soft text-primary"
                        : "border-line bg-surface-2 text-fg-secondary hover:border-line-accent",
                    )}
                  >
                    {PLATFORM_LABELS[id]}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Kısa açıklama (kart altı)" className="sm:col-span-2">
            <input
              value={product.blurb}
              onChange={(e) => onPatch({ blurb: e.target.value })}
              maxLength={160}
              className={inputCls}
            />
          </Field>

          <Field label="Uzun açıklama (ürün sayfası)" className="sm:col-span-2">
            <textarea
              value={product.description ?? ""}
              onChange={(e) => onPatch({ description: e.target.value || undefined })}
              rows={6}
              className={cn(inputCls, "resize-y leading-relaxed")}
            />
          </Field>
        </div>
      </Card>

      {/* Fiyat ve stok */}
      <Card title="Fiyat ve stok">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Liste fiyatı (₺)" hint="Boş bırakılırsa indirim gösterilmez.">
            <input
              type="number"
              min={0}
              step="0.01"
              value={product.oldPrice ?? ""}
              onChange={(e) =>
                onPatch({ oldPrice: e.target.value === "" ? null : Number(e.target.value) })
              }
              className={inputCls}
            />
          </Field>
          <NumberField
            label="Satış fiyatı (₺)"
            value={product.price}
            min={0}
            step="0.01"
            onChange={(v) => onPatch({ price: v })}
          />
          <NumberField
            label="Stok"
            value={product.stock}
            min={0}
            onChange={(v) => onPatch({ stock: v })}
          />
          <NumberField
            label="Garanti (ay)"
            value={product.warrantyMonths ?? 0}
            min={0}
            max={120}
            onChange={(v) => onPatch({ warrantyMonths: v })}
          />
          <NumberField
            label="Puan (0–5)"
            value={product.rating}
            min={0}
            max={5}
            step="0.1"
            onChange={(v) => onPatch({ rating: v })}
          />
          <NumberField
            label="Değerlendirme sayısı"
            value={product.ratingCount}
            min={0}
            onChange={(v) => onPatch({ ratingCount: v })}
          />
          <Field label="Teslimat metni" className="sm:col-span-2">
            <input
              value={product.delivery ?? ""}
              onChange={(e) => onPatch({ delivery: e.target.value || undefined })}
              placeholder="Anında teslimat"
              className={inputCls}
            />
          </Field>
        </div>
      </Card>

      {/* Paylaşım ve etiketler */}
      <Card title="Paylaşım ve etiketler">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Paylaşımlı hesap" className="sm:col-span-2">
            <label className="inline-flex items-center gap-2 text-[13px] text-fg-secondary">
              <input
                type="checkbox"
                checked={Boolean(product.sharing)}
                onChange={(e) =>
                  onPatch({ sharing: e.target.checked ? { max: 3, used: 0 } : undefined })
                }
                className="h-4 w-4 accent-[var(--color-primary)]"
              />
              Bu ürün paylaşımlı bir hesapla teslim ediliyor
            </label>
          </Field>

          {product.sharing ? (
            <>
              <NumberField
                label="Kapasite (kaç kişilik)"
                value={product.sharing.max}
                min={1}
                max={20}
                onChange={(v) =>
                  onPatch({ sharing: { max: v, used: Math.min(product.sharing!.used, v) } })
                }
              />
              <NumberField
                label="Dolu yer"
                value={product.sharing.used}
                min={0}
                max={product.sharing.max}
                onChange={(v) => onPatch({ sharing: { max: product.sharing!.max, used: v } })}
              />
            </>
          ) : null}

          <Field
            label="Etiketler"
            hint="Virgülle ayırın. Kategori içi filtrelerde kullanılır (ör. windows, office)."
            className="sm:col-span-2"
          >
            <input
              value={(product.tags ?? []).join(", ")}
              onChange={(e) => {
                const tags = e.target.value
                  .split(",")
                  .map((t) => slugify(t))
                  .filter(Boolean);
                onPatch({ tags: tags.length ? tags : undefined });
              }}
              className={inputCls}
            />
          </Field>
        </div>
      </Card>

      {/* Silme */}
      <div className="flex items-center justify-end gap-2">
        {confirmDelete ? (
          <>
            <span className="text-[13px] text-muted">
              &quot;{product.title}&quot; katalogdan çıkarılsın mı?
            </span>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="rounded-lg border border-line px-3 py-2 text-[13px] text-fg-secondary transition-colors hover:border-line-accent"
            >
              Vazgeç
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                onDelete();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-danger px-3 py-2 text-[13px] font-semibold text-white transition-all hover:brightness-110"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Evet, sil
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-[13px] text-fg-secondary transition-colors hover:border-danger/50 hover:text-danger"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Ürünü sil
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- küçük yardımcılar ---------- */

const inputCls =
  "w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-[13px] text-fg outline-none transition-colors placeholder:text-muted-dark focus-visible:border-primary";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="mb-4 text-[15px] font-semibold text-fg">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[11px] uppercase tracking-wider text-muted-dark">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] text-muted">{hint}</span> : null}
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: string;
}) {
  return (
    <Field label={label}>
      <input
        type="number"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const n = Number(e.target.value);
          onChange(Number.isFinite(n) ? n : 0);
        }}
        className={inputCls}
      />
    </Field>
  );
}
