/** Concatène des classes CSS en ignorant les valeurs falsy. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const eurFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** Formate un montant en euros, sans décimales (ex. « 1 290 € »). */
export function formatEUR(value: number): string {
  return eurFormatter.format(Math.round(value));
}

export function formatDateFR(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(date);
}

/** Lecture JSON sûre depuis un Storage (localStorage / sessionStorage). */
export function safeStorageGet<T>(storage: "local" | "session", key: string): T | null {
  try {
    const s = storage === "local" ? window.localStorage : window.sessionStorage;
    const raw = s.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function safeStorageSet(storage: "local" | "session", key: string, value: unknown): void {
  try {
    const s = storage === "local" ? window.localStorage : window.sessionStorage;
    s.setItem(key, JSON.stringify(value));
  } catch {
    /* stockage indisponible (navigation privée, quota) : on ignore */
  }
}

export function safeStorageRemove(storage: "local" | "session", key: string): void {
  try {
    const s = storage === "local" ? window.localStorage : window.sessionStorage;
    s.removeItem(key);
  } catch {
    /* ignore */
  }
}
