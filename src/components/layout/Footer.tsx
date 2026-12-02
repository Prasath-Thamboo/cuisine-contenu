import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import { CookieSettingsButton } from "./CookieBanner";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink pb-32 pt-20 text-white lg:pb-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="container-page relative">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" className="h-8" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
              {site.tagline}. Sites, apps, contenus et réseaux sociaux pour remplir vos tables.
            </p>
          </div>

          <div>
            <h2 className="eyebrow mb-4 text-white/60">Services</h2>
            <ul className="space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/85 hover:text-accent">
                    {s.titreCourt}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4 text-white/60">L&apos;agence</h2>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/a-propos", label: "À propos" },
                { href: "/realisations", label: "Réalisations" },
                { href: "/devis", label: "Configurateur de devis" },
                { href: "/contact", label: "Contact" },
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/confidentialite", label: "Confidentialité" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/85 hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4 text-white/60">Contact</h2>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={site.phoneHref} className="hover:text-accent">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>
                  {site.address.street}, {site.address.postalCode} {site.address.city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legal.company}. Tous droits réservés.
          </p>
          <p>Fait avec soin pour les restaurateurs.</p>
        </div>
      </div>
    </footer>
  );
}
