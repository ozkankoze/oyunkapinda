import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * Marka işareti.
 *
 * Konsept: jenerik oyun kolu. Gövde koyu, yön tuşu ile aksiyon tuşları
 * marka gradyanıyla oyulmuş.
 *
 * NOT: Bilinçli olarak hiçbir üreticiye özgü işaret kullanılmıyor —
 * △○✕□ sembolleri, DualSense silueti veya benzeri tescilli tasarımlar yok.
 * Tamamen özgün ve jenerik bir gamepad formu.
 */
export function LogoMark({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="okp-mark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="0.5" stopColor="#4F8EF7" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#okp-mark)" />
      {/* Oyun kolu gövdesi */}
      <path
        d="M13.4 27.6c-2 0-3.6-1.8-3.3-3.8l1-6.6c.3-1.9 1.9-3.3 3.8-3.3h10.2c1.9 0 3.5 1.4 3.8 3.3l1 6.6c.3 2-1.3 3.8-3.3 3.8-1.4 0-2.6-.8-3.2-2l-.7-1.5h-5.4l-.7 1.5c-.6 1.2-1.8 2-3.2 2Z"
        fill="#07121A"
        fillOpacity="0.92"
      />
      {/* Yön tuşu — gövdeden oyularak gradyanı gösterir */}
      <path
        d="M16.3 18.4v3.4M14.6 20.1H18"
        stroke="url(#okp-mark)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Aksiyon tuşları */}
      <circle cx="24.4" cy="18.9" r="1.2" fill="url(#okp-mark)" />
      <circle cx="24.4" cy="21.6" r="1.2" fill="url(#okp-mark)" />
    </svg>
  );
}

export function Logo({
  className,
  showWordmark = true,
  size = 36,
}: {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}) {
  return (
    <Link
      href="/"
      aria-label={`${BRAND.name} ana sayfa`}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-xl transition-opacity hover:opacity-90",
        className,
      )}
    >
      <LogoMark size={size} />
      {showWordmark ? (
        <span className="font-display text-[19px] font-extrabold leading-none tracking-tight">
          <span className="text-fg">{BRAND.nameParts.first}</span>
          <span className="text-gradient">{BRAND.nameParts.second}</span>
        </span>
      ) : null}
    </Link>
  );
}
