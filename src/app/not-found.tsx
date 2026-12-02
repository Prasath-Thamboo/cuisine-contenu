import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-sunset pb-24 pt-32">
      <div className="container-page">
        <div className="glass mx-auto max-w-xl rounded-5xl p-10 text-center">
          <UtensilsCrossed className="mx-auto h-12 w-12 text-ink" aria-hidden />
          <p className="eyebrow mt-6 text-ink-soft">Erreur 404</p>
          <h1 className="mt-3 font-serif text-4xl text-ink">Ce plat n&apos;est plus à la carte.</h1>
          <p className="mt-4 text-ink-soft">
            La page que vous cherchez n&apos;existe pas ou a été déplacée.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
            <ButtonLink href="/devis" variant="secondary">
              Estimer mon projet <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
