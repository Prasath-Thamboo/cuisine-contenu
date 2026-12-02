/**
 * Document PDF du devis (@react-pdf/renderer).
 * Ce module est chargé uniquement au clic sur « Télécharger mon devis en PDF ».
 */
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { QuoteResult } from "@/lib/quote-calculator";
import { formatDelay } from "@/lib/quote-calculator";
import { budgets, establishmentTypes, type QuoteFormData } from "@/lib/schemas";
import { site } from "@/lib/site";
import { groupLines } from "./quote-utils";

const C = {
  primary: "#8DB9F0",
  surface: "#E9E8F8",
  accent: "#F5B69E",
  ink: "#2F2D5F",
  inkSoft: "#4B4878",
  glass: "#F9F6FB",
};

/** Les polices standard des PDF ne gèrent pas les espaces fines insécables d'Intl : on les remplace. */
const eur = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
    .format(Math.round(n))
    .replace(/[  ]/g, " ");

const s = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 9.5,
    color: C.ink,
    fontFamily: "Helvetica",
    backgroundColor: "#FFFFFF",
  },
  band: { position: "absolute", top: 0, left: 0, right: 0, height: 8, backgroundColor: C.primary },
  bandAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 180,
    height: 8,
    backgroundColor: C.accent,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  logo: { fontSize: 20, fontFamily: "Helvetica-Bold" },
  amp: { color: C.accent, fontFamily: "Times-BoldItalic", fontSize: 22 },
  muted: { color: C.inkSoft },
  h1: { fontSize: 18, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: C.surface,
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 8,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
  },
  infoRow: { flexDirection: "row", gap: 10, marginBottom: 18 },
  infoCard: {
    flex: 1,
    backgroundColor: C.glass,
    borderRadius: 8,
    padding: 10,
    border: `1 solid ${C.surface}`,
  },
  infoLabel: {
    fontSize: 7.5,
    color: C.inkSoft,
    marginBottom: 2,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  tableHead: {
    flexDirection: "row",
    backgroundColor: C.ink,
    color: "#FFFFFF",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
  },
  catRow: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    marginTop: 6,
    backgroundColor: C.surface,
    borderRadius: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
  },
  row: {
    flexDirection: "row",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderBottom: `0.5 solid ${C.surface}`,
  },
  cLabel: { flex: 1 },
  cQty: { width: 40, textAlign: "right" },
  cUnit: { width: 70, textAlign: "right" },
  cTotal: { width: 80, textAlign: "right" },
  totals: { flexDirection: "row", gap: 10, marginTop: 18 },
  totalCard: { flex: 1, borderRadius: 8, padding: 12 },
  totalBig: { fontSize: 16, fontFamily: "Helvetica-Bold", marginTop: 2 },
  note: {
    marginTop: 18,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#FDF0EA",
    fontSize: 8.5,
    lineHeight: 1.4,
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 40,
    right: 40,
    fontSize: 7.5,
    color: C.inkSoft,
    textAlign: "center",
  },
});

