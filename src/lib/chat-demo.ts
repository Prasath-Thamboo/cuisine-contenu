/**
 * Réponses simulées du chatbot (mode démo), quand N8N_CHAT_WEBHOOK_URL est vide.
 * Elles s'appuient sur la FAQ (src/data/faq.ts) et quelques intentions simples.
 */
import { faq } from "@/data/faq";
import type { ChatResponse } from "./schemas";

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const defaultSuggestions = [
  "Quels sont vos tarifs ?",
  "Je veux une application de livraison",
  "Combien de temps pour un site ?",
  "Prendre rendez-vous",
];

export function demoChatReply(message: string): ChatResponse {
  const m = normalize(message);

  if (/(rendez|rdv|appel|rappel|calendly|disponib)/.test(m)) {
    return {
      reply:
        "Avec plaisir ! Choisissez un créneau de **30 minutes** avec un expert de la restauration : on fait le point sur votre établissement et vos objectifs, sans engagement.",
      suggestions: ["Quels sont vos tarifs ?", "Combien de temps pour un site ?"],
      action: { type: "open_calendly" },
    };
  }

  if (/(devis|estim|configur)/.test(m)) {
    return {
      reply:
        "Le plus simple est notre **configurateur de devis** : en 3 minutes, vous obtenez une estimation détaillée ligne par ligne, et vous pouvez la télécharger en PDF.",
      suggestions: ["Prendre rendez-vous", "Combien de temps pour un site ?"],
      action: { type: "open_quote" },
    };
  }

  if (/^(bonjour|salut|hello|bonsoir|coucou)\b/.test(m)) {
    return {
      reply:
        "Bonjour ! 👋 Je suis l'assistant de **Cuisine&Contenu**. Je peux vous renseigner sur nos services (site, applications, réseaux sociaux, SEO), nos tarifs et nos délais. Que puis-je faire pour vous ?",
      suggestions: defaultSuggestions,
      action: null,
    };
  }

  let best: { score: number; answer: string } | null = null;
  for (const entry of faq) {
    const score = entry.keywords.reduce((acc, k) => (m.includes(normalize(k)) ? acc + 1 : acc), 0);
    if (score > 0 && (!best || score > best.score)) best = { score, answer: entry.answer };
  }

  if (best) {
    const wantsQuote = /(tarif|prix|cout|combien|budget)/.test(m);
    return {
      reply: best.answer,
      suggestions: wantsQuote
        ? ["Prendre rendez-vous", "Je veux une application de livraison"]
        : ["Quels sont vos tarifs ?", "Prendre rendez-vous"],
      action: wantsQuote ? { type: "open_quote" } : null,
    };
  }

  return {
    reply:
      "Bonne question ! Je suis en **mode démo** et je ne connais pas encore la réponse. Le mieux est d'en parler directement avec notre équipe : [écrivez-nous](/contact) ou réservez un appel.",
    suggestions: defaultSuggestions,
    action: null,
  };
}
