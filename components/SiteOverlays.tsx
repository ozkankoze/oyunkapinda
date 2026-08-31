"use client";

import { usePathname } from "next/navigation";
import { ChatWidget } from "@/components/ChatWidget";
import { CookiePopup } from "@/components/CookiePopup";

/**
 * Sayfanın üstünde yüzen vitrin bileşenleri.
 *
 * Yönetim panelinde gizleniyorlar: canlı destek balonu ve bildirim
 * kutusu formun ve ürün listesinin üstünü kapatıyor, panelde de bir
 * işlevleri yok.
 */
export function SiteOverlays() {
  const pathname = usePathname();
  if (pathname?.startsWith("/yonetim")) return null;

  return (
    <>
      <ChatWidget />
      <CookiePopup />
    </>
  );
}
