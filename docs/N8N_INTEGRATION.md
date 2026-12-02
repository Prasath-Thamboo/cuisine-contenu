# Intégration n8n — Cuisine&Contenu

Le site communique avec **trois webhooks n8n**, toujours **depuis le serveur Next.js** (routes `/api/*`).
Le navigateur n'appelle jamais n8n : les URL et le secret ne sont jamais exposés.

| Usage | Route du site | Variable d'environnement | Timeout |
|---|---|---|---|
| Chatbot | `POST /api/chat` | `N8N_CHAT_WEBHOOK_URL` | 30 s |
| Demandes de devis | `POST /api/quote` | `N8N_QUOTE_WEBHOOK_URL` | 15 s |
| Formulaire de contact | `POST /api/contact` | `N8N_CONTACT_WEBHOOK_URL` | 15 s |

Chaque appel envoie les en-têtes :

```
Content-Type: application/json
Accept: application/json
X-Webhook-Secret: <N8N_WEBHOOK_SECRET>
```

> **Mode démo** : tant qu'une URL est vide, la route correspondante fonctionne quand même.
> Le chat répond à partir de la FAQ (`src/lib/chat-demo.ts`). Le devis et le contact sont
> affichés dans la console du serveur et renvoient un succès simulé (`"demo": true`).
> Pour passer en réel, il suffit de renseigner l'URL dans `.env.local` (ou dans Vercel), puis de redémarrer.

---

## 1. Chatbot

### Requête envoyée par le site

```json
{
  "sessionId": "3f1c2a4e-8b7d-4c1a-9e2f-123456789abc",
  "message": "Je veux une application de livraison",
  "history": [
    { "role": "assistant", "content": "Bonjour ! 👋 Je suis l'assistant de Cuisine&Contenu…" },
    { "role": "user", "content": "Quels sont vos tarifs ?" },
    { "role": "assistant", "content": "Un site vitrine démarre à 1 900 €…" }
  ],
  "metadata": {
    "page": "/services/applications-mobiles",
    "locale": "fr",
    "timestamp": "2026-12-02T14:32:10.000Z"
  }
}
```

- `sessionId` : UUID v4, stable pendant toute la session du navigateur (il change avec « Nouvelle conversation »).
- `history` : les 20 derniers messages au maximum, **sans** le message courant.
- `message` : 1 000 caractères maximum (validé par Zod).

### Réponse attendue

```json
{
  "reply": "Bien sûr ! Notre écosystème comprend une **app client**, une **app livreur**…",
  "suggestions": ["Combien ça coûte ?", "Prendre rendez-vous"],
  "action": null
}
```

- `reply` : texte, Markdown simple autorisé (`**gras**`, `*italique*`, `` `code` ``, `[lien](url)`, listes `- `).
- `suggestions` : facultatif, 4 au maximum sont affichées sous forme de boutons.
- `action` : facultatif. Valeurs possibles :

| Action | Effet dans le widget |
|---|---|
| `{ "type": "open_quote" }` | Bouton « Ouvrir le configurateur de devis » → `/devis` |
| `{ "type": "open_calendly" }` | Bouton « Choisir un créneau » → `NEXT_PUBLIC_CALENDLY_URL` (ou `/contact` si vide) |
| `{ "type": "link", "url": "https://…", "label": "Voir" }` | Bouton lien. `url` en `http(s)` ou chemin interne (`/realisations`) |

**Autres formats acceptés** (pratique avec un AI Agent n8n sans post-traitement) :

- `{ "output": "texte" }`, le format par défaut du nœud **AI Agent** ;
- un tableau d'un élément : `[{ "output": "texte" }]` ;
- du texte brut.

Si la réponse ne correspond à aucun de ces formats, le visiteur voit un message d'erreur aimable avec un bouton « Réessayer ».

### Configuration pas à pas dans n8n

1. **Nœud Webhook**
   - *HTTP Method* : `POST`
   - *Path* : par exemple `cuisine-contenu-chat`
   - *Respond* : **Using 'Respond to Webhook' Node**
   - Copiez l'URL **Production** (pas l'URL de test) dans `N8N_CHAT_WEBHOOK_URL`, puis **activez** le workflow.

