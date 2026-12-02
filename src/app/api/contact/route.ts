import { NextResponse } from "next/server";
import { checkRateLimit, firstZodMessage, jsonError, readJson } from "@/lib/api";
import { getWebhookUrl, postToN8n } from "@/lib/n8n-client";
import { contactRequestSchema } from "@/lib/schemas";
import { absoluteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const subjects = {
  projet: "Un nouveau projet",
  devis: "Une question sur un devis",
  rdv: "Prendre rendez-vous",
  autre: "Autre demande",
} as const;

/** POST /api/contact — formulaire de contact → webhook n8n. */
export async function POST(request: Request) {
  const limited = checkRateLimit(request, "contact", 5, 10 * 60_000);
  if (limited) return limited;

  const parsed = contactRequestSchema.safeParse(await readJson(request));
  if (!parsed.success) return jsonError(firstZodMessage(parsed.error), 400);

  const { website: honeypot, ...data } = parsed.data;
  if (honeypot) return NextResponse.json({ ok: true });

  const payload = {
    type: "contact" as const,
    createdAt: new Date().toISOString(),
    source: { page: "/contact", site: absoluteUrl("/") },
    ...data,
    subjectLabel: subjects[data.subject],
  };

  if (!getWebhookUrl("contact")) {
    console.info(
      "[api/contact] MODE DÉMO — N8N_CONTACT_WEBHOOK_URL vide. Message reçu :",
      JSON.stringify(payload, null, 2),
    );
    return NextResponse.json({ ok: true, demo: true });
  }

  try {
    await postToN8n("contact", payload, { timeoutMs: 15_000 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/contact] erreur n8n :", err instanceof Error ? err.message : err);
    return jsonError(
      "Votre message n'a pas pu être envoyé. Réessayez, ou écrivez-nous directement par email.",
      502,
    );
  }
}
