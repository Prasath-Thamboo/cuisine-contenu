import { describe, expect, it } from "vitest";
import {
  calculateQuote,
  estimateDelay,
  formatDelay,
  generateQuoteNumber,
  multiSiteFactor,
  normalizeSelection,
} from "./quote-calculator";
import type { DeepPartial, QuoteSelection } from "./schemas";

/** Sélection vide (aucune prestation) à compléter dans chaque test. */
const none: DeepPartial<QuoteSelection> = {
  website: { mode: "none" },
  apps: { apps: [] },
  social: { management: false },
  seo: {},
  planning: { urgency: "standard", commitment: "none" },
};

const sel = (overrides: DeepPartial<QuoteSelection>): DeepPartial<QuoteSelection> => ({
  ...none,
  ...overrides,
});

const line = (q: ReturnType<typeof calculateQuote>, id: string) => q.lines.find((l) => l.id === id);

describe("multiSiteFactor", () => {
  it("applique la dégressivité par établissement", () => {
    expect(multiSiteFactor(1)).toBe(1);
    expect(multiSiteFactor(2)).toBe(1.6);
    expect(multiSiteFactor(5)).toBe(3.4);
    expect(multiSiteFactor(6)).toBe(3.8);
    expect(multiSiteFactor(11)).toBe(5.65);
  });

  it("borne les valeurs invalides à 1 établissement", () => {
    expect(multiSiteFactor(0)).toBe(1);
    expect(multiSiteFactor(-3)).toBe(1);
  });
});

describe("calculateQuote — sélection vide", () => {
  it("renvoie un devis vide à 0 €", () => {
    const q = calculateQuote(none);
    expect(q.isEmpty).toBe(true);
    expect(q.oneTime.total).toBe(0);
    expect(q.monthly.total).toBe(0);
    expect(q.firstYear).toBe(0);
    expect(q.delay).toBeNull();
  });
});

describe("calculateQuote — site web", () => {
  it("site vitrine simple", () => {
    const q = calculateQuote(
      sel({ website: { mode: "creation", kind: "vitrine", pages: 5, options: [] } }),
    );
    expect(q.oneTime.total).toBe(1900);
    expect(q.monthly.total).toBe(0);
    expect(q.delay).toEqual({ minWeeks: 3, maxWeeks: 4 });
  });

  it("pages supplémentaires, options, option incluse, multilingue et rédaction", () => {
    const q = calculateQuote(
      sel({
        website: {
          mode: "creation",
          kind: "reservation",
          pages: 8,
          options: ["copywriting", "menu", "reservation", "multilingual"],
          languages: 2,
        },
      }),
    );
    expect(line(q, "web-base")?.subtotal).toBe(2500);
    expect(line(q, "web-pages")).toMatchObject({ quantity: 3, unitPrice: 150, subtotal: 450 });
    expect(line(q, "web-opt-reservation")).toMatchObject({ subtotal: 0, detail: "Inclus" });
    expect(line(q, "web-opt-menu")?.subtotal).toBe(300);
    expect(line(q, "web-opt-multilingual")).toMatchObject({ quantity: 2, subtotal: 900 });
    expect(line(q, "web-opt-copywriting")).toMatchObject({ quantity: 8, subtotal: 640 });
    expect(q.oneTime.total).toBe(4790);
  });

  it("les options suivent un ordre stable, quel que soit l'ordre de sélection", () => {
    const q = calculateQuote(
      sel({ website: { mode: "creation", kind: "vitrine", pages: 5, options: ["blog", "menu"] } }),
    );
    expect(q.lines.map((l) => l.id)).toEqual(["web-base", "web-opt-menu", "web-opt-blog"]);
  });

  it("une refonte coûte 80 % d'une création", () => {
    const q = calculateQuote(
      sel({ website: { mode: "redesign", kind: "ecommerce", pages: 6, options: [] } }),
    );
    expect(q.oneTime.total).toBe(3600);
  });

  it("le paiement en ligne est inclus dans un site e-commerce", () => {
    const q = calculateQuote(
      sel({
        website: { mode: "creation", kind: "ecommerce", pages: 6, options: ["onlinePayment"] },
      }),
    );
    expect(line(q, "web-opt-onlinePayment")?.subtotal).toBe(0);
    expect(q.oneTime.total).toBe(4500);
  });
});

