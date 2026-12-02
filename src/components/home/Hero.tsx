import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { caseStudies } from "@/data/case-studies";
import { images } from "@/data/images";
import { Icon } from "@/lib/icons";
import { HeroSearch } from "./HeroSearch";

export function Hero() {
  const featured = caseStudies[0];

  return (
    <section aria-labelledby="hero-title" className="p-2 sm:p-3">
      {/* Cadre arrondi façon maquette : le hero est « posé » dans la page */}
      <div className="relative isolate flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-4xl sm:min-h-[calc(100svh-1.5rem)] sm:rounded-5xl">
        {/* Photo d'ambiance + dégradé « ciel au coucher de soleil » */}
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/75 via-surface/15 to-accent/70"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/55 via-ink/25 to-transparent"
        />

        <div className="container-page flex flex-1 flex-col pb-28 pt-32 sm:pt-40 lg:pb-10">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow flex items-center gap-3 text-white">
              Agence web · Restauration
              <span aria-hidden className="h-px w-16 bg-white/70" />
            </p>
            <h1
              id="hero-title"
              className="mt-6 text-balance text-5xl font-extrabold leading-[1.02] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(47,45,95,0.35)] sm:text-6xl lg:text-7xl"
            >
              Le web qui remplit vos tables.
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-white sm:text-xl">
              Sites, applications, contenus et réseaux sociaux conçus exclusivement pour les
              restaurants : plus de clients, plus de commandes, plus de visibilité.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/devis" size="lg">
                Estimer mon projet
                <ArrowRight className="h-5 w-5" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">
                Découvrir nos services
              </ButtonLink>
            </div>
          </div>

          {/* Cartes flottantes du bas */}
          <div className="mt-12 grid gap-4 sm:mt-auto sm:pt-16 md:grid-cols-2 md:items-end md:gap-6">
            <HeroSearch />

            {featured ? (
              <article className="glass w-full max-w-sm animate-fade-up justify-self-end rounded-3xl p-5 [animation-delay:200ms]">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="eyebrow text-[10px] text-ink-soft">Étude de cas</p>
                    <h2 className="mt-1 text-xl font-bold leading-tight text-ink">
                      {featured.client}
                    </h2>
                    <p className="mt-1 flex items-center gap-1 text-sm text-ink-soft">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {featured.type} · {featured.ville}
                    </p>
                  </div>
                  <Link
                    href={`/realisations#${featured.slug}`}
                    aria-label={`Voir l'étude de cas ${featured.client}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-glass-sm transition hover:bg-ink hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
                <p className="mt-3 text-sm font-semibold text-ink">
                  <span className="rounded-full bg-accent/50 px-2.5 py-0.5">
                    {featured.resultatPhare}
                  </span>
                </p>
                <ul className="mt-4 grid grid-cols-3 divide-x divide-ink/10 rounded-2xl bg-surface/70 py-3">
                  {featured.indicateurs.map((ind) => (
                    <li key={ind.label} className="px-1 text-center">
                      <Icon name={ind.icone} className="mx-auto h-4 w-4 text-ink" />
                      <p className="mt-1 text-sm font-bold text-ink">{ind.valeur}</p>
                      <p className="text-[10px] leading-tight text-ink-soft">{ind.label}</p>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/realisations#${featured.slug}`} className="mt-4 w-full">
                  Voir le projet
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              </article>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