2. **Vérification du secret** : nœud **If** juste après le Webhook.
   - Condition : `{{ $json.headers["x-webhook-secret"] }}` *is equal to* votre secret
     (stockez-le de préférence dans une variable n8n, par exemple `{{ $vars.CC_WEBHOOK_SECRET }}`).
   - Branche **false** : nœud **Respond to Webhook** avec *Response Code* `401` et le corps `{"reply":"Non autorisé"}`.

   > Plus simple encore : dans le nœud Webhook, *Authentication* → **Header Auth**, avec
   > *Name* = `X-Webhook-Secret` et *Value* = votre secret. n8n rejette alors automatiquement les appels sans le bon secret.

3. **Nœud AI Agent** (branche **true**)
   - *Source for Prompt* : **Define below**, *Prompt* : `{{ $json.body.message }}`
   - *System Message* : décrivez l'agence, les services, les tarifs indicatifs (voir `src/data/services.ts` et `src/data/pricing.ts`), le ton (chaleureux, professionnel, en français), et demandez de proposer le configurateur `/devis` ou un rendez-vous quand c'est pertinent.
   - *Chat Model* : le modèle de votre choix.
   - *Memory* : **Simple Memory** (ou Postgres/Redis Chat Memory en production) avec
     *Session ID* → **Define below** → `{{ $('Webhook').item.json.body.sessionId }}`.
     La mémoire est ainsi propre à chaque visiteur. Le champ `history` envoyé par le site peut servir de secours si vous n'utilisez pas de mémoire.
   - Facultatif : ajoutez des outils (recherche dans une base de connaissances, création de lead…).

4. **Nœud Respond to Webhook**
   - *Respond With* : **JSON**
   - *Response Body* :
     ```
     {{ JSON.stringify({ reply: $json.output, suggestions: [], action: null }) }}
     ```
   - Pour proposer des actions, demandez à l'agent une sortie structurée (*Require Specific Output Format* + *Structured Output Parser*) avec le schéma `{ reply, suggestions, action }`, puis renvoyez `{{ JSON.stringify($json.output) }}`.

5. **Tester** : renseignez l'URL dans `.env.local`, relancez `npm run dev` et posez une question dans le widget.
   Les erreurs côté serveur sont journalisées sous la forme `[api/chat] erreur n8n : …`.

---

## 2. Demandes de devis (`N8N_QUOTE_WEBHOOK_URL`)

Envoyé quand le visiteur clique sur **« Envoyer ma demande »** à la dernière étape du configurateur.
Les prix sont **recalculés côté serveur** avec `src/lib/quote-calculator.ts` : les montants envoyés par le navigateur ne sont jamais utilisés tels quels.

### Exemple de payload

