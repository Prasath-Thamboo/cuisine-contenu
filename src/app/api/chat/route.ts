import { NextResponse } from "next/server";
import { checkRateLimit, firstZodMessage, jsonError, readJson } from "@/lib/api";
import { demoChatReply } from "@/lib/chat-demo";
import { getWebhookUrl, N8nError, postToN8n } from "@/lib/n8n-client";
import { chatRequestSchema, n8nChatResponseSchema, type ChatResponse } from "@/lib/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/chat — proxy entre le widget de chat et le webhook n8n.
 * Mode démo automatique si N8N_CHAT_WEBHOOK_URL est vide.
 */
export async function POST(request: Request) {
  const limited = checkRateLimit(request, "chat", 20, 60_000);
  if (limited) return limited;

  const parsed = chatRequestSchema.safeParse(await readJson(request));
  if (!parsed.success) return jsonError(firstZodMessage(parsed.error), 400);
  const body = parsed.data;

  if (!getWebhookUrl("chat")) {
    await new Promise((r) => setTimeout(r, 500)); // petite latence réaliste
    return NextResponse.json({ ...demoChatReply(body.message), demo: true });
  }

  try {
    const raw = await postToN8n("chat", body, { timeoutMs: 30_000 });
    return NextResponse.json(normalizeN8nReply(raw));
  } catch (err) {
    const status = err instanceof N8nError && err.status === 504 ? 504 : 502;
    console.error("[api/chat] erreur n8n :", err instanceof Error ? err.message : err);
    return jsonError(
      status === 504
        ? "L'assistant met trop de temps à répondre. Réessayez dans un instant."
        : "L'assistant est momentanément indisponible. Réessayez dans un instant.",
      status,
    );
  }
}

/** Accepte { reply, suggestions, action }, { output } (AI Agent n8n), un tableau d'un élément ou du texte brut. */
function normalizeN8nReply(raw: unknown): ChatResponse {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value === "string" && value.trim()) {
    return { reply: value, suggestions: [], action: null };
  }
  const parsed = n8nChatResponseSchema.safeParse(value);
  if (!parsed.success) {
    throw new N8nError("Réponse n8n dans un format inattendu");
  }
  if ("output" in parsed.data) {
    return { reply: parsed.data.output, suggestions: [], action: null };
  }
  return {
    reply: parsed.data.reply,
    suggestions: (parsed.data.suggestions ?? []).slice(0, 4),
    action: parsed.data.action ?? null,
  };
}
