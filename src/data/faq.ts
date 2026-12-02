/**
 * FAQ générale (accueil + données structurées FAQPage).
 * `keywords` sert au mode démo du chatbot : si le message du visiteur contient
 * l'un de ces mots, la réponse correspondante est renvoyée.
 */
export interface FaqEntry {
  question: string;
  answer: string;
  keywords: string[];
}

export const faq: FaqEntry[] = [
  {
    question: "Combien coûte un site pour mon restaurant ?",
    answer:
      "Un site vitrine démarre à 1 900 €, un site avec réservation autour de 2 500 € et un site avec commande en ligne à partir de 4 500 €. Notre configurateur de devis vous donne une estimation détaillée en 3 minutes.",
    keywords: ["tarif", "prix", "coût", "cout", "combien", "budget", "devis"],
  },
  {
    question: "Combien de temps faut-il pour créer mon site ?",
    answer:
      "Comptez 3 à 4 semaines pour un site vitrine, 5 à 8 semaines pour un site avec commande en ligne et 3 à 5 mois pour un écosystème d'applications. Une option express (+20 %) permet d'accélérer.",
    keywords: ["temps", "délai", "delai", "durée", "duree", "quand", "semaines", "rapide"],
  },
  {
    question: "Travaillez-vous uniquement avec des restaurants ?",
    answer:
      "Oui, à 100 %. Restaurants, pizzerias, brasseries, dark kitchens, traiteurs, food trucks, boulangeries-cafés et groupes multi-établissements : nous connaissons vos contraintes de service, vos marges et vos clients.",
    keywords: ["restaurant", "spécialis", "specialis", "uniquement", "secteur", "qui"],
  },
  {
    question: "Pouvez-vous créer une application de commande et de livraison ?",
    answer:
      "Oui : app client, écran cuisine (KDS), app livreur, back-office et espace gérant, tous connectés en temps réel. L'écosystème est modulaire et peut gérer plusieurs établissements.",
    keywords: ["application", "app", "livraison", "livreur", "kds", "cuisine", "commande"],
  },
  {
    question: "Est-ce que je reste propriétaire de mon site et de mes contenus ?",
    answer:
      "Oui. Le nom de domaine, le site, les applications, les photos et vidéos produites vous appartiennent. Vous n'êtes jamais prisonnier de l'agence.",
    keywords: ["propriétaire", "proprietaire", "appartient", "propriété", "propriete"],
  },
  {
    question: "Y a-t-il un engagement pour la gestion des réseaux sociaux ?",
    answer:
      "Nos abonnements sont sans engagement. Un engagement de 6 ou 12 mois vous fait bénéficier d'une remise (jusqu'à 10 %).",
    keywords: ["engagement", "abonnement", "résili", "resili", "contrat", "mensuel"],
  },
  {
    question: "Vous déplacez-vous pour les tournages ?",
    answer:
      "Oui, nos vidéastes se déplacent dans votre établissement, en dehors des heures de service, partout en France (frais de déplacement selon la distance).",
    keywords: ["tournage", "vidéo", "video", "reel", "tiktok", "déplac", "deplac", "photo"],
  },
];