describe("calculateQuote — applications", () => {
  it("3 apps, 2 plateformes, 1 fonctionnalité, remise pack 3 apps", () => {
    const q = calculateQuote(
      sel({
        apps: {
          apps: ["client", "kitchen", "driver"],
          platforms: ["ios", "android"],
          features: ["payment"],
          multiRestaurant: false,
        },
      }),
    );
    expect(line(q, "app-platforms")).toMatchObject({
      quantity: 1,
      unitPrice: 4350,
      subtotal: 4350,
    });
    expect(q.oneTime.subtotal).toBe(20050);
    expect(line(q, "bundle-apps")?.subtotal).toBe(-2005);
    expect(q.oneTime.total).toBe(18045);
    expect(q.monthly.total).toBe(149);
  });

  it("pas de remise pack en dessous de 3 apps", () => {
    const q = calculateQuote(sel({ apps: { apps: ["client", "kitchen"], platforms: ["ios"] } }));
    expect(line(q, "bundle-apps")).toBeUndefined();
    expect(q.oneTime.total).toBe(10000);
  });

  it("option multi-restaurants dégressive (3 établissements)", () => {
    const q = calculateQuote(
      sel({
        apps: { apps: ["client"], platforms: ["web"], multiRestaurant: true, restaurantCount: 3 },
      }),
    );
    expect(line(q, "app-multi-setup")?.subtotal).toBe(2500);
    expect(line(q, "app-multi-sites")).toMatchObject({ quantity: 2, subtotal: 480 });
    expect(line(q, "app-hosting")?.subtotal).toBe(328);
    expect(q.oneTime.total).toBe(6500 + 2500 + 480);
  });
});

describe("calculateQuote — réseaux sociaux", () => {
  it("gestion mensuelle complète", () => {
    const q = calculateQuote(
      sel({
        social: {
          accountCreation: ["instagram", "tiktok"],
          management: true,
          postsPerMonth: 8,
          videosPerMonth: 4,
          videoEditing: true,
          storiesPerWeek: 3,
          shootingHalfDays: 1,
          community: true,
        },
      }),
    );
    expect(line(q, "social-accounts")?.subtotal).toBe(300);
    expect(line(q, "social-stories")).toMatchObject({ quantity: 13, subtotal: 104 });
    // 190 + 8×35 + 4×60 + 4×50 + 104 + 350 + 150
    expect(q.monthly.total).toBe(190 + 280 + 240 + 200 + 104 + 350 + 150);
    expect(q.oneTime.total).toBe(300);
  });

  it("les quantités de contenu sont ignorées sans gestion mensuelle", () => {
    const q = calculateQuote(
      sel({ social: { management: false, postsPerMonth: 20, videosPerMonth: 5 } }),
    );
    expect(q.isEmpty).toBe(true);
  });

  it("le budget publicitaire est indiqué mais pas facturé", () => {
    const q = calculateQuote(sel({ social: { ads: true, adBudget: 500 } }));
    expect(q.monthly.total).toBe(250);
    expect(q.adBudgetMonthly).toBe(500);
  });
});

describe("calculateQuote — SEO", () => {
  it("SEO local et fiche Google dégressifs selon le nombre d'établissements", () => {
    const q = calculateQuote(
      sel({ establishment: { locations: 3 }, seo: { local: true, gbp: true, audit: true } }),
    );
    expect(line(q, "seo-local")?.subtotal).toBe(418);
    expect(line(q, "seo-gbp")?.subtotal).toBe(638);
    expect(q.oneTime.total).toBe(590 + 638);
  });

  it("la maintenance n'est facturée que s'il y a un site", () => {
    const sansSite = calculateQuote(sel({ seo: { maintenance: true } }));
    expect(sansSite.isEmpty).toBe(true);

    const ecommerce = calculateQuote(
      sel({
        website: { mode: "creation", kind: "ecommerce", pages: 6 },
        seo: { maintenance: true },
      }),
    );
    expect(line(ecommerce, "seo-maintenance")?.subtotal).toBe(89);

    const existant = calculateQuote(
      sel({ establishment: { hasWebsite: true }, seo: { maintenance: true } }),
    );
    expect(line(existant, "seo-maintenance")?.subtotal).toBe(49);
  });
});

describe("calculateQuote — remises et majorations", () => {
  it("pack site + réseaux : -10 % sur le site", () => {
    const q = calculateQuote(
      sel({
        website: { mode: "creation", kind: "vitrine", pages: 5 },
        social: { management: true, postsPerMonth: 8 },
      }),
    );
    expect(line(q, "bundle-web-social")?.subtotal).toBe(-190);
    expect(q.oneTime.total).toBe(1710);
    expect(q.monthly.total).toBe(470);
  });

  it("express : +20 % sur la création et délais réduits", () => {
    const q = calculateQuote(
      sel({
        website: { mode: "creation", kind: "vitrine", pages: 5 },
        planning: { urgency: "express" },
      }),
    );
    expect(line(q, "express")?.subtotal).toBe(380);
    expect(q.oneTime.total).toBe(2280);
    expect(q.delay).toEqual({ minWeeks: 3, maxWeeks: 3 });
  });

  it("express appliqué après les remises de pack", () => {
    const q = calculateQuote(
      sel({
        website: { mode: "creation", kind: "vitrine", pages: 5 },
        social: { management: true },
        planning: { urgency: "express" },
      }),
    );
    // (1900 - 190) × 20 % = 342
    expect(line(q, "express")?.subtotal).toBe(342);
    expect(q.oneTime.total).toBe(2052);
  });

  it("engagement 12 mois : -10 % sur le mensuel", () => {
    const q = calculateQuote(
      sel({ social: { management: true, postsPerMonth: 10 }, planning: { commitment: "12" } }),
    );
    expect(q.monthly.subtotal).toBe(540);
    expect(line(q, "commitment")?.subtotal).toBe(-54);
    expect(q.monthly.total).toBe(486);
    expect(q.firstYear).toBe(486 * 12);
  });

  it("engagement 6 mois : -5 % sur le mensuel", () => {
    const q = calculateQuote(sel({ social: { management: true }, planning: { commitment: "6" } }));
    expect(q.monthly.total).toBe(190 - 10);
  });
});

