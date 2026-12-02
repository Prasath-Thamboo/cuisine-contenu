/** Configuration générale du site — modifiez ici les coordonnées de l'agence. */
export const site = {
  name: "Cuisine&Contenu",
  tagline: "L'agence web 100 % restauration",
  description:
    "Cuisine&Contenu crée des sites, applications, contenus et stratégies réseaux sociaux exclusivement pour les restaurants : plus de clients, plus de commandes, plus de visibilité.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  email: "bonjour@cuisine-et-contenu.fr",
  phone: "+33 1 23 45 67 89",
  phoneHref: "tel:+33123456789",
  address: {
    street: "12 rue des Saveurs",
    postalCode: "69002",
    city: "Lyon",
    country: "FR",
  },
  social: {
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
    linkedin: "https://www.linkedin.com/",
  },
  legal: {
    company: "Cuisine&Contenu SAS",
    siret: "000 000 000 00000",
    director: "[Nom du directeur de la publication]",
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
