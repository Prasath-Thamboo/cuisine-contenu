import { PageHeader } from "@/components/layout/PageHeader";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Politique de confidentialité (RGPD)",
  description:
    "Comment Cuisine&Contenu collecte, utilise et protège vos données personnelles, et comment exercer vos droits (RGPD).",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <>
      <PageHeader
        eyebrow="RGPD"
        title="Politique de confidentialité"
        description="Vos données servent à une seule chose : répondre à votre demande. Voici le détail."
        breadcrumb={[{ name: "Confidentialité", path: "/confidentialite" }]}
      />
      <section className="section pt-12">
        <div className="container-page">
          <article className="glass prose-legal max-w-3xl rounded-4xl p-7 sm:p-12">
            <p className="text-sm">Dernière mise à jour : [date à compléter]</p>

            <h2>Responsable du traitement</h2>
            <p>
              {site.legal.company}, {site.address.street}, {site.address.postalCode}{" "}
              {site.address.city}. Contact : {site.email}.
            </p>

            <h2>Données collectées et finalités</h2>
            <ul>
              <li>
                <strong>Configurateur de devis</strong> : vos réponses (type d&apos;établissement,
                besoins, budget) et vos coordonnées (nom, établissement, email, téléphone), afin
                d&apos;établir et de vous envoyer un devis. Base légale : mesures précontractuelles
                prises à votre demande.
              </li>
              <li>
                <strong>Formulaire de contact</strong> : nom, email, téléphone, message, afin de
                vous répondre. Base légale : votre consentement.
              </li>
              <li>
                <strong>Assistant (chatbot)</strong> : les messages que vous saisissez et un
                identifiant de session aléatoire, afin de répondre à vos questions. N&apos;y
                saisissez pas de données sensibles.
              </li>
              <li>
                <strong>Mesure d&apos;audience</strong> : uniquement si vous l&apos;acceptez via la
                bannière cookies.
              </li>
            </ul>

            <h2>Stockage local</h2>
            <p>
              Le configurateur enregistre votre devis en cours dans le stockage local de votre
              navigateur (localStorage) pour que vous puissiez le reprendre ; l&apos;historique du
              chat est conservé le temps de la session (sessionStorage). Ces données restent sur
              votre appareil et ne sont envoyées que lorsque vous cliquez sur « Envoyer ».
            </p>

            <h2>Destinataires et sous-traitants</h2>
            <p>
              Les données sont traitées par l&apos;équipe de {site.legal.company} et transitent par
              nos outils d&apos;automatisation (n8n), notre hébergeur et, pour le chatbot, un
              fournisseur d&apos;intelligence artificielle. [Listez ici vos sous-traitants et leur
              localisation.]
            </p>

            <h2>Durée de conservation</h2>
            <p>
              Demandes de devis et de contact : 3 ans à compter du dernier échange. Conversations du
              chatbot : [durée à définir]. Choix relatifs aux cookies : 6 mois.
            </p>

            <h2>Vos droits</h2>
            <p>
              Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de
              limitation, d&apos;opposition et de portabilité. Écrivez-nous à {site.email}. Vous
              pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
            </p>

            <h2>Cookies</h2>
            <p>
              Aucun cookie non essentiel n&apos;est déposé sans votre accord. Vous pouvez modifier
              votre choix à tout moment via le lien « Gérer les cookies » en bas de page. Refuser
              est aussi simple qu&apos;accepter.
            </p>
          </article>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Confidentialité", path: "/confidentialite" }])} />
    </>
  );
}