describe("calculateQuote — totaux et fourchette", () => {
  it("calcule la fourchette min–max arrondie à la dizaine", () => {
    const q = calculateQuote(sel({ website: { mode: "creation", kind: "vitrine", pages: 5 } }));
    expect(q.oneTime.min).toBe(1710);
    expect(q.oneTime.max).toBe(2190);
  });

  it("première année = création + 12 × mensuel", () => {
    const q = calculateQuote(
      sel({ website: { mode: "creation", kind: "vitrine", pages: 5 }, seo: { maintenance: true } }),
    );
    expect(q.firstYear).toBe(1900 + 49 * 12);
  });

  it("la somme des lignes correspond toujours aux totaux", () => {
    const q = calculateQuote(
      sel({
        establishment: { locations: 2 },
        website: {
          mode: "creation",
          kind: "ecommerce",
          pages: 12,
          options: ["delivery", "loyalty", "photoShoot"],
        },
        apps: {
          apps: ["client", "kitchen", "driver", "admin"],
          platforms: ["ios", "android", "web"],
          features: ["push", "tracking"],
          multiRestaurant: true,
          restaurantCount: 2,
        },
        social: {
          accountCreation: ["instagram"],
          management: true,
          postsPerMonth: 12,
          videosPerMonth: 4,
          videoEditing: true,
        },
        seo: { audit: true, local: true, articlesPerMonth: 2, reporting: true, maintenance: true },
        planning: { urgency: "express", commitment: "12" },
      }),
    );
    const sum = (r: "once" | "monthly") =>
      q.lines.filter((l) => l.recurrence === r).reduce((a, l) => a + l.subtotal, 0);
    expect(q.oneTime.total).toBe(sum("once"));
    expect(q.monthly.total).toBe(sum("monthly"));
    expect(q.oneTime.total).toBeGreaterThan(0);
  });
});

describe("normalizeSelection", () => {
  it("corrige les valeurs invalides (NaN, options inconnues, bornes)", () => {
    const s = normalizeSelection({
      website: {
        mode: "creation",
        kind: "vitrine",
        pages: Number.NaN,
        // @ts-expect-error — on simule un brouillon corrompu
        options: ["menu", "inconnue"],
      },
      social: { postsPerMonth: 999 },
    });
    expect(s.website.pages).toBe(5);
    expect(s.website.options).toEqual(["menu"]);
    expect(s.social.postsPerMonth).toBe(60);
  });

  it("fonctionne sans aucune donnée", () => {
    expect(() => calculateQuote(undefined as unknown as DeepPartial<QuoteSelection>)).not.toThrow();
  });
});

describe("délais et numéro de devis", () => {
  it("plusieurs chantiers en parallèle : le plus long + 1 semaine de coordination", () => {
    const d = estimateDelay(
      normalizeSelection(
        sel({
          website: { mode: "creation", kind: "vitrine", pages: 5 },
          apps: { apps: ["client"], platforms: ["ios"] },
        }),
      ),
    );
    expect(d).toEqual({ minWeeks: 10, maxWeeks: 15 });
  });

  it("formate les délais", () => {
    expect(formatDelay(null)).toBe("—");
    expect(formatDelay({ minWeeks: 3, maxWeeks: 3 })).toBe("3 semaines");
    expect(formatDelay({ minWeeks: 1, maxWeeks: 1 })).toBe("1 semaine");
    expect(formatDelay({ minWeeks: 3, maxWeeks: 4 })).toBe("3 à 4 semaines");
  });

  it("génère un numéro CC-AAAA-NNNN", () => {
    expect(generateQuoteNumber(new Date("2026-03-01"), () => 0)).toBe("CC-2026-1000");
    expect(generateQuoteNumber()).toMatch(/^CC-\d{4}-\d{4}$/);
  });
});
