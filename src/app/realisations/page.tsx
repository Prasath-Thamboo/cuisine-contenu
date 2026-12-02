import Image from "next/image";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHeader } from "@/components/layout/PageHeader";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/data/case-studies";
import { Icon } from "@/lib/icons";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Réalisations : études de cas restaurants",
  description:
    "Pizzerias, brasseries, restaurants gastronomiques, dark kitchens : découvrez les résultats obtenus pour nos clients restaurateurs.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Réalisations"
        title="Des résultats qui se mesurent en couverts."
        description="Chaque projet part d'un problème concret de restaurateur. Voici comment nous l'avons résolu, chiffres à l'appui."
        breadcrumb={[{ name: "Réalisations", path: "/realisations" }]}
      />
      <section className="section pt-12">
        <div className="container-page flex flex-col gap-10">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug}>
              <article
                id={c.slug}
                className="glass grid scroll-mt-28 overflow-hidden rounded-5xl lg:grid-cols-2"
              >
                <div className={`relative min-h-72 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-primary/20"
                  />
                  <p className="absolute bottom-6 left-6 right-6 text-3xl font-extrabold text-white sm:text-4xl">
                    {c.resultatPhare}
                  </p>
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <div className="flex flex-wrap gap-2">
                    <Pill tone="primary">{c.type}</Pill>
                    <Pill tone="accent">{c.ville}</Pill>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">{c.client}</h2>
                  <p className="mt-3 leading-relaxed text-ink-soft">{c.resume}</p>
                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-surface/70 p-5">
                      <dt className="eyebrow text-[10px] text-ink-soft">Le défi</dt>
                      <dd className="mt-2 text-sm text-ink">{c.defi}</dd>
                    </div>
                    <div className="rounded-3xl bg-surface/70 p-5">
                      <dt className="eyebrow text-[10px] text-ink-soft">Notre solution</dt>
                      <dd className="mt-2 text-sm text-ink">{c.solution}</dd>
                    </div>
                  </dl>
                  <ul className="mt-6 grid grid-cols-3 gap-2">
                    {c.indicateurs.map((ind) => (
                      <li key={ind.label} className="rounded-2xl bg-white/80 p-3 text-center">
                        <Icon name={ind.icone} className="mx-auto h-5 w-5 text-ink" />
                        <p className="mt-1 text-lg font-bold text-ink">{ind.valeur}</p>
                        <p className="text-[11px] leading-tight text-ink-soft">{ind.label}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-ink-soft">
                    <span className="font-semibold text-ink">Services : </span>
                    {c.services.join(" · ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
          <p className="text-center text-xs text-ink-soft">
            Les études de cas présentées sont des exemples illustratifs.
          </p>
        </div>
      </section>
      <section className="section pt-0">
        <div className="container-page">
          <FinalCta title="Votre restaurant, notre prochaine étude de cas ?" />
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd([{ name: "Réalisations", path: "/realisations" }])} />
    </>
  );
}
