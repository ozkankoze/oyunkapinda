import {
  Gift,
  Gamepad,
  Gamepad2,
  Monitor,
  MonitorCog,
  KeyRound,
  CreditCard,
  Percent,
  Repeat,
  Dices,
  Trophy,
  Swords,
  LayoutGrid,
  Store,
  Heart,
  Package,
  type LucideIcon,
} from "lucide-react";

/**
 * İkon adından componente eşleme.
 *
 * Data dosyalarında ikonlar string olarak tutuluyor (ileride CMS'ten
 * gelebilsin diye). Dinamik import yerine açık bir harita kullanıyoruz;
 * böylece tree-shaking çalışıyor ve bundle şişmiyor.
 */
const ICONS: Record<string, LucideIcon> = {
  Gift,
  Gamepad,
  Gamepad2,
  Monitor,
  MonitorCog,
  KeyRound,
  CreditCard,
  Percent,
  Repeat,
  Dices,
  Trophy,
  Swords,
  LayoutGrid,
  Store,
  Heart,
};

export function Icon({
  name,
  className,
  strokeWidth = 2,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name] ?? Package;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
