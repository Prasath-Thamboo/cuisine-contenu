import { ChartLine, Compass, PenTool, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const methodSteps = [
  {
    icon: ScanSearch,
    title: "Audit",
    text: "Nous analysons votre établissement, votre présence en ligne, vos concurrents et vos chiffres.",
    duration: "Semaine 1",
  },
  {
    icon: Compass,
    title: "Stratégie",
    text: "Nous définissons les priorités qui rapporteront le plus de clients, avec un plan et un budget clairs.",
    duration: "Semaine 1-2",
  },
  {
    icon: PenTool,
    title: "Création",
    text: "Design, développement, tournages : vous validez chaque étape depuis votre téléphone.",
    duration: "Semaines 2-8",
  },
  {
    icon: ChartLine,
    title: "Suivi des performances",
    text: "Chaque mois, un tableau de bord et des actions concrètes pour continuer à progresser.",
    duration: "En continu",
  },
];

export function Method() {
  return (
    <div>
      <SectionHeading
        eyebrow="La méthode"
        align="center"
        title="Quatre étapes, zéro jargon."
        description="Un process clair, pensé pour des restaurateurs qui ont déjà un métier à plein temps."
      />
      <div className="relative mt-14">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-primary via-ink/20 to-accent lg:block"
        />
        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {methodSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 0.08}
              className="glass relative h-full rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white">
                  <step.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-serif text-4xl text-ink/25">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              <p className="mt-4 inline-block rounded-full bg-primary/30 px-3 py-1 text-xs font-semibold text-ink">
                {step.duration}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  );
}
