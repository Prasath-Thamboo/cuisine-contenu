/**
 * ════════════════════════════════════════════════════════════════════
 *  GRILLE TARIFAIRE DU CONFIGURATEUR DE DEVIS
 * ════════════════════════════════════════════════════════════════════
 *  Tous les montants sont en euros HT.
 *  - "once"    = paiement unique (création)
 *  - "monthly" = abonnement mensuel
 *  Modifiez librement les valeurs : le calcul (src/lib/quote-calculator.ts)
 *  et l'affichage se mettent à jour automatiquement.
 *  Après modification, lancez `npm test` : certains tests vérifient des
 *  totaux précis et devront être ajustés si vous changez la grille.
 * ════════════════════════════════════════════════════════════════════
 */

export const pricing = {
  /* ───────────── 1. SITE WEB ───────────── */
  website: {
    /** Prix de base d'une création selon le type de site. */
    base: {
      vitrine: 1900, // site vitrine 5 pages, design sur mesure, responsive
      reservation: 2500, // vitrine + module de réservation intégré
      ecommerce: 4500, // commande en ligne, panier, paiement
    },
    /** Une refonte coûte un pourcentage de la création (reprise de l'existant). */
    redesignFactor: 0.8,
    /** Pages incluses dans le prix de base. */
    includedPages: { vitrine: 5, reservation: 5, ecommerce: 6 },
    /** Prix par page supplémentaire. */
    extraPage: 150,
    /** Options (paiement unique). `null` = incluse dans certains types (voir includedOptions). */
    options: {
      menu: 300, // carte en ligne administrable
      reservation: 400, // module de réservation (inclus dans « reservation » et « ecommerce »)
      clickCollect: 900,
      delivery: 1200, // zones, frais, créneaux de livraison
      onlinePayment: 600, // inclus dans « ecommerce »
      loyalty: 1500,
      giftCards: 800,
      blog: 500,
      googleReviews: 200,
      photoShoot: 450, // ½ journée de shooting + retouches
    },
    /** Options déjà comprises dans le prix de base selon le type de site. */
    includedOptions: {
      vitrine: [] as string[],
      reservation: ["reservation"],
      ecommerce: ["reservation", "onlinePayment"],
    },
    /** Multilingue : prix par langue supplémentaire. */
    perLanguage: 450,
    /** Rédaction des contenus : prix par page. */
    copywritingPerPage: 80,
  },

  /* ───────────── 2. APPLICATIONS MOBILES ───────────── */
  apps: {
    /** Prix de chaque application pour UNE plateforme. */
    base: {
      client: 6500,
      kitchen: 3500,
      driver: 4500,
      admin: 3000,
      manager: 2500,
    },
    /** Chaque plateforme supplémentaire ajoute ce pourcentage du sous-total des apps. */
    extraPlatformFactor: 0.3,
    /** Fonctionnalités transverses (paiement unique). */
    features: {
      payment: 1200,
      push: 600,
      tracking: 1800,
      loyalty: 1500,
      stats: 1000,
      stock: 2000,
    },
    /** Option multi-restaurants : mise en place + coût par établissement additionnel (dégressif). */
    multiRestaurantSetup: 2500,
    multiRestaurantPerSite: 400,
    /** Hébergement, maintenance et mises à jour des apps (mensuel), par établissement (dégressif). */
    hostingMonthly: 149,
  },

  /* ───────────── 3. RÉSEAUX SOCIAUX ───────────── */
  social: {
    /** Création / optimisation d'un compte (paiement unique, par plateforme). */
    accountCreation: 150,
    /** Forfait de gestion mensuelle (planification, stratégie, reporting). */
    managementMonthly: 190,
    /** Prix unitaires mensuels. */
    perPost: 35, // visuel + texte
    perVideo: 60, // captation sur rushes + publication
    perVideoEditing: 50, // montage dynamique, sous-titres, musique (par vidéo)
    perStory: 8, // prix par story ; nombre/semaine × 4,33 semaines
    weeksPerMonth: 4.33,
    shootingHalfDay: 350, // tournage sur place, par demi-journée / mois
    communityMonthly: 150, // réponses aux commentaires et messages
    adsManagementMonthly: 250, // gestion des campagnes (hors budget pub)
  },

  /* ───────────── 4. SEO & PERFORMANCES ───────────── */
  seo: {
    audit: 590, // audit SEO complet (paiement unique)
    gbpOptimization: 290, // optimisation fiche Google Business Profile, par établissement (dégressif)
    localMonthly: 190, // SEO local, par établissement (dégressif)
    perArticle: 120, // article optimisé, par mois
    reportingMonthly: 190, // suivi des performances + rapport mensuel
    maintenanceMonthly: { standard: 49, ecommerce: 89 }, // hébergement + maintenance du site
  },

  /* ───────────── 5. RÈGLES GLOBALES ───────────── */
  rules: {
    /** Majoration « express » appliquée sur le total création. */
    expressSurcharge: 0.2,
    /** Remise si site web + gestion des réseaux sociaux. Appliquée au sous-total site web. */
    bundleWebsiteSocial: 0.1,
    /** Remise si 3 applications ou plus. Appliquée au sous-total applications. */
    bundleThreeApps: 0.1,
    bundleAppsThreshold: 3,
    /** Remise selon l'engagement, appliquée au total mensuel. */
    commitmentDiscount: { none: 0, "6": 0.05, "12": 0.1 },
    /**
     * Dégressivité multi-établissements : coefficient appliqué au prix unitaire
     * pour le n-ième établissement. Ex. 4 établissements = 1 + 0,6 + 0,6 + 0,6.
     */
    multiSiteTiers: [
      { upTo: 1, factor: 1 },
      { upTo: 5, factor: 0.6 },
      { upTo: 10, factor: 0.4 },
      { upTo: Infinity, factor: 0.25 },
    ],
    /** Fourchette affichée autour de l'estimation. */
    range: { min: 0.9, max: 1.15 },
  },

  /* ───────────── 6. DÉLAIS (en semaines) ───────────── */
  delays: {
    website: { vitrine: [3, 4], reservation: [4, 5], ecommerce: [6, 8] } as Record<
      string,
      [number, number]
    >,
    extraWeekPerPages: 10, // +1 semaine par tranche de 10 pages supplémentaires
    appsBase: [10, 14] as [number, number], // pour 1 à 2 apps
    perExtraApp: 2, // semaines par app au-delà de 2
    multiRestaurant: 2,
    socialSetup: [1, 2] as [number, number],
    seoSetup: [2, 3] as [number, number],
    expressFactor: 0.7, // l'express réduit les délais de 30 %
  },
} as const;

export type Pricing = typeof pricing;
