import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { Icon } from "@/lib/icons";

export function ServicesGrid({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <div>
      {withHeading ? (
        <SectionHeading
          eyebrow="Nos services"
          title={
            <>
              Tout le digital de votre restaurant,{" "}
              <em className="text-ink-soft">sous un même toit</em>.
            </>
          }
          description="Du site qui prend les réservations à l'app de livraison, en passant par les Reels qui font saliver : nous couvrons chaque point de contact avec vos clients."
        />
      ) : null}
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 0.08} className="h-full">
            <Link
              href={`/services/${s.slug}`}
              className="glass group flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-glass-lg"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/60 to-accent/60">
                  <Icon name={s.icone} className="h-6 w-6 text-ink" />
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface transition group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink">{s.titre}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{s.accroche}</p>
              <p className="mt-5 text-sm font-semibold text-ink">{s.prixIndicatif}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
