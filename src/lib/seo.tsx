import type { Metadata } from "next";
import type { FaqEntry } from "@/data/faq";
import type { Service } from "@/data/services";
import { absoluteUrl, site } from "./site";

/** URL de l'image Open Graph générée dynamiquement par src/app/og/route.tsx. */
export function ogImageUrl(title: string, subtitle?: string): string {
  const params = new URLSearchParams({ title });
  if (subtitle) params.set("subtitle", subtitle);
  return `/og?${params.toString()}`;
}

/** Metadata complète d'une page : title, description, canonical, Open Graph, Twitter Card. */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  noIndex?: boolean;
}): Metadata {
  const image = {
    url: ogImageUrl(ogTitle ?? title, description.slice(0, 110)),
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      url: path,
      title: `${title} · ${site.name}`,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [image.url],
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

/* ───────────── Données structurées schema.org ───────────── */

type JsonLdObject = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      // Contenu généré côté serveur à partir de nos propres données : pas d'entrée utilisateur.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd(): JsonLdObject[] {
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postalCode,
    addressLocality: site.address.city,
    addressCountry: site.address.country,
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: site.name,
      url: site.url,
      logo: absoluteUrl("/logo.svg"),
      email: site.email,
      telephone: site.phone,
      address,
      sameAs: Object.values(site.social),
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": absoluteUrl("/#agency"),
      name: site.name,
      description: site.description,
      url: site.url,
      image: absoluteUrl(ogImageUrl(site.name)),
      telephone: site.phone,
      email: site.email,
      address,
      areaServed: { "@type": "Country", name: "France" },
      priceRange: "€€",
      parentOrganization: { "@id": absoluteUrl("/#organization") },
    },
  ];
}

export function serviceJsonLd(service: Service): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.titre,
    description: service.description,
    serviceType: service.titreCourt,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: "France" },
    audience: { "@type": "BusinessAudience", audienceType: "Restaurants et métiers de bouche" },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      description: service.prixIndicatif,
    },
  };
}

export function faqJsonLd(
  items: ReadonlyArray<Pick<FaqEntry, "question" | "answer">>,
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
