import { z } from "zod";

/* ════════════════════════════════════════════════════════════
   Énumérations du configurateur (valeur technique → libellé FR)
   ════════════════════════════════════════════════════════════ */

export const establishmentTypes = {
  traditionnel: "Restaurant traditionnel",
  pizzeria: "Pizzeria",
  fastfood: "Fast-food / snacking",
  gastronomique: "Restaurant gastronomique",
  brasserie: "Brasserie",
  darkkitchen: "Dark kitchen",
  traiteur: "Traiteur",
  foodtruck: "Food truck",
  boulangerie: "Boulangerie / café",
} as const;

export const goals = {
  reservations: "Plus de réservations",
  commandes: "Plus de commandes en ligne",
  notoriete: "Gagner en notoriété",
  fidelisation: "Fidéliser mes clients",
  recrutement: "Recruter du personnel",
  marges: "Réduire les commissions des plateformes",
} as const;

export const websiteModes = {
  none: "Pas de site pour l'instant",
  creation: "Création d'un nouveau site",
  redesign: "Refonte de mon site existant",
} as const;

export const websiteKinds = {
  vitrine: "Site vitrine",
  reservation: "Vitrine + réservation",
  ecommerce: "Commande en ligne (e-commerce)",
} as const;

export const websiteOptions = {
  menu: "Menu / carte en ligne",
  reservation: "Réservation de table",
  clickCollect: "Click & collect",
  delivery: "Livraison",
  onlinePayment: "Paiement en ligne",
  loyalty: "Programme de fidélité",
  giftCards: "Cartes cadeaux",
  multilingual: "Multilingue",
  blog: "Blog / actualités",
  googleReviews: "Intégration des avis Google",
  copywriting: "Rédaction des contenus",
  photoShoot: "Shooting photo",
} as const;

export const appKinds = {
  client: "App client",
  kitchen: "App cuisine (KDS)",
  driver: "App livreur",
  admin: "Back-office admin",
  manager: "Espace gérant",
} as const;

export const platforms = {
  ios: "iOS",
  android: "Android",
  web: "Web (PWA)",
} as const;

export const appFeatures = {
  payment: "Paiement en ligne",
  push: "Notifications push",
  tracking: "Suivi en temps réel",
  loyalty: "Fidélité",
  stats: "Statistiques avancées",
  stock: "Gestion des stocks",
} as const;

export const socialPlatforms = {
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  google: "Google Business Profile",
} as const;

export const urgencies = {
  standard: "Standard",
  express: "Express (+20 %)",
} as const;

export const budgets = {
  lt2k: "Moins de 2 000 €",
  "2to5k": "2 000 – 5 000 €",
  "5to10k": "5 000 – 10 000 €",
  "10to25k": "10 000 – 25 000 €",
  gt25k: "Plus de 25 000 €",
  unknown: "Je ne sais pas encore",
} as const;

export const commitments = {
  none: "Sans engagement",
  "6": "6 mois (-5 % sur le mensuel)",
  "12": "12 mois (-10 % sur le mensuel)",
} as const;

export const contactMethods = {
  email: "Email",
  phone: "Téléphone",
  whatsapp: "WhatsApp",
} as const;

export const callbackSlots = {
  any: "Peu importe",
  morning: "Matin (9h – 11h)",
  afternoon: "Après-midi (14h – 17h)",
  evening: "Fin de journée (17h – 19h)",
} as const;

type Keys<T> = [keyof T & string, ...Array<keyof T & string>];
const keysOf = <T extends Record<string, string>>(o: T) => Object.keys(o) as Keys<T>;

/** Transforme un objet { valeur: libellé } en options pour <Select>. */
export function toOptions<T extends Record<string, string>>(o: T) {
  return Object.entries(o).map(([value, label]) => ({ value, label }));
}

/* ════════════════════════════════════════════════════════════
   Schéma du configurateur de devis (une section par étape)
   ════════════════════════════════════════════════════════════ */

const int = (min: number, max: number, label: string) =>
  z
    .number({ error: `${label} : indiquez un nombre` })
    .int(`${label} : nombre entier attendu`)
    .min(min, `${label} : minimum ${min}`)
    .max(max, `${label} : maximum ${max}`);

