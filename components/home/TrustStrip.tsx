import { Zap, Users, ShieldCheck, Headphones } from "lucide-react";

/**
 * Güven şeridi.
 *
 * Bu bölüm rastgele seçilmedi: pazar araştırmasında müşteri şikâyetlerinin
 * en çok biriktiği dört başlık bunlar. Rakiplerin hiçbiri paylaşım
 * doluluğunu göstermiyor — ana ayrışma noktamız.
 */
const ITEMS = [
  {
    Icon: Zap,
    title: "Saniyeler içinde teslimat",
    text: "Otomatik teslimatlı ürünler ödeme onayından hemen sonra hesabında",
    accent: "var(--accent)",
  },
  {
    Icon: Users,
    title: "Paylaşım bilgisi açık",
    text: "Her hesabın kaç kişiyle paylaşıldığını satın almadan önce görürsün",
    accent: "var(--primary)",
  },
  {
    Icon: ShieldCheck,
    title: "12 ay garanti",
    text: "Hesabında sorun çıkarsa 2 saat içinde yenisiyle değiştiriyoruz",
    accent: "var(--success)",
  },
  {
    Icon: Headphones,
    title: "7/24 gerçek destek",
    text: "Ortalama ilk yanıt süresi 12 dakika, bot değil insan",
    accent: "var(--secondary)",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Neden bizden alışveriş yapmalısın"
      className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
    >
      {ITEMS.map(({ Icon, title, text, accent }) => (
        <div key={title} className="group flex items-start gap-3.5 bg-surface p-4 transition-colors hover:bg-surface-2">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface-2 transition-transform duration-300 group-hover:scale-110"
            style={{ color: accent }}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-fg">{title}</p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
