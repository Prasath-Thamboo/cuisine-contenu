# PROMPT CLAUDE CODE — Site vitrine « Cuisine&Contenu »

> Copie ce prompt tel quel dans Claude Code, à la racine d'un dossier vide.
> Place aussi l'image d'inspiration dans le projet sous `docs/inspiration.png`.

---

## 1. Contexte et objectif

Tu vas créer de A à Z le site vitrine de **Cuisine&Contenu**, une agence web spécialisée **exclusivement dans la restauration** (restaurants, pizzerias, brasseries, dark kitchens, traiteurs, food trucks, groupes multi-établissements).

L'objectif du site :
1. Présenter clairement l'offre de l'agence et donner confiance aux restaurateurs.
2. Convertir les visiteurs grâce à un **configurateur de devis très détaillé** (fonctionnalité phare).
3. Répondre aux questions des visiteurs via un **chatbot relié à un workflow n8n** (le workflow n8n sera créé plus tard par moi : tu prépares uniquement le code côté site, prêt à brancher).

Langue du site : **français**. Ton : professionnel, chaleureux, orienté résultats (plus de clients, plus de commandes, plus de visibilité).

---

## 2. Stack technique imposée

- **Next.js 15 (App Router) + TypeScript** (strict)
- **Tailwind CSS** (thème personnalisé avec les couleurs ci-dessous)
- **Framer Motion** pour les animations (sobres, fluides)
- **lucide-react** pour les icônes
- **React Hook Form + Zod** pour les formulaires et la validation
- **@react-pdf/renderer** (ou équivalent) pour l'export PDF du devis
- Pas de base de données pour l'instant : les données (services, tarifs, FAQ, réalisations) sont dans des fichiers de config TypeScript dans `src/data/`, faciles à modifier.
- Variables d'environnement dans `.env.local` + un `.env.example` documenté.
- Code propre, composants réutilisables, aucun `any`, ESLint + Prettier configurés.

---

## 3. Identité visuelle — À RESPECTER EXACTEMENT

### Couleurs (extraites de l'image d'inspiration)

| Rôle | Nom | Hex |
|---|---|---|
| Primaire | Powder Blue | `#8DB9F0` |
| Fond / surfaces | Soft Lavender White | `#E9E8F8` |
| Accent / CTA chaleureux | Warm Sunset Peach | `#F5B69E` |
| Texte foncé / boutons principaux | Bleu nuit (boutons de la maquette) | `#2F2D5F` |
| Blanc cartes « verre » | Blanc légèrement lavande | `#F9F6FB` |

Déclare-les dans `tailwind.config.ts` sous des noms sémantiques : `primary`, `surface`, `accent`, `ink`, `glass`. N'invente pas d'autres couleurs dominantes ; seules des nuances (opacités, dégradés entre ces teintes) sont autorisées.

### Style à reproduire (inspiré de la maquette « Homes for a Better Life »)

