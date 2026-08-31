"use client";

import Link from "next/link";
import { Bell, ShoppingCart, User, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { SearchBar } from "./SearchBar";
import { MainNavigation } from "./MainNavigation";
import { MobileMenu } from "./MobileMenu";
import { useCartCount } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Header() {
  const cartCount = useCartCount();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  /* Sayfa kaydırılınca header'a cam efekti ve gölge ekle */
  useEffect(() => {
    function onScroll() {
      setStuck(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          stuck ? "glass border-line-strong shadow-[0_8px_32px_-16px_rgba(0,0,0,0.9)]" : "border-line bg-bg",
        )}
      >
        {/* Üst sıra: logo · arama · aksiyonlar */}
        <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-3 sm:gap-4 sm:px-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menüyü aç"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Logo className="shrink-0" showWordmark />

          {/* Masaüstü arama */}
          <SearchBar className="mx-auto hidden w-full max-w-2xl md:block" />

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label="Bildirimler"
              className="relative hidden h-10 w-10 place-items-center rounded-xl border border-line text-fg-secondary transition-colors hover:border-line-strong hover:text-fg sm:grid"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                2
              </span>
            </button>

            <Link
              href="/hesap"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-2.5 text-[13px] font-medium text-fg-secondary transition-colors hover:border-line-strong hover:text-fg sm:px-3"
            >
              <User className="h-[18px] w-[18px]" />
              <span className="hidden lg:inline">Giriş / Kayıt</span>
            </Link>

            <Link
              href="/sepet"
              aria-label={`Sepet, ${cartCount} ürün`}
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-fg-secondary transition-all hover:border-primary/60 hover:text-primary"
            >
              <ShoppingCart className="h-[18px] w-[18px]" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand-gradient px-1 text-[10px] font-bold tabular-nums">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </Link>
          </div>
        </div>

        {/* Mobil arama — ayrı satır */}
        <div className="border-t border-line px-3 py-2.5 md:hidden">
          <SearchBar />
        </div>

        {/* Ana navigasyon — yalnızca masaüstü */}
        <MainNavigation className="hidden lg:block" />
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
