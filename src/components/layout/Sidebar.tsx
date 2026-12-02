"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shortcutNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Barre latérale verticale d'icônes, flottante à gauche (desktop uniquement). */
export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Raccourcis"
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <ul className="glass flex flex-col items-center gap-2 rounded-full p-2">
        {shortcutNav.map(({ href, label, icon: IconCmp }, i) => {
          const active = isActive(pathname, href);
          // Comme la maquette : la dernière icône est séparée et teintée Peach
          const isLast = i === shortcutNav.length - 1;
          return (
            <li
              key={href}
              className={cn("group relative", isLast && "mt-2 border-t border-ink/10 pt-3")}
            >
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-all",
                  active
                    ? "bg-ink text-white shadow-glass-sm"
                    : isLast
                      ? "bg-accent/70 text-ink hover:bg-accent"
                      : "text-ink hover:bg-white",
                )}
              >
                <IconCmp className="h-5 w-5" aria-hidden />
              </Link>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Version mobile : barre d'onglets fixée en bas de l'écran. */
export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Raccourcis"
      className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="glass-strong mx-auto flex max-w-md items-center justify-between rounded-full px-2 py-1.5">
        {shortcutNav.map(({ href, label, icon: IconCmp }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-semibold transition-colors",
                  active ? "bg-ink text-white" : "text-ink",
                )}
              >
                <IconCmp className="h-5 w-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
