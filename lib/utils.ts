/** Sınıf birleştirici — koşullu Tailwind sınıfları için */
export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const tryFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 1299.9 -> "₺1.299,90" */
export function formatPrice(value: number) {
  return tryFormatter.format(value);
}

const compactFormatter = new Intl.NumberFormat("tr-TR", { notation: "compact" });

/** 12400 -> "12 B" */
export function formatCompact(value: number) {
  return compactFormatter.format(value);
}

/** İndirim yüzdesi — aşağı yuvarlanır, abartılı görünmesin diye */
export function discountPercent(oldPrice: number | null, price: number) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.floor(((oldPrice - price) / oldPrice) * 100);
}

/** Türkçe karakterleri düzgün çeviren slug üretici */
export function slugify(input: string) {
  const map: Record<string, string> = {
    ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
    ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
  };
  return input
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => map[ch] ?? ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Türkçe arama için normalleştirme.
 * "GTA" ararken "gta", "Fıstık" ararken "fistik" eşleşsin diye.
 */
export function normalizeForSearch(input: string) {
  const map: Record<string, string> = {
    ç: "c", ğ: "g", ı: "i", i: "i", ö: "o", ş: "s", ü: "u",
  };
  return input
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıiöşü]/g, (ch) => map[ch] ?? ch);
}