const optionalUrl = z
  .string()
  .max(300)
  .refine(
    (v) => v === "" || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v),
    "Lien invalide",
  );

export const establishmentSchema = z.object({
  type: z.enum(keysOf(establishmentTypes), { error: "Choisissez votre type d'établissement" }),
  locations: int(1, 100, "Nombre d'établissements"),
  covers: int(0, 5000, "Nombre de couverts"),
  city: z.string().trim().min(2, "Indiquez votre ville").max(80),
  hasWebsite: z.boolean(),
  websiteUrl: optionalUrl,
  hasSocial: z.boolean(),
  socialUrl: optionalUrl,
  goals: z.array(z.enum(keysOf(goals))).min(1, "Choisissez au moins un objectif"),
});

export const websiteSchema = z.object({
  mode: z.enum(keysOf(websiteModes)),
  kind: z.enum(keysOf(websiteKinds)),
  pages: int(1, 50, "Nombre de pages"),
  options: z.array(z.enum(keysOf(websiteOptions))),
  languages: int(1, 10, "Nombre de langues supplémentaires"),
});

export const appsSchema = z
  .object({
    apps: z.array(z.enum(keysOf(appKinds))),
    platforms: z.array(z.enum(keysOf(platforms))),
    multiRestaurant: z.boolean(),
    restaurantCount: int(1, 100, "Nombre d'établissements"),
    features: z.array(z.enum(keysOf(appFeatures))),
  })
  .refine((v) => v.apps.length === 0 || v.platforms.length > 0, {
    message: "Choisissez au moins une plateforme",
    path: ["platforms"],
  })
  .refine((v) => !v.multiRestaurant || v.restaurantCount >= 2, {
    message: "L'option multi-restaurants concerne au moins 2 établissements",
    path: ["restaurantCount"],
  });

export const socialSchema = z.object({
  accountCreation: z.array(z.enum(keysOf(socialPlatforms))),
  management: z.boolean(),
  postsPerMonth: int(0, 60, "Posts par mois"),
  videosPerMonth: int(0, 30, "Vidéos par mois"),
  storiesPerWeek: int(0, 30, "Stories par semaine"),
  shootingHalfDays: int(0, 8, "Demi-journées de tournage"),
  videoEditing: z.boolean(),
  community: z.boolean(),
  ads: z.boolean(),
  adBudget: int(0, 100000, "Budget publicitaire"),
});

export const seoSchema = z.object({
  audit: z.boolean(),
  local: z.boolean(),
  gbp: z.boolean(),
  articlesPerMonth: int(0, 20, "Articles par mois"),
  reporting: z.boolean(),
  maintenance: z.boolean(),
});

export const planningSchema = z.object({
  launchDate: z.string().max(10),
  urgency: z.enum(keysOf(urgencies)),
  budget: z.enum(keysOf(budgets), { error: "Indiquez une tranche de budget" }),
  commitment: z.enum(keysOf(commitments)),
});

const phoneRegex = /^[+\d][\d\s().-]{7,19}$/;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom").max(80),
  business: z.string().trim().min(2, "Indiquez le nom de l'établissement").max(120),
  email: z.email("Adresse email invalide").max(160),
  phone: z.string().trim().regex(phoneRegex, "Numéro de téléphone invalide"),
  preferredContact: z.enum(keysOf(contactMethods)),
  callbackSlot: z.enum(keysOf(callbackSlots)),
  message: z.string().max(2000, "2 000 caractères maximum"),
  consent: z
    .boolean()
    .refine((v) => v, "Votre consentement est nécessaire pour traiter la demande"),
});

/** Données de prestation utilisées par le calculateur (sans les coordonnées). */
export const quoteSelectionSchema = z.object({
  establishment: establishmentSchema,
  website: websiteSchema,
  apps: appsSchema,
  social: socialSchema,
  seo: seoSchema,
  planning: planningSchema,
});

export const quoteFormSchema = quoteSelectionSchema.extend({
  contact: contactSchema,
});

