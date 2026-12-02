import { Gauge, HandHeart, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { Method } from "@/components/home/Method";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/data/images";
import { keyStats } from "@/data/navigation";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "L'agence : notre histoire, notre méthode, nos valeurs",
  description:
    "Cuisine&Contenu est née en cuisine : une agence web fondée par des passionnés de restauration, pour les restaurateurs. Découvrez notre méthode et nos valeurs.",
  path: "/a-propos",
});

const values = [
  {
    icon: HandHeart,
    title: "Le terrain d'abord",
    text: "Avant de dessiner quoi que ce soit, on vient manger chez vous, on observe le service, on parle à vos équipes.",
  },
  {
    icon: Gauge,
    title: "Des résultats mesurables",
    text: "Réservations, commandes, abonnés : chaque action a un objectif chiffré, suivi chaque mois.",
  },
  {
    icon: ShieldCheck,
    title: "Transparence totale",
    text: "Prix clairs, pas de frais cachés, et tout ce que nous créons vous appartient.",
  },
  {
    icon: Leaf,
    title: "Sobriété numérique",
    text: "Des sites légers et rapides : meilleurs pour vos clients, pour Google, et pour la planète.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="L'agence"
        title="Née en cuisine, pensée pour les restaurateurs."
        description="Cuisine&Contenu, c'est une équipe de développeurs, designers, vidéastes et community managers qui ont tous un point commun : l'amour des bonnes tables."
        breadcrumb={[{ name: "L'agence", path: "/a-propos" }]}
      />

      <section className="section pt-12">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-5xl shadow-glass-lg">
              <Image
                src={images.kitchen.src}
                alt={images.kitchen.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <h2 className="font-serif text-4xl text-ink">Notre histoire</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Tout a commencé derrière un passe. Après des années en salle et en cuisine, nous
                avons vu trop de restaurants excellents rester invisibles en ligne, ou reverser un
                tiers de leurs commandes aux plateformes.
              </p>
              <p>
                Nous avons donc créé l&apos;agence que nous aurions voulu avoir : spécialisée, à
                l&apos;écoute, capable de livrer un site, une app ou une vidéo sans jargon, au
                rythme d&apos;un restaurant.
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {keyStats.map((s) => (
                <li key={s.label} className="glass rounded-3xl p-5">
                  <p className="font-serif text-3xl text-ink">{s.value}</p>
                  <p className="text-sm text-ink-soft">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-sunset-soft">
        <div className="container-page">
          <Method />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <h2 className="text-center font-serif text-4xl text-ink sm:text-5xl">Nos valeurs</h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="glass rounded-3xl p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/60 to-accent/60">
                  <v.icon className="h-6 w-6 text-ink" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <FinalCta />
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "L'agence", path: "/a-propos" }])} />
    </>
  );
}
