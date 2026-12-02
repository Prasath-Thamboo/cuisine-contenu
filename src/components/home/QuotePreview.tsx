import { ArrowRight, Check, FileDown, Timer } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const sampleLines = [
  { label: "Site vitrine + réservation", price: "2 500 €" },
  { label: "Click & collect", price: "900 €" },
  { label: "Shooting photo (½ journée)", price: "450 €" },
  { label: "Gestion réseaux · 12 posts/mois", price: "420 € / mois" },
  { label: "SEO local", price: "190 € / mois" },
];

export function QuotePreview() {
  return (
    <div className="relative overflow-hidden rounded-5xl bg-sunset-diag p-8 shadow-glass-lg sm:p-12 lg:p-16">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/40 blur-3xl"
      />
      <div className="relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Configurateur de devis"
            title="Votre devis détaillé, en 3 minutes."
            description="Répondez à quelques questions sur votre établissement et vos envies : le prix se calcule en direct, ligne par ligne. Repartez avec un PDF, sans engagement."
          />
          <ul className="mt-8 space-y-3">
            {[
              "Prix détaillé de chaque prestation, en temps réel",
              "Totaux création, mensuel et première année",
              "Délai estimé et remises appliquées automatiquement",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-ink">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <ButtonLink href="/devis" size="lg" className="mt-10">
            Estimer mon projet en 3 minutes
            <ArrowRight className="h-5 w-5" aria-hidden />
          </ButtonLink>
        </div>

        <Reveal>
          <div
            className="glass-strong rounded-4xl p-6 sm:p-8"
            aria-label="Exemple d'estimation"
            role="img"
          >
            <div className="flex items-center justify-between">
              <p className="font-bold text-ink">Votre estimation</p>
              <span className="rounded-full bg-accent/50 px-3 py-1 text-xs font-semibold text-ink">
                Exemple
              </span>
            </div>
            <ul className="mt-5 divide-y divide-ink/10">
              {sampleLines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4 py-3 text-sm">
                  <span className="text-ink-soft">{l.label}</span>
                  <span className="shrink-0 font-semibold text-ink">{l.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-ink p-4 text-white">
                <p className="text-xs text-white/70">Création</p>
                <p className="text-2xl font-bold">3 850 €</p>
              </div>
              <div className="rounded-2xl bg-white p-4 text-ink">
                <p className="text-xs text-ink-soft">Mensuel</p>
                <p className="text-2xl font-bold">610 €</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-ink-soft">
              <span className="flex items-center gap-1.5">
                <Timer className="h-4 w-4" aria-hidden /> 4 à 5 semaines
              </span>
              <span className="flex items-center gap-1.5">
                <FileDown className="h-4 w-4" aria-hidden /> Export PDF
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
