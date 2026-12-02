# Cuisine&Contenu — site vitrine

Site de l'agence web **100 % restauration** Cuisine&Contenu.
Next.js 15 (App Router) · TypeScript strict · Tailwind CSS · Framer Motion · React Hook Form + Zod · @react-pdf/renderer · Vitest.

Fonctionnalités clés :

- **Configurateur de devis** en 8 étapes (`/devis`) : calcul en temps réel, récapitulatif collant, sauvegarde automatique, export PDF et envoi vers n8n.
- **Chatbot** relié à n8n, avec un mode démo intégré.
- SEO soigné : metadata, Open Graph généré, sitemap, robots, données structurées schema.org.
- Bannière cookies RGPD, accessibilité (AA, focus visibles, `prefers-reduced-motion`), mobile d'abord.

---

## Installation

Prérequis : **Node.js 20 ou plus**.

```bash
npm install
cp .env.example .env.local   # puis complétez les valeurs
npm run dev                  # http://localhost:3000
```

| Script | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm start` | Lance le build de production |
| `npm run lint` | ESLint (zéro avertissement toléré) |
| `npm run typecheck` | Vérification TypeScript |
| `npm test` | Tests unitaires du calculateur de devis (Vitest) |
| `npm run format` | Prettier (avec tri des classes Tailwind) |

> **Note Windows** : les scripts appellent `node node_modules/...` directement, au lieu des raccourcis `.bin`,
> car le dossier du projet contient un `&` qui casse les scripts `.cmd` de npm sous Windows.

---

## Variables d'environnement

Voir `.env.example` (documenté). Résumé :

| Variable | Rôle | Si vide |
|---|---|---|
| `N8N_CHAT_WEBHOOK_URL` | Webhook n8n du chatbot | Chat en **mode démo** (réponses tirées de la FAQ) |
| `N8N_QUOTE_WEBHOOK_URL` | Webhook des demandes de devis | Devis affiché dans la console du serveur, succès simulé |
| `N8N_CONTACT_WEBHOOK_URL` | Webhook du formulaire de contact | Idem |
| `N8N_WEBHOOK_SECRET` | Envoyé dans l'en-tête `X-Webhook-Secret` | Envoyé vide |
| `NEXT_PUBLIC_CALENDLY_URL` | Lien de prise de rendez-vous | Les boutons « Rendez-vous » renvoient vers `/contact` |
| `NEXT_PUBLIC_SITE_URL` | URL publique, sans `/` final (canonical, sitemap, OG) | `http://localhost:3000` |

Les variables `NEXT_PUBLIC_*` sont intégrées **au moment du build** : rebuildez après les avoir modifiées.

---

## Modifier le contenu

Tout le contenu éditable se trouve dans `src/data/` et `src/lib/site.ts`. Aucune base de données n'est nécessaire.

