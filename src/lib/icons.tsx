import {
  Bike,
  CalendarCheck,
  ChartLine,
  ChefHat,
  Clapperboard,
  Globe,
  HeartHandshake,
  MessagesSquare,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Store,
  Target,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

/** Registre des icônes utilisables dans les fichiers de données (src/data). */
export const icons = {
  globe: Globe,
  smartphone: Smartphone,
  clapperboard: Clapperboard,
  messages: MessagesSquare,
  search: Search,
  refresh: RefreshCw,
  chartLine: ChartLine,
  chefHat: ChefHat,
  bike: Bike,
  settings: Settings,
  store: Store,
  utensils: UtensilsCrossed,
  target: Target,
  rocket: Rocket,
  sparkles: Sparkles,
  calendar: CalendarCheck,
  heart: HeartHandshake,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden />;
}