export type QuoteSelection = z.infer<typeof quoteSelectionSchema>;
export type QuoteFormData = z.infer<typeof quoteFormSchema>;

export type DeepPartial<T> =
  T extends Array<infer U>
    ? Array<U>
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

/**
 * Valeurs initiales du configurateur.
 * Le type d'établissement et le budget sont volontairement absents : le visiteur doit les choisir.
 */
export const defaultQuoteForm: DeepPartial<QuoteFormData> = {
  establishment: {
    locations: 1,
    covers: 40,
    city: "",
    hasWebsite: false,
    websiteUrl: "",
    hasSocial: false,
    socialUrl: "",
    goals: [],
  },
  website: {
    mode: "creation",
    kind: "reservation",
    pages: 5,
    options: ["menu", "googleReviews"],
    languages: 1,
  },
  apps: {
    apps: [],
    platforms: ["ios", "android"],
    multiRestaurant: false,
    restaurantCount: 2,
    features: [],
  },
  social: {
    accountCreation: [],
    management: false,
    postsPerMonth: 8,
    videosPerMonth: 2,
    storiesPerWeek: 3,
    shootingHalfDays: 0,
    videoEditing: true,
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
    maintenance: true,
  },
  planning: { launchDate: "", urgency: "standard", commitment: "none" },
  contact: {
    name: "",
    business: "",
    email: "",
    phone: "",
    preferredContact: "phone",
    callbackSlot: "any",
    message: "",
    consent: false,
  },
};

/* ════════════════════════════════════════════════════════════
   Schémas des routes API
   ════════════════════════════════════════════════════════════ */

export const chatRequestSchema = z.object({
  sessionId: z.uuid("Identifiant de session invalide"),
  message: z.string().trim().min(1, "Message vide").max(1000, "1 000 caractères maximum"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(4000),
      }),
    )
    .max(30),
  metadata: z.object({
    page: z.string().max(200),
    locale: z.literal("fr"),
    timestamp: z.string().max(40),
  }),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatActionSchema = z.union([
  z.object({ type: z.literal("open_quote") }),
  z.object({ type: z.literal("open_calendly") }),
  z.object({
    type: z.literal("link"),
    // http(s) uniquement, ou chemin interne du site (« /devis ») : jamais de « javascript: »
    url: z.union([z.url({ protocol: /^https?$/ }), z.string().regex(/^\/(?!\/)[^\s]*$/)]),
    label: z.string().max(80).optional(),
  }),
]);

export type ChatAction = z.infer<typeof chatActionSchema>;

/** Réponse attendue de n8n : format « reply » ou format par défaut d'un AI Agent (« output »). */
export const n8nChatResponseSchema = z.union([
  z.object({
    reply: z.string(),
    suggestions: z.array(z.string()).optional(),
    action: chatActionSchema.nullable().optional(),
  }),
  z.object({ output: z.string() }),
]);

export const chatResponseSchema = z.object({
  reply: z.string(),
  suggestions: z.array(z.string()),
  action: chatActionSchema.nullable(),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;

export const quoteRequestSchema = z.object({
  form: quoteFormSchema,
  /** Numéro provisoire généré côté navigateur (affiché dans le PDF). */
  quoteNumber: z
    .string()
    .regex(/^CC-\d{4}-\d{4}$/)
    .optional(),
  /** Honeypot : doit rester vide (vérifié séparément pour ne pas alerter les robots). */
  website: z.string().max(200).optional(),
  page: z.string().max(200).optional(),
});

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom").max(80),
  business: z.string().trim().max(120),
  email: z.email("Adresse email invalide").max(160),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phoneRegex.test(v), "Numéro de téléphone invalide"),
  subject: z.enum(["projet", "devis", "rdv", "autre"]),
  message: z
    .string()
    .trim()
    .min(10, "Votre message est un peu court (10 caractères minimum)")
    .max(3000),
  consent: z.boolean().refine((v) => v, "Votre consentement est nécessaire"),
  /** Honeypot : doit rester vide (vérifié séparément pour ne pas alerter les robots). */
  website: z.string().max(200).optional(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
