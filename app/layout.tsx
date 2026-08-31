import type { Metadata, Viewport } from "next";
// Fontlar npm üzerinden self-host ediliyor: build sırasında ağ gerekmiyor,
// canlıda Google'a dış istek gitmiyor (daha hızlı + CSP dostu).
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { CookiePopup } from "@/components/CookiePopup";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${BRAND.domain}`),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: [
    "ucuz oyun",
    "steam key",
    "playstation oyun",
    "epin",
    "dijital oyun satın al",
    "oyun hesabı",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0b0a18",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen antialiased">
        {/* Klavye kullanıcıları için içeriğe atlama */}
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#07121a]"
        >
          İçeriğe atla
        </a>

        <div className="relative z-10 flex min-h-screen flex-col">
          <AnnouncementBar />
          <Header />
          <main id="icerik" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>

        <ChatWidget />
        <CookiePopup />
      </body>
    </html>
  );
}