| Fichier | Contenu |
|---|---|
| `src/lib/site.ts` | Nom, coordonnées, adresse, réseaux, **mentions légales** (SIRET, directeur de publication…) |
| `src/data/services.ts` | Les 7 services. Chaque entrée crée automatiquement sa page `/services/[slug]` |
| `src/data/pricing.ts` | **Grille tarifaire** du configurateur (commentée) |
| `src/data/faq.ts` | FAQ de l'accueil + mots-clés du chatbot en mode démo |
| `src/data/case-studies.ts` | Études de cas (`featured: true` = affichée sur l'accueil) |
| `src/data/testimonials.ts` | Témoignages |
| `src/data/navigation.ts` | Menus, chiffres clés, noms des clients |
| `src/data/images.ts` | **Toutes les images** (placeholders Unsplash) |

### Modifier les tarifs

1. Ouvrez `src/data/pricing.ts` : chaque montant est commenté (HT, paiement unique ou mensuel).
2. Les règles globales sont dans `pricing.rules` : majoration express (+20 %), remises de pack (site + réseaux, 3 apps ou plus), remises d'engagement 6 et 12 mois, dégressivité multi-établissements, fourchette min–max.
3. Les délais sont dans `pricing.delays`.
4. Lancez `npm test`. Certains tests vérifient des totaux précis (`src/lib/quote-calculator.test.ts`) : mettez à jour les valeurs attendues si vous changez volontairement la grille.

La logique de calcul se trouve dans `src/lib/quote-calculator.ts` (fonction pure `calculateQuote`).
Elle sert à la fois au navigateur (affichage en direct, PDF) et au serveur (`/api/quote` recalcule les prix avant l'envoi à n8n).

### Ajouter un service

Ajoutez un objet dans `src/data/services.ts` (le `slug` devient l'URL). L'icône est une clé de `src/lib/icons.tsx` : ajoutez-y une icône lucide si besoin.
La page, le sitemap et les données structurées `Service` sont générés automatiquement.
Pour que le service soit chiffrable, ajoutez aussi l'étape ou les options correspondantes dans le configurateur (`src/components/quote/steps.tsx`, `src/lib/schemas.ts`, `src/data/pricing.ts`).

### Remplacer les images

Déposez vos photos dans `public/images/`, puis remplacez les URL dans `src/data/images.ts` (par ex. `src: "/images/salle.jpg"`).
Pensez à des textes `alt` descriptifs.

### Logo

- Composant : `src/components/ui/Logo.tsx` (`variant="dark"` ou `"light"`)
- Fichiers : `public/logo.svg`, `public/logo-light.svg`, favicon `src/app/icon.svg`, icône iOS `src/app/apple-icon.tsx`

---

## Brancher n8n

La procédure complète (contrats JSON, configuration pas à pas des nœuds Webhook, AI Agent, mémoire et Respond to Webhook, exemples de payloads) est dans **[`docs/N8N_INTEGRATION.md`](docs/N8N_INTEGRATION.md)**.

En bref :

1. Créez les workflows dans n8n et activez-les.
2. Copiez les URL **Production** des webhooks dans `.env.local` (ou dans Vercel).
3. Définissez `N8N_WEBHOOK_SECRET` et vérifiez-le dans n8n (Header Auth `X-Webhook-Secret`).
4. Redémarrez : le chat bascule automatiquement du mode démo vers n8n.

---

## Déployer sur Vercel

1. Poussez le projet sur GitHub, GitLab ou Bitbucket.
2. Sur [vercel.com](https://vercel.com) : **Add New → Project**, puis importez le dépôt (framework Next.js détecté automatiquement).
3. Dans **Settings → Environment Variables**, ajoutez les variables de `.env.example`, avec
   `NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr`.
4. **Deploy**. Ajoutez ensuite votre domaine dans **Settings → Domains**.
5. Après la mise en ligne, soumettez `https://votre-domaine.fr/sitemap.xml` dans Google Search Console.

> La limitation de débit est stockée en mémoire : elle suffit pour un site vitrine. En cas de fort trafic, passez à Upstash Redis
> (`src/lib/rate-limit.ts`, interface inchangée).

---

## Structure

```
src/
  app/                    pages, routes API (chat, quote, contact), og, sitemap, robots, icônes
  components/
    layout/               Navbar pilule, Sidebar + MobileTabBar, Footer, PageHeader, CookieBanner
    ui/                   Button, GlassCard, Pill, Input/Select/Textarea, Accordion, Stepper, Reveal, Logo
    home/                 sections de l'accueil
    quote/                configurateur (étapes, champs, récapitulatif, PDF)
    chat/                 ChatWidget, ChatWindow, MessageBubble, QuickReplies, rendu Markdown
    contact/              formulaire de contact
  data/                   services, pricing, faq, case-studies, testimonials, images, navigation
  lib/                    quote-calculator (+ tests), schemas, n8n-client, rate-limit, seo, site…
docs/
  N8N_INTEGRATION.md
```

## Avant la mise en ligne

- [ ] Compléter `src/lib/site.ts` (coordonnées, SIRET, directeur de publication)
- [ ] Remplacer les textes entre crochets dans `/mentions-legales` et `/confidentialite`
- [ ] Remplacer les études de cas, témoignages et chiffres clés par de vraies données
- [ ] Remplacer les images Unsplash par vos photos
- [ ] Renseigner les webhooks n8n et le lien Calendly
- [ ] Si vous ajoutez un outil de mesure d'audience, ne le charger qu'après consentement (`getCookieConsent()` dans `CookieBanner.tsx`)