export function QuotePdfDocument({
  result,
  form,
  quoteNumber,
  date,
}: {
  result: QuoteResult;
  form: QuoteFormData;
  quoteNumber: string;
  date: Date;
}) {
  const dateStr = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(date);
  const validUntil = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(
    new Date(date.getTime() + 1000 * 60 * 60 * 24 * 30),
  );
  const groups = groupLines(result.lines);

  return (
    <Document title={`Devis ${quoteNumber} — ${site.name}`} author={site.name} language="fr">
      <Page size="A4" style={s.page}>
        <View style={s.band} fixed />
        <View style={s.bandAccent} fixed />

        <View style={s.header}>
          <View>
            <Text style={s.logo}>
              Cuisine<Text style={s.amp}>&</Text>Contenu
            </Text>
            <Text style={[s.muted, { marginTop: 4 }]}>{site.tagline}</Text>
            <Text style={s.muted}>
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </Text>
            <Text style={s.muted}>
              {site.email} · {site.phone}
            </Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={s.badge}>ESTIMATION INDICATIVE</Text>
            <Text style={s.h1}>Devis {quoteNumber}</Text>
            <Text style={s.muted}>Émis le {dateStr}</Text>
            <Text style={s.muted}>Valable jusqu&apos;au {validUntil}</Text>
          </View>
        </View>

        <View style={s.infoRow}>
          <View style={s.infoCard}>
            <Text style={s.infoLabel}>Client</Text>
            <Text style={{ fontFamily: "Helvetica-Bold" }}>{form.contact.business || "—"}</Text>
            <Text>{form.contact.name}</Text>
            <Text style={s.muted}>{form.contact.email}</Text>
            <Text style={s.muted}>{form.contact.phone}</Text>
          </View>
          <View style={s.infoCard}>
            <Text style={s.infoLabel}>Établissement</Text>
            <Text style={{ fontFamily: "Helvetica-Bold" }}>
              {establishmentTypes[form.establishment.type] ?? "—"}
            </Text>
            <Text>
              {form.establishment.city} · {form.establishment.locations} établissement
              {form.establishment.locations > 1 ? "s" : ""}
            </Text>
            <Text style={s.muted}>{form.establishment.covers} couverts</Text>
          </View>
          <View style={s.infoCard}>
            <Text style={s.infoLabel}>Projet</Text>
            <Text style={{ fontFamily: "Helvetica-Bold" }}>
              Délai : {formatDelay(result.delay)}
            </Text>
            <Text>Budget : {budgets[form.planning.budget] ?? "—"}</Text>
            <Text style={s.muted}>
              {form.planning.urgency === "express" ? "Option express" : "Planning standard"}
              {form.planning.launchDate
                ? ` · lancement ${form.planning.launchDate.split("-").reverse().join("/")}`
                : ""}
            </Text>
          </View>
        </View>

        <View style={s.tableHead}>
          <Text style={s.cLabel}>Prestation</Text>
          <Text style={s.cQty}>Qté</Text>
          <Text style={s.cUnit}>Prix unit.</Text>
          <Text style={s.cTotal}>Sous-total</Text>
        </View>
        {groups.map((g) => (
          <View key={g.category} wrap={false}>
            <Text style={s.catRow}>{g.category}</Text>
            {g.lines.map((l) => (
              <View key={l.id} style={s.row}>
                <View style={s.cLabel}>
                  <Text>{l.label}</Text>
                  {l.detail && l.detail !== "Inclus" ? (
                    <Text style={[s.muted, { fontSize: 7.5 }]}>{l.detail}</Text>
                  ) : null}
                </View>
                <Text style={s.cQty}>{l.quantity}</Text>
                <Text style={s.cUnit}>{l.detail === "Inclus" ? "Inclus" : eur(l.unitPrice)}</Text>
                <Text style={s.cTotal}>
                  {l.detail === "Inclus"
                    ? "—"
                    : `${eur(l.subtotal)}${l.recurrence === "monthly" ? " /mois" : ""}`}
                </Text>
              </View>
            ))}
          </View>
        ))}

        <View style={s.totals} wrap={false}>
          <View style={[s.totalCard, { backgroundColor: C.ink, color: "#FFFFFF" }]}>
            <Text style={{ fontSize: 8 }}>Total création (paiement unique)</Text>
            <Text style={s.totalBig}>{eur(result.oneTime.total)} HT</Text>
            <Text style={{ fontSize: 7.5, marginTop: 2 }}>
              Fourchette : {eur(result.oneTime.min)} – {eur(result.oneTime.max)}
            </Text>
          </View>
          <View style={[s.totalCard, { backgroundColor: C.surface }]}>
            <Text style={{ fontSize: 8 }}>Total mensuel (abonnements)</Text>
            <Text style={s.totalBig}>{eur(result.monthly.total)} HT / mois</Text>
            <Text style={{ fontSize: 7.5, marginTop: 2 }}>
              Fourchette : {eur(result.monthly.min)} – {eur(result.monthly.max)}
            </Text>
          </View>
          <View style={[s.totalCard, { backgroundColor: "#FDF0EA" }]}>
            <Text style={{ fontSize: 8 }}>Première année</Text>
            <Text style={s.totalBig}>{eur(result.firstYear)} HT</Text>
            <Text style={{ fontSize: 7.5, marginTop: 2 }}>Création + 12 mois</Text>
          </View>
        </View>

        <View style={s.note} wrap={false}>
          <Text style={{ fontFamily: "Helvetica-Bold", marginBottom: 2 }}>
            Estimation indicative, devis définitif après échange.
          </Text>
          <Text>
            Montants exprimés en euros hors taxes. Cette estimation est générée automatiquement à
            partir de vos réponses et ne constitue pas une offre contractuelle. Elle sera affinée
            lors d&apos;un échange avec notre équipe.
            {result.adBudgetMonthly > 0
              ? ` Budget publicitaire indicatif de ${eur(result.adBudgetMonthly)} / mois, payé directement aux plateformes, non inclus.`
              : ""}
          </Text>
        </View>

        <Text
          style={s.footer}
          fixed
          render={({ pageNumber, totalPages }) =>
            `${site.legal.company} · SIRET ${site.legal.siret} · ${site.url.replace(/^https?:\/\//, "")} — Page ${pageNumber}/${totalPages}`
          }
        />
      </Page>
    </Document>
  );
}
