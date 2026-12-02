/**
 * Limitation de débit simple, en mémoire, par clé (IP + route).
 * Suffisant pour freiner le spam sur un site vitrine. En production multi-instances
 * (plusieurs serveurs / serverless très sollicité), remplacez-la par un stockage partagé
 * (ex. Upstash Redis) : l'interface `rateLimit()` peut rester la même.
 */
interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
let lastCleanup = Date.now();

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitResult {
  // Nettoyage périodique pour éviter que la Map ne grossisse indéfiniment
  if (now - lastCleanup > 60_000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
    lastCleanup = now;
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }
  if (bucket.count >= limit) {
    return { ok: false, remaining: 0, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count, retryAfterSeconds: 0 };
}

/** Récupère l'IP du client derrière un proxy (Vercel, Nginx…). */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headers.get("x-real-ip") ?? "unknown";
}

/** Réservé aux tests. */
export function __resetRateLimit() {
  buckets.clear();
}
