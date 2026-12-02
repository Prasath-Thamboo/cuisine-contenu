import { ArrowRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";
import { site } from "@/lib/site";

export function FinalCta({
  title = "Prêt à remplir vos tables ?",
  text = "Estimez votre projet en 3 minutes ou réservez un appel de 30 minutes avec un expert de la restauration.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-5xl px-6 py-16 text-center shadow-glass-lg sm:px-12 sm:py-24">
      <Image
        src={images.interiorEvening.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/80 via-ink/70 to-accent/80"
      />
      <h2 className="mx-auto max-w-3xl text-balance text-4xl font-extrabold text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{text}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/devis" size="lg" variant="accent">
          Estimer mon projet <ArrowRight className="h-5 w-5" aria-hidden />
        </ButtonLink>
        {site.calendlyUrl ? (
          <ButtonLink href={site.calendlyUrl} external size="lg" variant="secondary">
            <CalendarDays className="h-5 w-5" aria-hidden /> Prendre rendez-vous
          </ButtonLink>
        ) : (
          <ButtonLink href="/contact" size="lg" variant="secondary">
            <CalendarDays className="h-5 w-5" aria-hidden /> Nous contacter
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
