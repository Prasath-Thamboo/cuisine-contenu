/**
 * Calcul du devis à partir des choix du configurateur.
 * Fonction pure, sans effet de bord : facile à tester (voir quote-calculator.test.ts).
 * Toute la grille de prix est dans src/data/pricing.ts.
 */
import { pricing } from "@/data/pricing";
import {
  appFeatures,
  appKinds,
  budgets,
  commitments,
  establishmentTypes,
  goals,
  platforms,
  socialPlatforms,
  urgencies,
  websiteKinds,
  websiteModes,
  websiteOptions,
  type DeepPartial,
  type QuoteSelection,
} from "./schemas";

export type QuoteCategory =
  "Site web" | "Applications" | "Réseaux sociaux" | "SEO & performances" | "Remises & majorations";

export type Recurrence = "once" | "monthly";

export interface QuoteLine {
  id: string;
  category: QuoteCategory;
  label: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  recurrence: Recurrence;
  detail?: string;
}

export interface QuoteTotals {
  /** Somme des prestations, avant remises et majorations. */
  subtotal: number;
  /** Somme des remises (négatives) et majorations (positives). */
  adjustments: number;
  total: number;
  min: number;
  max: number;
}

export interface QuoteResult {
  lines: QuoteLine[];
  oneTime: QuoteTotals;
  monthly: QuoteTotals;
  /** Création + 12 mois d'abonnement. */
  firstYear: number;
  delay: { minWeeks: number; maxWeeks: number } | null;
  /** Budget publicitaire mensuel déclaré (payé directement aux plateformes, hors devis). */
  adBudgetMonthly: number;
  isEmpty: boolean;
}

const round = (n: number) => Math.round(n);
const roundTo10 = (n: number) => Math.round(n / 10) * 10;

/**
 * Coefficient cumulé pour n établissements, selon la dégressivité définie dans pricing.rules.multiSiteTiers.
 * Ex. avec la grille par défaut : 1 → 1 ; 3 → 1 + 0,6 + 0,6 = 2,2.
 */
export function multiSiteFactor(count: number): number {
  const n = Math.max(1, Math.floor(count));
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const tier = pricing.rules.multiSiteTiers.find((t) => i <= t.upTo);
    total += tier ? tier.factor : 0;
  }
  return Math.round(total * 100) / 100;
}

/* ───────────── Normalisation des données partielles ───────────── */

const fullDefaults: QuoteSelection = {
  establishment: {
    type: "traditionnel",
    locations: 1,
    covers: 0,
    city: "",
    hasWebsite: false,
    websiteUrl: "",
    hasSocial: false,
    socialUrl: "",
    goals: [],
  },
  website: { mode: "none", kind: "vitrine", pages: 5, options: [], languages: 1 },
  apps: { apps: [], platforms: [], multiRestaurant: false, restaurantCount: 2, features: [] },
  social: {
    accountCreation: [],
    management: false,
    postsPerMonth: 0,
    videosPerMonth: 0,
    storiesPerWeek: 0,
    shootingHalfDays: 0,
    videoEditing: false,
    community: false,
    ads: false,
    adBudget: 0,
  },
  seo: {
    audit: false,
    local: false,
    gbp: false,
    articlesPerMonth: 0,
    reporting: false,
    maintenance: false,
  },
  planning: { launchDate: "", urgency: "standard", budget: "unknown", commitment: "none" },
};

function num(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(n)));
}

function oneOf<T extends string>(value: unknown, allowed: Record<T, string>, fallback: T): T {
  return typeof value === "string" && value in allowed ? (value as T) : fallback;
}

function listOf<T extends string>(value: unknown, allowed: Record<T, string>): T[] {
  if (!Array.isArray(value)) return [];
  const set = new Set(value.filter((v): v is T => typeof v === "string" && v in allowed));
  // Ordre stable : celui de la définition des options
  return (Object.keys(allowed) as T[]).filter((k) => set.has(k));
}

const bool = (v: unknown, fallback: boolean) => (typeof v === "boolean" ? v : fallback);

/**
 * Transforme des données éventuellement incomplètes (formulaire en cours de saisie,
 * brouillon restauré depuis le localStorage…) en sélection complète et sûre.
 */
