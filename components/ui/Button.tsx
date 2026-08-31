import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-brand-gradient font-semibold shadow-[0_8px_24px_-10px_rgba(34,211,238,0.7)] " +
    "hover:brightness-110 hover:shadow-[0_10px_30px_-8px_rgba(34,211,238,0.85)] active:brightness-95",
  secondary:
    "bg-surface-3 text-fg border border-line-strong hover:bg-surface-hover hover:border-line-accent",
  ghost: "text-fg-secondary hover:text-fg hover:bg-surface-2",
  outline:
    "border border-line-strong text-fg-secondary hover:text-fg hover:border-primary/60 hover:bg-primary-soft/30",
};

const SIZES: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px] rounded-lg gap-1.5",
  md: "h-10 px-4 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-[15px] rounded-xl gap-2",
};

const BASE =
  "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 " +
  "disabled:opacity-50 disabled:pointer-events-none select-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: CommonProps & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link href={href} className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...rest}>
      {children}
    </Link>
  );
}
