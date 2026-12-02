import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuoteConfigurator } from "@/components/quote/QuoteConfigurator";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Configurateur de devis : estimez votre projet en 3 minutes",
  description:
    "Site web, applications, réseaux sociaux, SEO : construisez votre projet pas à pas et obtenez une estimation détaillée, ligne par ligne, avec export PDF.",
  path: "/devis",
  ogTitle: "Estimez votre projet en 3 minutes",
});

export default function DevisPage() {
  return (
    <>
      <PageHeader
        eyebrow="Configurateur de devis"
        title="Construisez votre projet, voyez le prix en direct."
        description="8 étapes, environ 3 minutes. Vos réponses sont sauvegardées automatiquement : vous pouvez reprendre plus tard."
        breadcrumb={[{ name: "Devis", path: "/devis" }]}
      />
      <section className="pb-24 pt-10">
        <div className="container-page">
          <Suspense fallback={<div className="glass h-96 animate-pulse rounded-4xl" />}>
            <QuoteConfigurator />
          </Suspense>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Devis", path: "/devis" }])} />
    </>
  );
}