export function normalizeSelection(input: DeepPartial<QuoteSelection> | undefined): QuoteSelection {
  const d = fullDefaults;
  const e = input?.establishment ?? {};
  const w = input?.website ?? {};
  const a = input?.apps ?? {};
  const s = input?.social ?? {};
  const o = input?.seo ?? {};
  const p = input?.planning ?? {};

  return {
    establishment: {
      type: oneOf(e.type, establishmentTypes, d.establishment.type),
      locations: num(e.locations, 1, 1, 100),
      covers: num(e.covers, 0, 0, 5000),
      city: typeof e.city === "string" ? e.city : "",
      hasWebsite: bool(e.hasWebsite, false),
      websiteUrl: typeof e.websiteUrl === "string" ? e.websiteUrl : "",
      hasSocial: bool(e.hasSocial, false),
      socialUrl: typeof e.socialUrl === "string" ? e.socialUrl : "",
      goals: listOf(e.goals, goals),
    },
    website: {
      mode: oneOf(w.mode, websiteModes, d.website.mode),
      kind: oneOf(w.kind, websiteKinds, d.website.kind),
      pages: num(w.pages, d.website.pages, 1, 50),
      options: listOf(w.options, websiteOptions),
      languages: num(w.languages, 1, 1, 10),
    },
    apps: {
      apps: listOf(a.apps, appKinds),
      platforms: listOf(a.platforms, platforms),
      multiRestaurant: bool(a.multiRestaurant, false),
      restaurantCount: num(a.restaurantCount, 2, 1, 100),
      features: listOf(a.features, appFeatures),
    },
    social: {
      accountCreation: listOf(s.accountCreation, socialPlatforms),
      management: bool(s.management, false),
      postsPerMonth: num(s.postsPerMonth, 0, 0, 60),
      videosPerMonth: num(s.videosPerMonth, 0, 0, 30),
      storiesPerWeek: num(s.storiesPerWeek, 0, 0, 30),
      shootingHalfDays: num(s.shootingHalfDays, 0, 0, 8),
      videoEditing: bool(s.videoEditing, false),
      community: bool(s.community, false),
      ads: bool(s.ads, false),
      adBudget: num(s.adBudget, 0, 0, 100000),
    },
    seo: {
      audit: bool(o.audit, false),
      local: bool(o.local, false),
      gbp: bool(o.gbp, false),
      articlesPerMonth: num(o.articlesPerMonth, 0, 0, 20),
      reporting: bool(o.reporting, false),
      maintenance: bool(o.maintenance, false),
    },
    planning: {
      launchDate: typeof p.launchDate === "string" ? p.launchDate : "",
      urgency: oneOf(p.urgency, urgencies, "standard"),
      budget: oneOf(p.budget, budgets, "unknown"),
      commitment: oneOf(p.commitment, commitments, "none"),
    },
  };
}

/* ───────────── Calcul ───────────── */

