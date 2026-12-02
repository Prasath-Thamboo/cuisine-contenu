import { ArrowRight, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHeader } from "@/components/layout/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { getService, services } from "@/data/services";
import { Icon } from "@/lib/icons";
import { breadcrumbJsonLd, faqJsonLd, JsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.titre,
    description: `${service.accroche} ${service.description}`.slice(0, 158),
    path: `/services/${service.slug}`,
    ogTitle: service.titre,
  });
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const crumbs = [
    { name: "Services", path: "/services" },
    { name: service.titreCourt, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <PageHeader
        eyebrow={service.titreCourt}
        title={service.titre}
        description={service.accroche}
        breadcrumb={crumbs}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink href="/devis" size="lg">
            Estimer ce projet <ArrowRight className="h-5 w-5" aria-hidden />
          </ButtonLink>
          <span className="glass rounded-full px-5 py-3 text-sm font-semibold text-ink">
            {service.prixIndicatif}
          </span>
        </div>
      </PageHeader>

      <section className="section pt-12">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">En quelques mots</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{service.description}</p>

            {service.modules ? (
              <>
                <h2 className="mt-14 font-serif text-3xl text-ink sm:text-4xl">
                  Un écosystème d&apos;applications connectées
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.modules.map((m, i) => (
                    <Reveal
                      as="li"
                      key={m.titre}
                      delay={(i % 2) * 0.06}
                      className="glass rounded-3xl p-6"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/60 to-accent/60">
                        <Icon name={m.icone} className="h-5 w-5 text-ink" />
                      </span>
                      <h3 className="mt-4 font-bold text-ink">{m.titre}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {m.description}
                      </p>
                    </Reveal>
                  ))}
                </ul>
              </>
            ) : null}

            <h2 className="mt-14 font-serif text-3xl text-ink sm:text-4xl">Ce que vous y gagnez</h2>
            <ul className="mt-6 space-y-3">
              {service.benefices.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink">
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-ink" aria-hidden />
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <GlassCard className="p-7">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink">
                <Icon name={service.icone} className="h-6 w-6 text-white" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-ink">Livrables inclus</h2>
              <ul className="mt-4 space-y-2.5">
                {service.livrables.map((l) => (
                  <li key={l} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/60">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {l}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-surface p-4">
                <p className="text-xs text-ink-soft">Tarif indicatif</p>
                <p className="text-lg font-bold text-ink">{service.prixIndicatif}</p>
              </div>
              <ButtonLink href="/devis" className="mt-5 w-full">
                Configurer mon devis <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </GlassCard>
          </aside>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="service-faq">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="service-faq" className="font-serif text-3xl text-ink sm:text-4xl">
            Questions fréquentes
          </h2>
          <Accordion items={service.faq} />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <h2 className="font-serif text-3xl text-ink">Souvent associé à</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="glass flex items-center gap-4 rounded-3xl p-5 transition hover:bg-white/90"
                >
                  <Icon name={o.icone} className="h-6 w-6 shrink-0 text-ink" />
                  <span className="font-semibold text-ink">{o.titreCourt}</span>
                  <ArrowRight className="ml-auto h-4 w-4 text-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <FinalCta />
        </div>
      </section>

      <JsonLd data={[serviceJsonLd(service), faqJsonLd(service.faq), breadcrumbJsonLd(crumbs)]} />
    </>
  );
}