```json
{
  "type": "quote",
  "quoteNumber": "CC-2026-0042",
  "createdAt": "2026-12-02T14:40:00.000Z",
  "source": { "page": "/devis", "site": "https://www.cuisine-et-contenu.fr/" },
  "contact": {
    "name": "Marco Rossi",
    "business": "Pizzeria Fratelli",
    "email": "marco@example.com",
    "phone": "06 12 34 56 78",
    "preferredContact": "phone",
    "callbackSlot": "morning",
    "message": "Mon besoin : site + Instagram",
    "consent": true,
    "preferredContactLabel": "Téléphone",
    "callbackSlotLabel": "Matin (9h – 11h)"
  },
  "selection": {
    "establishment": {
      "type": "pizzeria", "locations": 1, "covers": 40, "city": "Lyon",
      "hasWebsite": false, "websiteUrl": "", "hasSocial": true, "socialUrl": "instagram.com/fratelli",
      "goals": ["commandes"]
    },
    "website": { "mode": "creation", "kind": "vitrine", "pages": 5, "options": [], "languages": 1 },
    "apps": { "apps": [], "platforms": ["ios"], "multiRestaurant": false, "restaurantCount": 2, "features": [] },
    "social": {
      "accountCreation": [], "management": true, "postsPerMonth": 8, "videosPerMonth": 0,
      "storiesPerWeek": 0, "shootingHalfDays": 0, "videoEditing": false,
      "community": false, "ads": false, "adBudget": 0
    },
    "seo": { "audit": false, "local": false, "gbp": false, "articlesPerMonth": 0, "reporting": false, "maintenance": false },
    "planning": { "launchDate": "", "urgency": "standard", "budget": "2to5k", "commitment": "none" }
  },
  "summary": {
    "establishment": "Pizzeria · Lyon · 1 établissement(s) · 40 couverts",
    "goals": ["Plus de commandes en ligne"],
    "website": "Création d'un nouveau site · Site vitrine",
    "apps": [],
    "appFeatures": [],
    "urgency": "Standard",
    "budget": "2 000 – 5 000 €",
    "commitment": "Sans engagement",
    "delay": "3 à 5 semaines"
  },
  "calculation": {
    "lines": [
      { "id": "web-base", "category": "Site web", "label": "Site vitrine (création)", "quantity": 1, "unitPrice": 1900, "subtotal": 1900, "recurrence": "once", "detail": "5 pages incluses" },
      { "id": "social-management", "category": "Réseaux sociaux", "label": "Gestion mensuelle (stratégie, planification, reporting)", "quantity": 1, "unitPrice": 190, "subtotal": 190, "recurrence": "monthly" },
      { "id": "social-posts", "category": "Réseaux sociaux", "label": "Posts / carrousels par mois", "quantity": 8, "unitPrice": 35, "subtotal": 280, "recurrence": "monthly" },
      { "id": "bundle-web-social", "category": "Remises & majorations", "label": "Pack site + réseaux sociaux (-10 % sur le site)", "quantity": 1, "unitPrice": -190, "subtotal": -190, "recurrence": "once" }
    ],
    "oneTime": { "subtotal": 1900, "adjustments": -190, "total": 1710, "min": 1540, "max": 1970 },
    "monthly": { "subtotal": 470, "adjustments": 0, "total": 470, "min": 420, "max": 540 },
    "firstYear": 7350,
    "delay": { "minWeeks": 3, "maxWeeks": 5 },
    "adBudgetMonthly": 0,
    "isEmpty": false
  }
}
```

- Montants en **euros HT**. `recurrence` vaut `once` (création) ou `monthly` (abonnement).
- `summary` contient des libellés lisibles, prêts à mettre dans un email ou un CRM.
- Réponse attendue : n'importe quel code **2xx** (le corps est ignoré). Le numéro de devis est fourni par le site.

**Workflow suggéré** : Webhook (Header Auth) → email de confirmation au prospect → notification à l'équipe (Slack ou email) → création du lead dans le CRM ou dans Google Sheets → Respond to Webhook (`200`).

---

## 3. Formulaire de contact (`N8N_CONTACT_WEBHOOK_URL`)

### Exemple de payload

```json
{
  "type": "contact",
  "createdAt": "2026-12-02T14:45:00.000Z",
  "source": { "page": "/contact", "site": "https://www.cuisine-et-contenu.fr/" },
  "name": "Claire Dupont",
  "business": "Brasserie Le Comptoir",
  "email": "claire@example.com",
  "phone": "06 98 76 54 32",
  "subject": "rdv",
  "message": "Bonjour, j'aimerais refaire le site de ma brasserie.",
  "consent": true,
  "subjectLabel": "Prendre rendez-vous"
}
```

`subject` peut valoir `projet`, `devis`, `rdv` ou `autre`. Réponse attendue : n'importe quel code **2xx**.

---

## Sécurité et anti-spam (côté site)

- **Validation Zod** de toutes les entrées (`src/lib/schemas.ts`).
- **Limitation de débit** par IP (`src/lib/rate-limit.ts`) : chat 20 requêtes/min, devis et contact 5 requêtes / 10 min.
  Elle est stockée en mémoire : avec plusieurs instances serverless très sollicitées, remplacez-la par Upstash Redis.
- **Honeypot** (champ caché `website`) sur le devis et le contact : s'il est rempli, le site renvoie un faux succès et n'appelle pas n8n.
- **Secret partagé** `X-Webhook-Secret` à vérifier dans chaque workflow.
- Les liens renvoyés par n8n (`action.link`) sont limités à `http(s)` ou aux chemins internes.
