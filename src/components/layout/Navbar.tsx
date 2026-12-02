"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Barre de navigation flottante en pilule, centrée, en verre dépoli. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const pill = cn(
    "rounded-full border border-white/70 backdrop-blur-xl transition-all duration-300",
    scrolled ? "bg-white/85 shadow-glass" : "bg-white/65 shadow-glass-sm",
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-8 sm:pt-6">
      <div className="pointer-events-auto w-full max-w-6xl">
        {/* Trois pilules distinctes, comme la maquette : logo · barre segmentée · action */}
        <nav aria-label="Navigation principale" className="flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="Cuisine&Contenu — accueil"
            className={cn(pill, "flex h-14 shrink-0 items-center px-4 sm:h-16 sm:px-6")}
          >
            <Logo className="h-4 min-[380px]:h-5 sm:h-6" />
          </Link>

          <ul className={cn(pill, "hidden h-16 items-stretch p-1.5 lg:flex")}>
            {mainNav.map((item, i) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="flex items-stretch">
                  {i > 0 ? <span aria-hidden className="my-3 w-px bg-ink/10" /> : null}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex flex-col justify-center rounded-full px-6 transition-colors",
                      active ? "bg-surface" : "hover:bg-white/80",
                    )}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-wider text-ink-soft">
                      {item.hint}
                    </span>
                    <span className="text-sm font-semibold text-ink">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={cn(pill, "flex h-14 items-center gap-1.5 p-1.5 sm:h-16")}>
            <ButtonLink href="/devis" size="sm" className="h-11 sm:h-[52px] sm:px-6">
              <span className="hidden sm:inline">Estimer mon projet</span>
              <span className="max-[379px]:sr-only sm:hidden">Devis</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass-strong mt-2 rounded-3xl p-3 lg:hidden"
            >
              <ul className="flex flex-col">
                {[...mainNav, { href: "/devis", label: "Configurateur de devis" }].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-surface"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
