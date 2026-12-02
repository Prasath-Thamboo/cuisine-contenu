import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/home/CaseStudyCard";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Method } from "@/components/home/Method";
import { QuotePreview } from "@/components/home/QuotePreview";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StatsBand } from "@/components/home/StatsBand";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyRestaurant } from "@/components/home/WhyRestaurant";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredCaseStudies } from "@/data/case-studies";
import { faq } from "@/data/faq";
import { faqJsonLd, JsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />

      <section id="services" className="section">
        <div className="container-page">
          <ServicesGrid />
        </div>
      </section>

      <section className="section bg-sunset-soft">
        <div className="container-page">
          <WhyRestaurant />
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <Method />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Réalisations"
              title="Des résultats qui se mesurent en couverts."
            />
            <ButtonLink href="/realisations" variant="secondary">
              Toutes les réalisations
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCaseStudies.map((study, i) => (
              <Reveal as="li" key={study.slug} delay={i * 0.08}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <QuotePreview />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <Testimonials />
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="faq-title">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-4 text-ink-soft">FAQ</p>
            <h2 id="faq-title" className="font-serif text-4xl font-medium text-ink sm:text-5xl">
              Vos questions, nos réponses.
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              Une autre question ? Notre assistant vous répond en bas à droite, ou{" "}
              <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                écrivez-nous
              </Link>
              .
            </p>
          </div>
          <Accordion items={faq} />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-page">
          <FinalCta />
        </div>
      </section>

      <JsonLd data={faqJsonLd(faq)} />
    </>
  );
}
