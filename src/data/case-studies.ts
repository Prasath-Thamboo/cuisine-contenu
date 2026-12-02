/** Études de cas (portfolio). Les chiffres sont des exemples : remplacez-les par vos vrais résultats. */
import type { IconName } from "@/lib/icons";
import { images, type SiteImage } from "./images";

export interface CaseStudy {
  slug: string;
  client: string;
  type: string;
  ville: string;
  resultatPhare: string;
  resume: string;
  image: SiteImage;
  services: string[];
  indicateurs: Array<{ icone: IconName; valeur: string; label: string }>;
  defi: string;
  solution: string;
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "pizzeria-fratelli",
    client: "Pizzeria Fratelli",
    type: "Pizzeria",
    ville: "Lyon",
    resultatPhare: "+68 % de commandes en ligne",
    resume:
      "Site avec click & collect, app client avec fidélité et écran cuisine pour une pizzeria de quartier qui dépendait à 80 % des plateformes de livraison.",
    image: images.pizza,
    services: ["Site web", "Applications mobiles", "Création de contenu"],
    indicateurs: [
      { icone: "rocket", valeur: "+68 %", label: "commandes en ligne" },
      { icone: "target", valeur: "-35 %", label: "commissions" },
      { icone: "heart", valeur: "2 400", label: "membres fidélité" },
    ],
    defi: "Des marges grignotées par les commissions des plateformes et aucune donnée sur les clients.",
    solution:
      "Un site rapide avec click & collect, une app client avec carte de fidélité et un écran cuisine connecté qui centralise toutes les commandes.",
    featured: true,
  },
  {
    slug: "brasserie-le-comptoir",
    client: "Brasserie Le Comptoir",
    type: "Brasserie",
    ville: "Bordeaux",
    resultatPhare: "+42 % de réservations",
    resume:
      "Refonte complète du site, réservation en ligne et SEO local pour une brasserie historique invisible sur Google Maps.",
    image: images.interiorBistro,
    services: ["Refonte", "SEO local", "Suivi des performances"],
    indicateurs: [
      { icone: "calendar", valeur: "+42 %", label: "réservations" },
      { icone: "search", valeur: "Top 3", label: "« brasserie Bordeaux »" },
      { icone: "sparkles", valeur: "4,8★", label: "note Google" },
    ],
    defi: "Un site de 2014, illisible sur mobile, et une fiche Google incomplète.",
    solution:
      "Nouveau site mobile-first avec réservation intégrée, optimisation de la fiche Google Business Profile et stratégie d'avis clients.",
    featured: true,
  },
  {
    slug: "maison-sakura",
    client: "Maison Sakura",
    type: "Restaurant gastronomique",
    ville: "Paris",
    resultatPhare: "1,2 M de vues en 3 mois",
    resume:
      "Tournages mensuels, Reels et gestion Instagram/TikTok pour un restaurant japonais gastronomique qui voulait toucher une clientèle plus jeune.",
    image: images.fineDining,
    services: ["Création de contenu", "Gestion des réseaux"],
    indicateurs: [
      { icone: "clapperboard", valeur: "1,2 M", label: "vues cumulées" },
      { icone: "messages", valeur: "+9 400", label: "abonnés" },
      { icone: "calendar", valeur: "Complet", label: "6 semaines à l'avance" },
    ],
    defi: "Une cuisine d'exception mais une présence en ligne quasi inexistante.",
    solution:
      "Deux demi-journées de tournage par mois, 12 Reels mensuels et une animation quotidienne de la communauté.",
    featured: true,
  },
  {
    slug: "smash-district",
    client: "Smash District",
    type: "Dark kitchen · 4 sites",
    ville: "Lille",
    resultatPhare: "4 cuisines, 1 seul back-office",
    resume:
      "Écosystème complet multi-restaurants : app client, KDS, app livreur et espace gérant consolidé pour un réseau de dark kitchens.",
    image: images.burger,
    services: ["Applications mobiles", "Suivi des performances"],
    indicateurs: [
      { icone: "store", valeur: "4", label: "établissements" },
      { icone: "bike", valeur: "-22 %", label: "temps de livraison" },
      { icone: "chartLine", valeur: "+31 %", label: "chiffre d'affaires" },
    ],
    defi: "Quatre cuisines gérées avec quatre outils différents et des erreurs de commande en série.",
    solution:
      "Un système unique : chaque commande est routée vers la bonne cuisine, suivie jusqu'au client, et remontée dans un tableau de bord commun.",
    featured: false,
  },
];

export const featuredCaseStudies = caseStudies.filter((c) => c.featured);