export function calculateQuote(input: DeepPartial<QuoteSelection> | QuoteSelection): QuoteResult {
  const sel = normalizeSelection(input);
  const lines: QuoteLine[] = [];
  const add = (line: Omit<QuoteLine, "subtotal"> & { subtotal?: number }) => {
    lines.push({ ...line, subtotal: round(line.subtotal ?? line.quantity * line.unitPrice) });
  };

  /* 1. Site web */
  const { website } = sel;
  const hasWebsite = website.mode !== "none";
  if (hasWebsite) {
    const P = pricing.website;
    const isRedesign = website.mode === "redesign";
    const basePrice = round(P.base[website.kind] * (isRedesign ? P.redesignFactor : 1));
    add({
      id: "web-base",
      category: "Site web",
      label: `${websiteKinds[website.kind]} (${isRedesign ? "refonte" : "création"})`,
      quantity: 1,
      unitPrice: basePrice,
      recurrence: "once",
      detail: `${P.includedPages[website.kind]} pages incluses`,
    });

    const extraPages = Math.max(0, website.pages - P.includedPages[website.kind]);
    if (extraPages > 0) {
      add({
        id: "web-pages",
        category: "Site web",
        label: "Pages supplémentaires",
        quantity: extraPages,
        unitPrice: P.extraPage,
        recurrence: "once",
      });
    }

    const included: readonly string[] = P.includedOptions[website.kind];
    for (const opt of website.options) {
      const label = websiteOptions[opt];
      if (opt === "multilingual") {
        add({
          id: "web-opt-multilingual",
          category: "Site web",
          label: "Multilingue (langues supplémentaires)",
          quantity: website.languages,
          unitPrice: P.perLanguage,
          recurrence: "once",
        });
      } else if (opt === "copywriting") {
        add({
          id: "web-opt-copywriting",
          category: "Site web",
          label: "Rédaction des contenus (par page)",
          quantity: website.pages,
          unitPrice: P.copywritingPerPage,
          recurrence: "once",
        });
      } else if (included.includes(opt)) {
        add({
          id: `web-opt-${opt}`,
          category: "Site web",
          label,
          quantity: 1,
          unitPrice: 0,
          recurrence: "once",
          detail: "Inclus",
        });
      } else {
        add({
          id: `web-opt-${opt}`,
          category: "Site web",
          label,
          quantity: 1,
          unitPrice: P.options[opt],
          recurrence: "once",
        });
      }
    }
  }

  /* 2. Applications */
  const { apps } = sel;
  const hasApps = apps.apps.length > 0;
  const siteCount = apps.multiRestaurant ? apps.restaurantCount : 1;
  if (hasApps) {
    const P = pricing.apps;
    let appsBase = 0;
    for (const app of apps.apps) {
      appsBase += P.base[app];
      add({
        id: `app-${app}`,
        category: "Applications",
        label: appKinds[app],
        quantity: 1,
        unitPrice: P.base[app],
        recurrence: "once",
      });
    }

    const extraPlatforms = Math.max(0, apps.platforms.length - 1);
    if (extraPlatforms > 0) {
      const unit = round(appsBase * P.extraPlatformFactor);
      add({
        id: "app-platforms",
        category: "Applications",
        label: "Plateformes supplémentaires",
        quantity: extraPlatforms,
        unitPrice: unit,
        recurrence: "once",
        detail: `${apps.platforms.map((pf) => platforms[pf]).join(", ")} · 1 plateforme incluse`,
      });
    }

    for (const feat of apps.features) {
      add({
        id: `app-feat-${feat}`,
        category: "Applications",
        label: appFeatures[feat],
        quantity: 1,
        unitPrice: P.features[feat],
        recurrence: "once",
      });
    }

    if (apps.multiRestaurant) {
      add({
        id: "app-multi-setup",
        category: "Applications",
        label: "Option multi-restaurants (mise en place)",
        quantity: 1,
        unitPrice: P.multiRestaurantSetup,
        recurrence: "once",
      });
      const extraSites = siteCount - 1;
      if (extraSites > 0) {
        const subtotal = round(P.multiRestaurantPerSite * (multiSiteFactor(siteCount) - 1));
        add({
          id: "app-multi-sites",
          category: "Applications",
          label: "Établissements supplémentaires (tarif dégressif)",
          quantity: extraSites,
          unitPrice: round(subtotal / extraSites),
          subtotal,
          recurrence: "once",
        });
      }
    }

    add({
      id: "app-hosting",
      category: "Applications",
      label: "Hébergement, maintenance et mises à jour des apps",
      quantity: 1,
      unitPrice: round(P.hostingMonthly * multiSiteFactor(siteCount)),
      recurrence: "monthly",
      detail: siteCount > 1 ? `${siteCount} établissements, tarif dégressif` : undefined,
    });
  }

  /* 3. Réseaux sociaux */
  const { social } = sel;
  const S = pricing.social;
  if (social.accountCreation.length > 0) {
    add({
      id: "social-accounts",
      category: "Réseaux sociaux",
      label: "Création / optimisation des comptes",
      quantity: social.accountCreation.length,
      unitPrice: S.accountCreation,
      recurrence: "once",
      detail: social.accountCreation.map((p) => socialPlatforms[p]).join(", "),
    });
  }
  if (social.management) {
    add({
      id: "social-management",
      category: "Réseaux sociaux",
      label: "Gestion mensuelle (stratégie, planification, reporting)",
      quantity: 1,
      unitPrice: S.managementMonthly,
      recurrence: "monthly",
    });
    if (social.postsPerMonth > 0) {
      add({
        id: "social-posts",
        category: "Réseaux sociaux",
        label: "Posts / carrousels par mois",
        quantity: social.postsPerMonth,
        unitPrice: S.perPost,
        recurrence: "monthly",
      });
    }
    if (social.videosPerMonth > 0) {
      add({
        id: "social-videos",
        category: "Réseaux sociaux",
        label: "Vidéos courtes par mois (Reels, TikTok, Shorts)",
        quantity: social.videosPerMonth,
        unitPrice: S.perVideo,
        recurrence: "monthly",
      });
      if (social.videoEditing) {
        add({
          id: "social-editing",
          category: "Réseaux sociaux",
          label: "Montage vidéo (sous-titres, musique, habillage)",
          quantity: social.videosPerMonth,
          unitPrice: S.perVideoEditing,
          recurrence: "monthly",
        });
      }
    }
    if (social.storiesPerWeek > 0) {
      add({
        id: "social-stories",
        category: "Réseaux sociaux",
        label: "Stories par mois",
        quantity: round(social.storiesPerWeek * S.weeksPerMonth),
        unitPrice: S.perStory,
        recurrence: "monthly",
        detail: `${social.storiesPerWeek} par semaine`,
      });
    }
    if (social.shootingHalfDays > 0) {
      add({
        id: "social-shooting",
        category: "Réseaux sociaux",
        label: "Tournage sur place (demi-journées / mois)",
        quantity: social.shootingHalfDays,
        unitPrice: S.shootingHalfDay,
        recurrence: "monthly",
      });
    }
  }
  if (social.community) {
    add({
      id: "social-community",
      category: "Réseaux sociaux",
      label: "Réponses aux commentaires et messages",
      quantity: 1,
      unitPrice: S.communityMonthly,
      recurrence: "monthly",
    });
  }
  if (social.ads) {
    add({
      id: "social-ads",
      category: "Réseaux sociaux",
      label: "Gestion des campagnes publicitaires",
      quantity: 1,
      unitPrice: S.adsManagementMonthly,
      recurrence: "monthly",
      detail: "Budget publicitaire facturé séparément par les plateformes",
    });
  }

  /* 4. SEO & performances */
  const { seo, establishment } = sel;
  const O = pricing.seo;
  const locations = establishment.locations;
  if (seo.audit) {
    add({
      id: "seo-audit",
      category: "SEO & performances",
      label: "Audit SEO complet",
      quantity: 1,
      unitPrice: O.audit,
      recurrence: "once",
    });
  }
  if (seo.gbp) {
    add({
      id: "seo-gbp",
      category: "SEO & performances",
      label: "Optimisation Google Business Profile",
      quantity: locations,
      unitPrice: O.gbpOptimization,
      subtotal: O.gbpOptimization * multiSiteFactor(locations),
      recurrence: "once",
      detail: locations > 1 ? "Tarif dégressif par établissement" : undefined,
    });
  }
  if (seo.local) {
    add({
      id: "seo-local",
      category: "SEO & performances",
      label: "SEO local (fiches, avis, positions)",
      quantity: locations,
      unitPrice: O.localMonthly,
      subtotal: O.localMonthly * multiSiteFactor(locations),
      recurrence: "monthly",
      detail: locations > 1 ? "Tarif dégressif par établissement" : undefined,
    });
  }
  if (seo.articlesPerMonth > 0) {
    add({
      id: "seo-articles",
      category: "SEO & performances",
      label: "Articles optimisés par mois",
      quantity: seo.articlesPerMonth,
      unitPrice: O.perArticle,
      recurrence: "monthly",
    });
  }
  if (seo.reporting) {
    add({
      id: "seo-reporting",
      category: "SEO & performances",
      label: "Suivi des performances + rapport mensuel",
      quantity: 1,
      unitPrice: O.reportingMonthly,
      recurrence: "monthly",
    });
  }
  if (seo.maintenance && (hasWebsite || establishment.hasWebsite)) {
    const isEcommerce = hasWebsite && website.kind === "ecommerce";
    add({
      id: "seo-maintenance",
      category: "SEO & performances",
      label: "Hébergement et maintenance du site",
      quantity: 1,
      unitPrice: isEcommerce ? O.maintenanceMonthly.ecommerce : O.maintenanceMonthly.standard,
      recurrence: "monthly",
    });
  }

  /* 5. Remises & majorations */
  const R = pricing.rules;
  const sumOf = (filter: (l: QuoteLine) => boolean) =>
    lines.filter(filter).reduce((acc, l) => acc + l.subtotal, 0);

  const websiteOnce = sumOf((l) => l.category === "Site web" && l.recurrence === "once");
  if (hasWebsite && social.management && websiteOnce > 0) {
    add({
      id: "bundle-web-social",
      category: "Remises & majorations",
      label: `Pack site + réseaux sociaux (-${R.bundleWebsiteSocial * 100} % sur le site)`,
      quantity: 1,
      unitPrice: -round(websiteOnce * R.bundleWebsiteSocial),
      recurrence: "once",
    });
  }

  const appsOnce = sumOf((l) => l.category === "Applications" && l.recurrence === "once");
  if (apps.apps.length >= R.bundleAppsThreshold && appsOnce > 0) {
    add({
      id: "bundle-apps",
      category: "Remises & majorations",
      label: `Pack ${R.bundleAppsThreshold} applications ou plus (-${R.bundleThreeApps * 100} % sur les apps)`,
      quantity: 1,
      unitPrice: -round(appsOnce * R.bundleThreeApps),
      recurrence: "once",
    });
  }

  if (sel.planning.urgency === "express") {
    const onceSoFar = sumOf((l) => l.recurrence === "once");
    if (onceSoFar > 0) {
      add({
        id: "express",
        category: "Remises & majorations",
        label: `Option express (+${R.expressSurcharge * 100} % sur la création)`,
        quantity: 1,
        unitPrice: round(onceSoFar * R.expressSurcharge),
        recurrence: "once",
      });
    }
  }

  const commitmentRate = R.commitmentDiscount[sel.planning.commitment];
  const monthlyBeforeCommitment = sumOf((l) => l.recurrence === "monthly");
  if (commitmentRate > 0 && monthlyBeforeCommitment > 0) {
    add({
      id: "commitment",
      category: "Remises & majorations",
      label: `Engagement ${sel.planning.commitment} mois (-${commitmentRate * 100} % sur le mensuel)`,
      quantity: 1,
      unitPrice: -round(monthlyBeforeCommitment * commitmentRate),
      recurrence: "monthly",
    });
  }

  /* 6. Totaux */
  const totals = (recurrence: Recurrence): QuoteTotals => {
    const subtotal = sumOf(
      (l) => l.recurrence === recurrence && l.category !== "Remises & majorations",
    );
    const adjustments = sumOf(
      (l) => l.recurrence === recurrence && l.category === "Remises & majorations",
    );
    const total = subtotal + adjustments;
    return {
      subtotal,
      adjustments,
      total,
      min: roundTo10(total * R.range.min),
      max: roundTo10(total * R.range.max),
    };
  };
  const oneTime = totals("once");
  const monthly = totals("monthly");

  return {
    lines,
    oneTime,
    monthly,
    firstYear: oneTime.total + monthly.total * 12,
    delay: estimateDelay(sel),
    adBudgetMonthly: social.ads ? social.adBudget : 0,
    isEmpty: lines.length === 0,
  };
}

