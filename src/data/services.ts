/**
 * Catalogue des services. Chaque entrée génère automatiquement une page /services/[slug].
 * `icone` correspond à une clé de src/lib/icons.tsx.
 */
import type { IconName } from "@/lib/icons";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  titre: string;
  titreCourt: string;
  accroche: string;
  description: string;
  icone: IconName;
  livrables: string[];
  benefices: string[];
  faq: ServiceFaq[];
  prixIndicatif: string;
  /** Sous-blocs optionnels (ex. les différentes apps de l'écosystème mobile). */
  modules?: Array<{ titre: string; description: string; icone: IconName }>;
}

export const services: Service[] = [
  {
    slug: "creation-site-web-restaurant",
    titre: "Création de site web pour restaurants",
    titreCourt: "Site web",
    accroche: "Un site qui donne faim, et qui remplit vos tables.",
    description:
      "Site vitrine ou site avec commande en ligne, pensé d'abord pour le mobile : carte et menu à jour en un clic, réservation de table, click & collect, livraison, galerie photo, avis Google, horaires et plan d'accès. Multilingue en option pour accueillir la clientèle touristique.",
    icone: "globe",
    livrables: [
      "Design sur mesure à l'image de votre établissement",
      "Menu / carte en ligne modifiable par vous-même",
      "Module de réservation de table",
      "Click & collect et livraison (en option)",
      "Galerie photos, horaires, plan d'accès",
      "Intégration des avis Google",
      "Version multilingue (en option)",
      "Formation à la prise en main (1 h)",
    ],
    benefices: [
      "Des réservations directes, sans commission de plateforme",
      "Une carte toujours à jour, sans PDF illisible sur mobile",
      "Un site rapide, bien classé sur Google",
      "Une image de marque cohérente avec votre salle et votre assiette",
    ],
    faq: [
      {
        question: "Pourrai-je modifier ma carte moi-même ?",
        answer:
          "Oui. Vous disposez d'un espace d'administration simple pour modifier plats, prix, allergènes et photos depuis votre téléphone, sans compétence technique.",
      },
      {
        question: "Faut-il payer une commission sur les commandes ?",
        answer:
          "Non. Contrairement aux plateformes de livraison, les commandes passées sur votre site vous appartiennent : seuls les frais de paiement bancaire standard s'appliquent.",
      },
      {
        question: "En combien de temps mon site est-il en ligne ?",
        answer:
          "Comptez 3 à 4 semaines pour un site vitrine et 5 à 8 semaines pour un site avec commande en ligne, selon la rapidité de transmission des contenus.",
      },
    ],
    prixIndicatif: "À partir de 1 900 €",
  },
  {
    slug: "applications-mobiles",
    titre: "Applications mobiles restaurant (écosystème complet)",
    titreCourt: "Applications mobiles",
    accroche: "Vos propres apps, connectées entre elles, de la commande à la livraison.",
    description:
      "Nous concevons un écosystème d'applications qui communiquent en temps réel : l'app client pour commander et payer, l'écran cuisine pour préparer, l'app livreur pour livrer, et un back-office pour tout piloter. Une option multi-restaurants permet de gérer plusieurs établissements ou une franchise depuis un seul système.",
    icone: "smartphone",
    modules: [
      {
        titre: "App client",
        description:
          "Commande, paiement, suivi de commande en direct, programme de fidélité, notifications push.",
        icone: "smartphone",
      },
      {
        titre: "App cuisine (KDS)",
        description:
          "Écran de cuisine : réception des commandes en temps réel, statuts « en préparation » et « prête ».",
        icone: "chefHat",
      },
      {
        titre: "App livreur",
        description: "Missions de livraison, itinéraire optimisé, statuts, preuve de livraison.",
        icone: "bike",
      },
      {
        titre: "Back-office admin",
        description: "Gestion du menu, des prix, des stocks, des promotions et des utilisateurs.",
        icone: "settings",
      },
      {
        titre: "Espace gérant",
        description: "Tableaux de bord, chiffre d'affaires, statistiques par canal et par plat.",
        icone: "chartLine",
      },
      {
        titre: "Option multi-restaurants",
        description:
          "Un seul système pour plusieurs établissements ou une franchise : cartes, stocks et stats par site.",
        icone: "store",
      },
    ],
    livrables: [
      "Applications iOS et Android publiées sur les stores",
      "Version web (PWA) de l'app client",
      "Écran cuisine (KDS) sur tablette",
      "Back-office et espace gérant",
      "Paiement en ligne sécurisé",
      "Notifications push et suivi en temps réel",
      "Documentation et formation des équipes",
    ],
    benefices: [
      "Zéro commission : vos clients commandent chez vous",
      "Moins d'erreurs en cuisine, des temps de préparation maîtrisés",
      "Des données clients qui vous appartiennent, pour fidéliser",
      "Une vision claire de la performance de chaque établissement",
    ],
    faq: [
      {
        question: "Dois-je prendre toutes les applications ?",
        answer:
          "Non. L'écosystème est modulaire : vous pouvez commencer par l'app client et l'écran cuisine, puis ajouter l'app livreur ou l'option multi-restaurants plus tard.",
      },
      {
        question: "Les apps fonctionnent-elles avec ma caisse ?",
        answer:
          "Nous étudions l'intégration avec votre logiciel de caisse lors de l'audit. Les principales solutions du marché disposent d'API que nous savons connecter.",
      },
      {
        question: "Qui publie les apps sur l'App Store et Google Play ?",
        answer:
          "Nous nous en chargeons, sur vos comptes développeur, pour que les applications restent votre propriété.",
      },
    ],
    prixIndicatif: "À partir de 7 500 €",
  },
  {
    slug: "creation-contenu-reseaux-sociaux",
    titre: "Création de contenu pour les réseaux sociaux",
    titreCourt: "Création de contenu",
    accroche: "Des Reels qui font saliver et des posts qui font réserver.",
    description:
      "Nous préparons et créons vos contenus : visuels, carrousels, textes, et surtout vidéos courtes (Reels, TikTok, Shorts). Tournage sur place dans votre établissement, montage dynamique, calendrier éditorial et publication régulière.",
    icone: "clapperboard",
    livrables: [
      "Calendrier éditorial mensuel",
      "Posts et carrousels (visuels + textes)",
      "Tournage sur place (demi-journées)",
      "Montage de Reels, TikTok et Shorts",
      "Sous-titres, musique tendance, habillage à vos couleurs",
      "Banque de photos réutilisables",
    ],
    benefices: [
      "Une présence régulière sans y passer vos soirées",
      "Des vidéos qui montrent l'envers du décor et créent l'envie",
      "Un style reconnaissable qui fidélise votre communauté",
    ],
    faq: [
      {
        question: "Combien de temps dure un tournage ?",
        answer:
          "Une demi-journée (environ 4 h) permet de produire la matière de 4 à 8 vidéos courtes. Nous l'organisons en dehors du coup de feu.",
      },
      {
        question: "Dois-je apparaître à l'écran ?",
        answer:
          "Seulement si vous le souhaitez ! Les mains du chef, les plats et l'ambiance de la salle suffisent souvent à créer des vidéos très performantes.",
      },
    ],
    prixIndicatif: "À partir de 490 € / mois",
  },
  {
    slug: "gestion-reseaux-sociaux",
    titre: "Création et gestion des réseaux sociaux",
    titreCourt: "Gestion des réseaux",
    accroche: "Une communauté animée, des messages qui ne restent jamais sans réponse.",
    description:
      "Création et optimisation de vos comptes (Instagram, TikTok, Facebook, Google Business Profile), gestion quotidienne, publications planifiées, réponses aux commentaires et messages, animation de la communauté et campagnes publicitaires ciblées autour de votre établissement.",
    icone: "messages",
    livrables: [
      "Création ou optimisation des comptes",
      "Publication planifiée aux meilleurs horaires",
      "Réponses aux commentaires et messages privés",
      "Jeux-concours et animation de la communauté",
      "Gestion des campagnes publicitaires locales (option)",
      "Rapport mensuel d'activité",
    ],
    benefices: [
      "Chaque question de client obtient une réponse rapide",
      "Des comptes qui inspirent confiance et donnent envie de venir",
      "Une publicité ciblée sur votre zone de chalandise",
    ],
    faq: [
      {
        question: "Le budget publicitaire est-il inclus ?",
        answer:
          "Non : le budget versé à Meta ou TikTok est séparé et vous est facturé directement par la plateforme. Nous facturons uniquement la gestion des campagnes.",
      },
      {
        question: "Gardez-vous le ton de mon restaurant ?",
        answer:
          "Oui. Nous définissons ensemble une charte éditoriale (ton, emojis, sujets à éviter) avant toute prise de parole.",
      },
    ],
    prixIndicatif: "À partir de 390 € / mois",
  },
  {
    slug: "referencement-seo",
    titre: "Référencement naturel (SEO)",
    titreCourt: "SEO local",
    accroche: "Apparaissez en premier quand on cherche « restaurant + votre ville ».",
    description:
      "SEO local (Google Business Profile, fiches, avis), SEO technique, contenus optimisés et ciblage des mots-clés « restaurant + ville ». Nous suivons vos positions chaque mois et ajustons la stratégie.",
    icone: "search",
    livrables: [
      "Audit SEO complet",
      "Optimisation de la fiche Google Business Profile",
      "Stratégie de collecte et de réponse aux avis",
      "Optimisation technique (vitesse, balisage, données structurées)",
      "Rédaction d'articles et de pages locales",
      "Suivi mensuel des positions",
    ],
    benefices: [
      "Plus de visibilité dans Google Maps et le « pack local »",
      "Des clients qui vous trouvent au moment où ils ont faim",
      "Un trafic gratuit et durable",
    ],
    faq: [
      {
        question: "Combien de temps avant de voir des résultats ?",
        answer:
          "Les premiers effets du SEO local se voient souvent en 4 à 8 semaines (fiche Google, avis). Le SEO de fond produit ses pleins effets entre 3 et 6 mois.",
      },
    ],
    prixIndicatif: "À partir de 290 € / mois",
  },
  {
    slug: "refonte-site",
    titre: "Refonte de site existant",
    titreCourt: "Refonte",
    accroche: "Votre site a vieilli ? On le remet au goût du jour, sans perdre Google.",
    description:
      "Modernisation du design, amélioration de la vitesse et de l'expérience mobile, ajout de fonctionnalités (réservation, commande, fidélité…) et migration soignée sans perte de référencement grâce à un plan de redirections.",
    icone: "refresh",
    livrables: [
      "Audit de l'existant (design, vitesse, SEO)",
      "Nouveau design mobile-first",
      "Reprise et amélioration des contenus",
      "Plan de redirections 301",
      "Ajout de fonctionnalités (réservation, commande, fidélité)",
      "Suivi post-migration (30 jours)",
    ],
    benefices: [
      "Un site moderne qui reflète la qualité de votre cuisine",
      "Des temps de chargement divisés, un meilleur taux de réservation",
      "Aucune perte de positions Google",
    ],
    faq: [
      {
        question: "Mon site actuel reste-t-il en ligne pendant la refonte ?",
        answer:
          "Oui. Nous travaillons sur une version de préproduction et basculons en une fois, à une heure creuse.",
      },
    ],
    prixIndicatif: "À partir de 1 500 €",
  },
  {
    slug: "suivi-performances",
    titre: "Suivi et optimisation des performances (site + réseaux)",
    titreCourt: "Suivi des performances",
    accroche: "Des chiffres clairs, des actions concrètes, chaque mois.",
    description:
      "Tableau de bord mensuel, analyse du trafic, des taux de conversion (réservations, commandes) et des statistiques des réseaux sociaux. Nous vous livrons des recommandations concrètes et mettons en place les actions correctives.",
    icone: "chartLine",
    livrables: [
      "Tableau de bord mensuel en ligne",
      "Analyse trafic, conversions et réseaux",
      "Recommandations priorisées",
      "Mise en place des actions correctives",
      "Point mensuel de 30 minutes",
    ],
    benefices: [
      "Savoir précisément ce qui rapporte des clients",
      "Investir là où le retour est le meilleur",
      "Progresser mois après mois",
    ],
    faq: [
      {
        question: "Ce suivi est-il possible si mon site n'a pas été créé par vous ?",
        answer:
          "Oui, à condition d'avoir accès aux outils (Google Analytics, Search Console, comptes réseaux). Nous les installons si besoin.",
      },
    ],
    prixIndicatif: "À partir de 190 € / mois",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
