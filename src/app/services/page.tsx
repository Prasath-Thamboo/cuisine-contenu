import { FinalCta } from "@/components/home/FinalCta";
import { Method } from "@/components/home/Method";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { services } from "@/data/services";
import { breadcrumbJsonLd, JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Nos services pour restaurants",
  description:
    "Site web, applications de commande et de livraison, création de contenu, gestion des réseaux sociaux, SEO local, refonte et suivi des performances : tous nos services pour restaurants.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nos services"
        title="Tout ce qu'il faut pour remplir votre salle, et vos commandes."
        description="Sept expertises complémentaires, un seul interlocuteur qui connaît la restauration. Prenez un service, ou combinez-les : les remises de bundle s'appliquent automatiquement dans le configurateur."
        breadcrumb={[{ name: "Services", path: "/services" }]}
      />
      <section className="section pt-12">
        <div className="container-page">
          <ServicesGrid withHeading={false} />
        </div>
      </section>
      <section className="section pt-0">
        <div className="container-page">
          <Method />
        </div>
      </section>
      <section className="section pt-0">
        <div className="container-page">
          <FinalCta />
        </div>
      </section>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Services", path: "/services" }]),
          ...services.map(serviceJsonLd),
        ]}
      />
    </>
  );
}
