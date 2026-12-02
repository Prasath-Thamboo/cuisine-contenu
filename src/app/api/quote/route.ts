import { NextResponse } from "next/server";
import { checkRateLimit, firstZodMessage, jsonError, readJson } from "@/lib/api";
import { getWebhookUrl, postToN8n } from "@/lib/n8n-client";
import { calculateQuote, formatDelay, generateQuoteNumber } from "@/lib/quote-calculator";
import {
  appFeatures,
  appKinds,
  budgets,
  callbackSlots,
  commitments,
  contactMethods,
  establishmentTypes,
  goals,
  quoteRequestSchema,
  urgencies,
  websiteKinds,
  websiteModes,
} from "@/lib/schemas";
import { absoluteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/quote — reçoit le devis complet, le valide, RECALCULE les prix côté serveur
 * (on ne fait jamais confiance aux montants envoyés par le navigateur) et le transmet à n8n.
 */
export async function POST(request: Request) {
  const limited = checkRateLimit(request, "quote", 5, 10 * 60_000);
  if (limited) return limited;

  const parsed = quoteRequestSchema.safeParse(await readJson(request));
  if (!parsed.success) return jsonError(firstZodMessage(parsed.error), 400);
  const { form, website: honeypot, page } = parsed.data;

  const quoteNumber = parsed.data.quoteNumber ?? generateQuoteNumber();

  // Honeypot rempli → robot : on simule un succès sans rien transmettre.
  if (honeypot) {
    return NextResponse.json({ ok: true, quoteNumber });
  }

  const calculation = calculateQuote(form);
  const { contact, ...selection } = form;

  const payload = {
    type: "quote" as const,
    quoteNumber,
    createdAt: new Date().toISOString(),
    source: { page: page ?? "/devis", site: absoluteUrl("/") },
    contact: {
      ...contact,
      preferredContactLabel: contactMethods[contact.preferredContact],
      callbackSlotLabel: callbackSlots[contact.callbackSlot],
    },
    selection,
    /** Libellés lisibles, pratiques pour un email ou un CRM côté n8n. */
    summary: {
      establishment: `${establishmentTypes[selection.establishment.type]} · ${selection.establishment.city} · ${selection.establishment.locations} établissement(s) · ${selection.establishment.covers} couverts`,
      goals: selection.establishment.goals.map((g) => goals[g]),
      website:
        selection.website.mode === "none"
          ? websiteModes.none
          : `${websiteModes[selection.website.mode]} · ${websiteKinds[selection.website.kind]}`,
      apps: selection.apps.apps.map((a) => appKinds[a]),
      appFeatures: selection.apps.features.map((f) => appFeatures[f]),
      urgency: urgencies[selection.planning.urgency],
      budget: budgets[selection.planning.budget],
      commitment: commitments[selection.planning.commitment],
      delay: formatDelay(calculation.delay),
    },
    calculation,
  };

  if (!getWebhookUrl("quote")) {
    console.info(
      "[api/quote] MODE DÉMO — N8N_QUOTE_WEBHOOK_URL vide. Devis reçu :",
      JSON.stringify(payload, null, 2),
    );
    return NextResponse.json({ ok: true, quoteNumber, demo: true });
  }

  try {
    await postToN8n("quote", payload, { timeoutMs: 15_000 });
    return NextResponse.json({ ok: true, quoteNumber });
  } catch (err) {
    console.error("[api/quote] erreur n8n :", err instanceof Error ? err.message : err);
    return jsonError(
      "Votre demande n'a pas pu être transmise. Réessayez, ou contactez-nous directement par téléphone.",
      502,
    );
  }
}
