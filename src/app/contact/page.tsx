import { CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact et prise de rendez-vous",
  description:
    "Une question, un projet ? Écrivez-nous ou réservez un appel de 30 minutes avec un expert du digital pour la restauration.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre restaurant."
        description="Écrivez-nous, appelez-nous ou réservez directement un créneau : on vous répond sous 24 h ouvrées."
        breadcrumb={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="section pt-12">
        <div className="container-page grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <GlassCard strong className="p-6 sm:p-10">
            <h2 className="mb-6 font-serif text-3xl text-ink">Envoyez-nous un message</h2>
            <ContactForm />
          </GlassCard>

          <div className="flex flex-col gap-5">
            <GlassCard className="bg-gradient-to-br from-primary/40 to-accent/40 p-7">
              <CalendarDays className="h-8 w-8 text-ink" aria-hidden />
              <h2 className="mt-4 text-xl font-bold text-ink">Prendre rendez-vous</h2>
              <p className="mt-2 text-sm text-ink-soft">
                30 minutes en visio ou par téléphone pour faire le point sur votre établissement,
                sans engagement.
              </p>
              {site.calendlyUrl ? (
                <ButtonLink href={site.calendlyUrl} external className="mt-5">
                  Choisir un créneau
                </ButtonLink>
              ) : (
                <p className="mt-5 text-sm font-semibold text-ink">
                  Indiquez « Prendre rendez-vous » dans le formulaire : nous vous proposons un
                  créneau.
                </p>
              )}
            </GlassCard>

            <GlassCard className="p-7">
              <h2 className="text-xl font-bold text-ink">Nos coordonnées</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-ink hover:underline"
                  >
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                  <a href={site.phoneHref} className="font-semibold text-ink hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                  <span className="text-ink">
                    {site.address.street}
                    <br />
                    {site.address.postalCode} {site.address.city}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden />
                  <span className="text-ink">
                    Du lundi au vendredi, 9h – 19h
                    <br />
                    <span className="text-ink-soft">
                      (on sait que vous êtes en service le soir)
                    </span>
                  </span>
                </li>
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}