- **Hero plein écran** avec une grande photo d'ambiance (intérieur de restaurant chaleureux au crépuscule, lumières tamisées) et un **dégradé ciel** Powder Blue → Lavender → Peach, façon coucher de soleil.
- **Glassmorphism** : cartes blanches semi-transparentes (`bg-white/70`, `backdrop-blur-xl`), bordure fine blanche, ombre douce et diffuse.
- **Coins très arrondis** partout : cartes `rounded-3xl`, boutons et barres en forme de **pilule** (`rounded-full`).
- **Barre de navigation flottante en pilule** en haut (comme la barre « Location / Property Type / Price Range » de la maquette), centrée, en verre dépoli.
- **Barre latérale verticale d'icônes** flottante à gauche sur desktop (raccourcis : Accueil, Services, Devis, Réalisations, Contact), en pilule verticale.
- **Grand titre blanc très gras** sur le hero, sous-titre fin, petit sur-titre en majuscules espacées (ex. « AGENCE WEB · RESTAURATION ——— »).
- **Carte flottante en bas à gauche du hero** type « Find Your Dream Home » → ici « **Trouvez votre formule** » avec un champ « Type d'établissement, besoin… » + bouton rond bleu nuit avec flèche, + mini-statistique « 120+ restaurants accompagnés » avec avatars miniatures.
- **Carte flottante en bas à droite du hero** type « Lunar Oasis Villa » → ici une **étude de cas** (ex. « Pizzeria Fratelli · +68 % de commandes en ligne ») avec 3 mini-indicateurs icônes et un bouton pilule bleu nuit « Voir le projet → ».
- Boutons principaux : fond `#2F2D5F`, texte blanc, pilule. Boutons secondaires : verre blanc.
- Typographie : sans-serif moderne pour l'UI (ex. **Inter** ou **Plus Jakarta Sans**) ; **serif élégante** (ex. **Fraunces** ou **Playfair Display**) pour quelques titres de section, en écho aux étiquettes de couleurs de la maquette. Charger via `next/font`.
- Beaucoup d'espace blanc, ambiance premium, apaisante et chaleureuse.
- 100 % **responsive** (mobile d'abord : la majorité des restaurateurs consultent sur téléphone). Sur mobile, la barre latérale devient une barre d'onglets en bas.
- Accessibilité : contrastes AA, focus visibles, `alt` sur toutes les images, `prefers-reduced-motion` respecté.

Utilise des images libres de droits (Unsplash) en placeholder via `next/image`, avec des chemins faciles à remplacer.

### Logo
Crée un logo texte en SVG : « Cuisine**&**Contenu », le « & » en Warm Sunset Peach, le reste en bleu nuit. Prévoir une version claire pour fond foncé + favicon.

---

## 4. Arborescence des pages

```
/                       Accueil
/services               Vue d'ensemble des services
/services/[slug]        Une page détaillée par service (générée depuis src/data/services.ts)
/devis                  Configurateur de devis détaillé (fonctionnalité phare)
/realisations           Études de cas / portfolio
/a-propos               L'agence, la méthode, les valeurs
/contact                Formulaire de contact + prise de rendez-vous
/mentions-legales       Mentions légales
/confidentialite        Politique de confidentialité (RGPD)
```

### Accueil — sections dans l'ordre
1. Hero (décrit ci-dessus)
2. Bandeau de logos clients / chiffres clés (restaurants accompagnés, vues générées, hausse moyenne des réservations…)
3. Les services (grille de cartes en verre, une par service, icône + accroche + lien)
4. « Pourquoi une agence 100 % restauration ? » (arguments)
5. La méthode en 4 étapes (Audit → Stratégie → Création → Suivi des performances)
6. Réalisations mises en avant (3 études de cas)
7. Aperçu du configurateur de devis + CTA « Estimer mon projet en 3 minutes »
8. Témoignages
9. FAQ (accordéon)
10. CTA final + footer

---

## 5. Les services (à mettre dans `src/data/services.ts`)

Chaque service a : `slug`, `titre`, `accroche`, `description`, `icone`, `livrables[]`, `benefices[]`, `faq[]`, `prixIndicatif`.

1. **Création de site web pour restaurants**
   Site vitrine ou site avec commande en ligne : menu/carte en ligne, réservation de table, click & collect, livraison, galerie, avis Google, horaires, plan d'accès, multilingue en option.

2. **Applications mobiles restaurant (écosystème complet)**
   Plusieurs applications qui communiquent entre elles :
   - **App client** : commande, paiement, suivi de commande, fidélité, notifications push.
   - **App cuisinier / cuisine** : écran de cuisine (KDS), réception des commandes en temps réel, statuts (en préparation, prête).
   - **App livreur** : missions de livraison, itinéraire, statuts, preuve de livraison.
   - **Back-office admin** : gestion du menu, des prix, des stocks, des promotions, des utilisateurs.
   - **Espace gérant** : tableaux de bord, chiffre d'affaires, statistiques.
   - **Option multi-restaurants** : un seul système pour gérer plusieurs établissements ou une franchise en même temps.

3. **Création de contenu pour les réseaux sociaux**
   Préparation et création de posts (visuels, carrousels, textes), **tournage et montage de vidéos** (Reels, TikTok, Shorts), calendrier éditorial, publication régulière.

4. **Création et gestion des réseaux sociaux**
   Création et optimisation des comptes (Instagram, TikTok, Facebook, Google Business Profile), gestion quotidienne, publication planifiée, réponses aux commentaires et messages, animation de la communauté.

5. **Référencement naturel (SEO)**
   SEO local (Google Business Profile, fiches, avis), SEO technique, contenus optimisés, mots-clés « restaurant + ville », suivi des positions.

6. **Refonte de site existant**
   Modernisation du design, amélioration de la vitesse et du mobile, ajout de fonctionnalités (réservation, commande, fidélité…), migration sans perte de référencement.

7. **Suivi et optimisation des performances (site + réseaux)**
   Tableau de bord mensuel, analyse de trafic, taux de conversion, statistiques des réseaux, recommandations et actions correctives.

---

## 6. FONCTIONNALITÉ PHARE : configurateur de devis hyper détaillé (`/devis`)

Objectif : que le restaurateur se reconnaisse dans les questions, construise son besoin pas à pas et reparte avec une **estimation claire et détaillée**.

### Fonctionnement
- **Formulaire multi-étapes** (stepper) avec barre de progression en pilule, navigation avant/arrière, sauvegarde automatique dans le `localStorage` (entouré de try/catch), possibilité de reprendre plus tard.
- **Panneau récapitulatif collant** (en verre, à droite sur desktop, en tiroir en bas sur mobile) qui affiche **en temps réel** : les éléments choisis, le prix de chaque ligne, le total **création (paiement unique)** et le total **mensuel (abonnements)**, une fourchette min–max, et le délai estimé.
- Toute la logique de prix est dans `src/data/pricing.ts` (grille éditable) et la fonction de calcul dans `src/lib/quote-calculator.ts`, **avec des tests unitaires** (Vitest).
- Les prix affichés sont présentés comme **« estimation indicative, devis définitif après échange »**.

### Étapes
1. **Votre établissement** : type (restaurant traditionnel, pizzeria, fast-food, gastronomique, brasserie, dark kitchen, traiteur, food truck, boulangerie/café), nombre d'établissements, nombre de couverts, ville, présence actuelle (site existant ? réseaux existants ? lien), objectifs principaux (plus de réservations, plus de commandes en ligne, notoriété, recrutement…).
2. **Site web** : aucun / création / refonte. Type (vitrine, vitrine + réservation, e-commerce avec commande en ligne). Nombre de pages. Options cochables : menu en ligne, réservation, click & collect, livraison, paiement en ligne, programme de fidélité, cartes cadeaux, multilingue (nombre de langues), blog, intégration avis Google, rédaction des contenus, shooting photo.
3. **Applications mobiles** : cocher les apps voulues (client, cuisinier/KDS, livreur, admin, gérant), plateformes (iOS, Android, web), option multi-restaurants (nombre d'établissements), fonctionnalités : paiement, notifications push, suivi en temps réel, fidélité, statistiques, gestion des stocks.
4. **Réseaux sociaux** : création de comptes (choix des plateformes), gestion mensuelle (nombre de posts/mois, nombre de vidéos/mois, nombre de stories/semaine), tournage sur place (nombre de demi-journées/mois), montage vidéo, réponses aux messages et commentaires, publicité payante (gestion des campagnes, budget pub séparé).
5. **SEO & performances** : audit SEO, SEO local, optimisation Google Business Profile, rédaction d'articles (nombre/mois), suivi des performances (rapport mensuel), maintenance et hébergement du site.
6. **Calendrier & budget** : date de lancement souhaitée, niveau d'urgence (option « express » avec majoration), budget envisagé (tranches), engagement (sans engagement / 6 mois / 12 mois avec remise).
7. **Vos coordonnées** : nom, nom de l'établissement, email, téléphone, moyen de contact préféré, créneau de rappel, message libre, case de consentement RGPD obligatoire.
8. **Récapitulatif final** : tableau détaillé ligne par ligne (catégorie, prestation, quantité, prix unitaire, sous-total), totaux création / mensuel / première année, délai estimé, puis :
   - bouton **« Télécharger mon devis en PDF »** (PDF à l'identité visuelle du site, numéro de devis, date, mentions « estimation »),
   - bouton **« Envoyer ma demande »** → envoie tout le devis (JSON) vers un webhook n8n (voir section 8),
   - bouton **« Prendre rendez-vous »** (lien Calendly configurable dans `.env`).

### Règles de calcul (dans `pricing.ts`)
- Prix de base par type de prestation + prix par option + prix par unité (page, langue, post, vidéo, établissement…).
- **Règles de bundle** : remise automatique si site + réseaux, si 3 apps ou plus, si engagement 12 mois.
- **Multiplicateurs** : multi-restaurants (dégressif par établissement), urgence express (+20 %).
- Mets des valeurs réalistes pour le marché français, clairement commentées pour que je puisse les ajuster.
- Validation Zod de chaque étape ; impossible d'avancer si une étape obligatoire est incomplète.

---

## 7. Chatbot relié à n8n (code prêt à brancher)

Je créerai moi-même le workflow dans n8n. Tu dois livrer **tout le code côté site**, fonctionnel dès que je renseigne l'URL du webhook.

### Interface
- Bouton flottant en bas à droite (pilule bleu nuit avec icône de discussion et petit badge Peach), qui ouvre une fenêtre de chat en verre dépoli, aux couleurs du site.
- Message d'accueil + **suggestions rapides** cliquables (« Quels sont vos tarifs ? », « Je veux une application de livraison », « Combien de temps pour un site ? », « Prendre rendez-vous »).
- Bulles de messages, indicateur « en train d'écrire… », horodatage, rendu Markdown simple des réponses, liens cliquables.
- Historique conservé pendant la session (`sessionStorage`, avec try/catch), bouton « Nouvelle conversation ».
- Gestion des erreurs (message d'erreur aimable + bouton réessayer), timeout de 30 s.
- Responsive : plein écran sur mobile.

### Architecture
- Le navigateur **n'appelle jamais n8n directement** : il appelle une route API Next.js `POST /api/chat` qui fait proxy vers n8n (cache l'URL du webhook, ajoute un secret).
- Variables d'environnement :
  ```
  N8N_CHAT_WEBHOOK_URL=        # URL du webhook n8n du chatbot
  N8N_QUOTE_WEBHOOK_URL=       # URL du webhook n8n pour les demandes de devis
  N8N_CONTACT_WEBHOOK_URL=     # URL du webhook n8n pour le formulaire de contact
  N8N_WEBHOOK_SECRET=          # secret envoyé dans l'en-tête X-Webhook-Secret
  NEXT_PUBLIC_CALENDLY_URL=
  NEXT_PUBLIC_SITE_URL=
  ```
- **Mode démo** : si `N8N_CHAT_WEBHOOK_URL` est vide, la route `/api/chat` renvoie des réponses simulées (à partir de la FAQ) pour que le chatbot soit testable tout de suite.
- Limitation de débit simple par IP sur `/api/chat` (anti-spam) et validation Zod des entrées (message max 1000 caractères).

### Contrat d'échange avec n8n (à documenter dans `docs/N8N_INTEGRATION.md`)

Requête envoyée par le site à n8n :
```json
{
  "sessionId": "uuid-v4-stable-pendant-la-session",
  "message": "Texte saisi par le visiteur",
  "history": [{ "role": "user|assistant", "content": "..." }],
  "metadata": {
    "page": "/services/applications-mobiles",
    "locale": "fr",
    "timestamp": "ISO-8601"
  }
}
```
En-têtes : `Content-Type: application/json`, `X-Webhook-Secret: <N8N_WEBHOOK_SECRET>`.

Réponse attendue de n8n :
```json
{
  "reply": "Texte de réponse (Markdown autorisé)",
  "suggestions": ["Suggestion 1", "Suggestion 2"],
  "action": null
}
```
`action` peut valoir `{ "type": "open_quote" }`, `{ "type": "open_calendly" }` ou `{ "type": "link", "url": "..." }` : le front doit gérer ces actions (ouvrir `/devis`, ouvrir Calendly, afficher un bouton lien). Le front doit aussi accepter une réponse au format `{ "output": "..." }` (format par défaut d'un agent IA n8n).

Dans `docs/N8N_INTEGRATION.md`, explique aussi pas à pas comment configurer dans n8n : nœud **Webhook** (POST, réponse via « Respond to Webhook »), vérification du secret, nœud **AI Agent** avec mémoire indexée sur `sessionId`, et nœud **Respond to Webhook** renvoyant le JSON attendu. Fournis aussi un exemple de **payload de devis** et de **payload de contact** envoyés aux deux autres webhooks.

---

## 8. Formulaires → n8n

- `POST /api/quote` : reçoit le devis complet (étapes + calcul détaillé + coordonnées), le valide avec Zod, le transmet à `N8N_QUOTE_WEBHOOK_URL`. Renvoie un numéro de devis (ex. `CC-2026-0042`).
- `POST /api/contact` : formulaire de contact → `N8N_CONTACT_WEBHOOK_URL`.
- Protection anti-spam : champ honeypot + limitation de débit.
- Si les URL ne sont pas configurées : journaliser en console et renvoyer un succès simulé (mode démo).

---

## 9. SEO et performance (c'est un service vendu : le site doit être exemplaire)

- Metadata API de Next.js sur chaque page (title, description, Open Graph, Twitter Card), images OG générées.
- `sitemap.xml`, `robots.txt`, URL canoniques.
- Données structurées **schema.org** : `Organization`, `ProfessionalService`, `Service` (par service), `FAQPage`, `BreadcrumbList`.
- Score Lighthouse visé : **95+** sur toutes les catégories. Images optimisées, polices via `next/font`, composants lourds chargés à la demande (PDF, chatbot).
- Bannière de consentement cookies conforme RGPD (refus aussi simple que l'acceptation).

---

## 10. Structure de projet attendue

```
src/
  app/                  pages + routes api (chat, quote, contact)
  components/
    layout/             Navbar pilule, Sidebar icônes, Footer, MobileTabBar
    ui/                 Button, GlassCard, Pill, Input, Accordion, Stepper…
    home/               sections de l'accueil
    quote/              configurateur (étapes, récap, PDF)
    chat/               ChatWidget, ChatWindow, MessageBubble, QuickReplies
  data/                 services.ts, pricing.ts, faq.ts, case-studies.ts, testimonials.ts
  lib/                  quote-calculator.ts, n8n-client.ts, rate-limit.ts, schemas.ts
docs/
  N8N_INTEGRATION.md
  inspiration.png
.env.example
README.md
```

---

## 11. Méthode de travail

1. Commence par me présenter un **plan court** (structure, choix techniques), puis enchaîne sans attendre de validation sauf blocage réel.
2. Mets en place le design system (couleurs, typos, composants de base) **avant** les pages, et compare visuellement avec `docs/inspiration.png`.
3. Construis ensuite : layout → accueil → services → configurateur de devis → chatbot → autres pages → SEO.
4. Écris les tests du calculateur de devis et vérifie qu'ils passent.
5. Lance `npm run build` et `npm run lint` à la fin : zéro erreur.
6. Termine par un `README.md` : installation, variables d'environnement, comment modifier les tarifs et les services, comment brancher n8n, comment déployer (Vercel).

## 12. Critères de réussite

- Le site reprend fidèlement l'ambiance de la maquette (verre dépoli, pilules, dégradé coucher de soleil, cartes flottantes du hero) avec **exactement** les 3 couleurs de la palette + le bleu nuit.
- Le configurateur de devis calcule en temps réel, exporte un PDF propre et envoie la demande.
- Le chatbot fonctionne en mode démo et bascule sur n8n simplement en renseignant `N8N_CHAT_WEBHOOK_URL`.
- Le site est rapide, responsive, accessible et optimisé SEO.
