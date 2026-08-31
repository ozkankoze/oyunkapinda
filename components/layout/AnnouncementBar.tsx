"use client";

import { useState } from "react";
import { Megaphone, ChevronDown, Flame } from "lucide-react";
import { InstagramIcon, YoutubeIcon, WhatsappIcon } from "@/components/ui/SocialIcons";
import { ANNOUNCEMENTS } from "@/data/campaigns";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Üst duyuru barı.
 * İçerik data/campaigns.ts -> ANNOUNCEMENTS üzerinden gelir;
 * ileride admin panelinden beslenecek şekilde ayrıldı.
 */
export function AnnouncementBar() {
  const [currency, setCurrency] = useState<"TRY" | "USD" | "EUR">("TRY");

  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS]; // kayan şerit için iki tur

  return (
    <div className="relative z-40 border-b border-line bg-bg-elevated">
      <div className="mx-auto flex h-10 max-w-[1600px] items-center gap-3 px-3 sm:px-4">
        {/* Sosyal — mobilde gizli */}
        <div className="hidden items-center gap-1 md:flex">
          {[
            { Icon: WhatsappIcon, label: "WhatsApp", href: BRAND.support.whatsapp },
            { Icon: InstagramIcon, label: "Instagram", href: BRAND.social.instagram },
            { Icon: YoutubeIcon, label: "YouTube", href: BRAND.social.youtube },
          ].map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid h-7 w-7 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-primary"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
          <span className="mx-1 h-4 w-px bg-line" aria-hidden="true" />
        </div>

        <Megaphone className="hidden h-3.5 w-3.5 shrink-0 text-secondary sm:block" aria-hidden="true" />

        {/* Kayan duyurular */}
        <div className="relative flex-1 overflow-hidden" aria-live="off">
          <div className="marquee-track flex w-max items-center gap-8">
            {items.map((a, i) => (
              <span key={i} className="flex shrink-0 items-center gap-2 text-[12px]">
                <span className="font-semibold tracking-wide text-primary">{a.tag}</span>
                <span className="text-muted">{a.text}</span>
                <span className="text-muted-dark" aria-hidden="true">
                  •
                </span>
              </span>
            ))}
          </div>
          {/* Kenar yumuşatma */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-bg-elevated to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-bg-elevated to-transparent" />
        </div>

        {/* Sağ araçlar */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-md bg-accent/10 px-2 py-1 text-[11px] font-semibold text-accent lg:inline-flex">
            <Flame className="h-3 w-3" />
            Haftalık drop
          </span>
          <label className="relative">
            <span className="sr-only">Para birimi</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as typeof currency)}
              className={cn(
                "h-7 cursor-pointer appearance-none rounded-md border border-line bg-surface pl-2.5 pr-6",
                "text-[11px] font-medium text-fg-secondary transition-colors hover:border-line-strong",
              )}
            >
              <option value="TRY">₺ TRY</option>
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
