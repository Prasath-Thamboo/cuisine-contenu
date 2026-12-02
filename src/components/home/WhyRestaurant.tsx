import { ChefHat, Clock, Coins, HeartHandshake } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";

const reasons = [
  {
    icon: ChefHat,
    title: "On parle votre langue",
    text: "Coup de feu, couverts, food cost, ticket moyen : pas besoin de traduire votre métier. On comprend vos contraintes de service.",
  },
  {
    icon: Coins,
    title: "Récupérer vos marges",
    text: "Réservations et commandes en direct, sans 25 à 30 % de commission reversés aux plateformes.",
  },
  {
    icon: Clock,
    title: "On respecte votre rythme",
    text: "Tournages hors service, validation en 2 minutes sur mobile, interlocuteur unique joignable.",
  },
  {
    icon: HeartHandshake,
    title: "Des outils éprouvés",
    text: "Ce qui marche pour 120 restaurants est déjà rodé : vous profitez de nos modèles, pas de nos essais.",
  },
];

export function WhyRestaurant() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Notre différence"
          title={
            <>
              Pourquoi une agence <em>100 % restauration</em> ?
            </>
          }
          description="Une agence généraliste fait aussi des sites pour des cabinets comptables. Nous, nous ne faisons que des restaurants : chaque projet profite de tout ce que nous avons appris chez les autres."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06} className="glass h-full rounded-3xl p-6">
              <r.icon className="h-6 w-6 text-ink" aria-hidden />
              <h3 className="mt-4 font-bold text-ink">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
      <Reveal className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-5xl shadow-glass-lg">
          <Image
            src={images.chef.src}
            alt={images.chef.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-accent/40 via-transparent to-primary/30"
          />
        </div>
        <div className="glass absolute -bottom-6 left-6 right-6 rounded-3xl p-5 sm:left-auto sm:w-72">
          <p className="font-serif text-3xl text-ink">-28 %</p>
          <p className="text-sm text-ink-soft">
            de commissions de plateformes en moyenne la première année
          </p>
        </div>
      </Reveal>
    </div>
  );
}
