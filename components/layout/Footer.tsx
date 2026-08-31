"use client";

import Link from "next/link";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { InstagramIcon, YoutubeIcon, XIcon, DiscordIcon } from "@/components/ui/SocialIcons";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const COLUMNS = [
  {
    title: "Oyunlar",
    links: [
      { label: "PlayStation", href: "/kategori/playstation" },
      { label: "Ön Siparişler", href: "/kategori/playstation?durum=on-siparis" },
      { label: "Kombo Paketler", href: "/kategori/combo-paketler" },
      { label: "Fırsat Paketleri", href: "/kategori/firsat-paketleri" },
      { label: "Tüm Kategoriler", href: "/kategoriler" },
    ],
  },
  {
    title: "Dijital Ürünler",
    links: [
      { label: "Windows Lisans", href: "/kategori/dijital-yazilim?tur=windows" },
      { label: "Office", href: "/kategori/dijital-yazilim?tur=office" },
      { label: "Antivirüs", href: "/kategori/dijital-yazilim?tur=antivirus" },
      { label: "Abonelikler", href: "/kategori/abonelikler" },
      { label: "Sosyal Medya", href: "/kategori/sosyal-medya" },
    ],
  },
  {
    title: "Destek",
    links: [
      { label: "Yardım Merkezi", href: "/yardim" },
      { label: "İletişim", href: "/iletisim" },
      { label: "Sipariş Sorgula", href: "/siparis-sorgula" },
      { label: "Sık Sorulan Sorular", href: "/sss" },
      { label: "Garanti Koşulları", href: "/garanti" },
    ],
  },
  {
    title: "Kurumsal",
    links: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "Gizlilik Politikası", href: "/gizlilik" },
      { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
      { label: "Mesafeli Satış Sözleşmesi", href: "/mesafeli-satis" },
      { label: "İptal ve İade Politikası", href: "/iade" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-bg-elevated">
      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(240px,1fr)_2.4fr]">
          {/* Marka */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-[13px] leading-relaxed text-muted">{BRAND.description}</p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              <span className="text-[11px] leading-tight text-muted">
                ETBİS kayıtlı işletme
                <span className="block text-muted-dark">
                  VKN {BRAND.legal.taxNumber} · {BRAND.legal.taxOffice}
                </span>
              </span>
            </div>

            <div className="mt-5 flex gap-2">
              {[
                { Icon: InstagramIcon, label: "Instagram", href: BRAND.social.instagram },
                { Icon: YoutubeIcon, label: "YouTube", href: BRAND.social.youtube },
                { Icon: XIcon, label: "X", href: BRAND.social.x },
                { Icon: DiscordIcon, label: "Discord", href: BRAND.social.discord },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-line-accent hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Linkler — masaüstünde kolon, mobilde akordeon */}
          <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
            {COLUMNS.map((col) => (
              <FooterColumn key={col.title} title={col.title} links={col.links} />
            ))}
          </div>
        </div>
      </div>

      {/* Alt şerit */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row">
          <p className="order-2 text-[12px] text-muted-dark sm:order-1">
            © {new Date().getFullYear()} {BRAND.legal.company} · Tüm hakları saklıdır.
          </p>
          <div className="order-1 flex items-center gap-2 sm:order-2" aria-label="Kabul edilen ödeme yöntemleri">
            {["VISA", "MASTERCARD", "TROY", "HAVALE"].map((m) => (
              <span
                key={m}
                className="rounded-md border border-line bg-surface px-2.5 py-1 text-[10px] font-bold tracking-wider text-muted"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-line py-3 sm:border-none sm:py-0">
      {/* Mobil: akordeon başlığı */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left sm:pointer-events-none sm:mb-3"
      >
        <span className="text-[13px] font-semibold text-fg">{title}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted transition-transform sm:hidden",
            open && "rotate-180",
          )}
        />
      </button>
      <ul
        className={cn(
          "flex-col gap-2 overflow-hidden transition-all sm:flex sm:max-h-none sm:pt-0",
          open ? "flex max-h-96 pt-3" : "hidden max-h-0",
        )}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13px] text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
