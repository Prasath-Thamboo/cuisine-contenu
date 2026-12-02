import "server-only";
import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { getClientIp, rateLimit } from "./rate-limit";

export function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

/** Premier message d'erreur Zod lisible. */
export function firstZodMessage(error: ZodError): string {
  return error.issues[0]?.message ?? "Données invalides";
}

/** Applique la limitation de débit ; renvoie une réponse 429 si dépassée, sinon null. */
export function checkRateLimit(request: Request, route: string, limit: number, windowMs: number) {
  const ip = getClientIp(request.headers);
  const result = rateLimit(`${route}:${ip}`, limit, windowMs);
  if (result.ok) return null;
  return NextResponse.json(
    { error: "Trop de requêtes. Merci de patienter un instant avant de réessayer." },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } },
  );
}

/** Lit le corps JSON sans lever d'exception. */
export async function readJson(request: Request): Promise<unknown> {
  try {
    return (await request.json()) as unknown;
  } catch {
    return undefined;
  }
}
