import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site Cuisine&Contenu : éditeur, hébergeur, propriété intellectuelle.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Informations légales"
        title="Mentions légales"
        breadcrumb={[{ name: "Mentions légales", path: "/mentions-legales" }]}
      />
      <section className="section pt-12">
        <div className="container-page">
          <article className="glass prose-legal max-w-3xl rounded-4xl p-7 sm:p-12">
            <p className="rounded-2xl bg-accent/30 p-4 text-sm text-ink">
              Les informations entre crochets et les données de l&apos;entreprise (SIRET, adresse…)
              sont à compléter dans <code>src/lib/site.ts</code> avant la mise en ligne.
            </p>
            <h2>Éditeur du site</h2>
            <p>
              {site.legal.company}, société par actions simplifiée au capital de [montant] €,
              immatriculée au RCS de [ville] sous le numéro SIRET {site.legal.siret}.
              <br />
              Siège social : {site.address.street}, {site.address.postalCode} {site.address.city}.
              <br />
              Email : {site.email} · Téléphone : {site.phone}
              <br />
              N° de TVA intracommunautaire : [à compléter]
            </p>
            <h2>Directeur de la publication</h2>
            <p>{site.legal.director}</p>
            <h2>Hébergement</h2>
            <p>{site.legal.host}</p>
            <h2>Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble des contenus de ce site (textes, logos, visuels, code) est la
              propriété de {site.legal.company} ou de ses partenaires. Toute reproduction sans
              autorisation préalable est interdite. Les photographies d&apos;illustration
              proviennent d&apos;Unsplash et sont utilisées conformément à leur licence.
            </p>
            <h2>Estimations de prix</h2>
            <p>
              Les montants affichés par le configurateur de devis sont des estimations indicatives,
              hors taxes, qui ne constituent pas une offre contractuelle. Seul un devis signé après
              échange engage les parties.
            </p>
            <h2>Données personnelles</h2>
            <p>
              Le traitement de vos données est détaillé dans notre{" "}
              <Link href="/confidentialite" className="font-semibold text-ink underline">
                politique de confidentialité
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Mentions légales", path: "/mentions-legales" }])} />
    </>
  );
}
