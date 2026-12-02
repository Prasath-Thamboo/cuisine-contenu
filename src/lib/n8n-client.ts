import "server-only";

/**
 * Client des webhooks n8n — utilisé UNIQUEMENT côté serveur (routes /api/*).
 * Le navigateur n'appelle jamais n8n directement : les URL et le secret restent cachés.
 */

export type WebhookKind = "chat" | "quote" | "contact";

const envKeys: Record<WebhookKind, string> = {
  chat: "N8N_CHAT_WEBHOOK_URL",
  quote: "N8N_QUOTE_WEBHOOK_URL",
  contact: "N8N_CONTACT_WEBHOOK_URL",
};

/** URL du webhook, ou null si non configurée (→ mode démo). */
export function getWebhookUrl(kind: WebhookKind): string | null {
  const value = process.env[envKeys[kind]]?.trim();
  return value ? value : null;
}

export class N8nError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "N8nError";
  }
}

/**
 * Envoie un JSON à un webhook n8n avec l'en-tête X-Webhook-Secret et un timeout.
 * Renvoie le corps de la réponse (JSON si possible, sinon texte brut).
 */
export async function postToN8n(
  kind: WebhookKind,
  payload: unknown,
  { timeoutMs = 30_000 }: { timeoutMs?: number } = {},
): Promise<unknown> {
  const url = getWebhookUrl(kind);
  if (!url) throw new N8nError(`Webhook n8n « ${kind} » non configuré`);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Webhook-Secret": process.env.N8N_WEBHOOK_SECRET ?? "",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!res.ok) throw new N8nError(`n8n a répondu ${res.status}`, res.status);

    const text = await res.text();
    if (!text) return null;
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  } catch (err) {
    if (err instanceof N8nError) throw err;
    if (err instanceof Error && err.name === "AbortError")
      throw new N8nError("Délai dépassé (n8n)", 504);
    throw new N8nError(err instanceof Error ? err.message : "Erreur réseau vers n8n");
  } finally {
    clearTimeout(timer);
  }
}