/** Délai estimé de mise en ligne (en semaines). Les chantiers sont menés en parallèle. */
export function estimateDelay(sel: QuoteSelection): { minWeeks: number; maxWeeks: number } | null {
  const D = pricing.delays;
  const parts: Array<[number, number]> = [];

  if (sel.website.mode !== "none") {
    const base = D.website[sel.website.kind] ?? [3, 4];
    const extraPages = Math.max(
      0,
      sel.website.pages - pricing.website.includedPages[sel.website.kind],
    );
    const extra = Math.floor(extraPages / D.extraWeekPerPages);
    parts.push([base[0] + extra, base[1] + extra]);
  }
  if (sel.apps.apps.length > 0) {
    const extra =
      Math.max(0, sel.apps.apps.length - 2) * D.perExtraApp +
      (sel.apps.multiRestaurant ? D.multiRestaurant : 0);
    parts.push([D.appsBase[0] + extra, D.appsBase[1] + extra]);
  }
  if (sel.social.management || sel.social.accountCreation.length > 0)
    parts.push([...D.socialSetup]);
  if (sel.seo.audit || sel.seo.local || sel.seo.gbp || sel.seo.articlesPerMonth > 0)
    parts.push([...D.seoSetup]);

  if (parts.length === 0) return null;

  let minWeeks = Math.max(...parts.map((p) => p[0]));
  // Coordination de plusieurs chantiers : +1 semaine
  let maxWeeks = Math.max(...parts.map((p) => p[1])) + (parts.length > 1 ? 1 : 0);

  if (sel.planning.urgency === "express") {
    minWeeks = Math.max(1, Math.ceil(minWeeks * D.expressFactor));
    maxWeeks = Math.max(minWeeks, Math.ceil(maxWeeks * D.expressFactor));
  }
  return { minWeeks, maxWeeks };
}

export function formatDelay(delay: QuoteResult["delay"]): string {
  if (!delay) return "—";
  if (delay.minWeeks === delay.maxWeeks)
    return `${delay.minWeeks} semaine${delay.minWeeks > 1 ? "s" : ""}`;
  return `${delay.minWeeks} à ${delay.maxWeeks} semaines`;
}

/** Numéro de devis lisible : CC-AAAA-NNNN. */
export function generateQuoteNumber(date = new Date(), random = Math.random): string {
  const n = Math.floor(random() * 9000) + 1000;
  return `CC-${date.getFullYear()}-${n}`;
}
