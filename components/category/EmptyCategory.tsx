import Link from "next/link";
import { PackageOpen, ArrowRight } from "lucide-react";

/**
 * Henüz ürünü olmayan kategori için boş durum.
 * Sahte ürün veya "yakında" sayacı uydurulmaz; kullanıcı var olan
 * kategorilere yönlendirilir.
 */
export function EmptyCategory({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface-2 text-muted">
        <PackageOpen className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="text-[15px] font-semibold text-fg">
        {label} kategorisinde henüz ürün yok
      </p>
      <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-muted">
        Bu kategoriyi hazırlıyoruz. Ürünler eklendiğinde burada listelenecek.
      </p>
      <Link
        href="/kategoriler"
        className="group mt-5 inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2 text-[13px] font-medium text-fg-secondary transition-colors hover:border-line-accent hover:text-primary"
      >
        Diğer kategorilere göz at
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
