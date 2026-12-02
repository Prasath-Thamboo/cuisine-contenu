import type { QuoteCategory, QuoteLine } from "@/lib/quote-calculator";
import { formatEUR } from "@/lib/utils";

const categoryOrder: QuoteCategory[] = [
  "Site web",
  "Applications",
  "Réseaux sociaux",
  "SEO & performances",
  "Remises & majorations",
];

/** Regroupe les lignes du devis par catégorie, dans un ordre fixe. */
export function groupLines(lines: QuoteLine[]) {
  return categoryOrder
    .map((category) => ({ category, lines: lines.filter((l) => l.category === category) }))
    .filter((g) => g.lines.length > 0);
}

export function priceLabel(line: QuoteLine): string {
  if (line.subtotal === 0 && line.detail === "Inclus") return "Inclus";
  return `${formatEUR(line.subtotal)}${line.recurrence === "monthly" ? " /mois" : ""}`;
}
