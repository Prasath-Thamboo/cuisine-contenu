"use client";

import { CalendarDays, CheckCircle2, FileDown, Loader2, Send, Timer } from "lucide-react";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { formatDelay, type QuoteResult } from "@/lib/quote-calculator";
import type { QuoteFormData } from "@/lib/schemas";
import { site } from "@/lib/site";
import { formatEUR } from "@/lib/utils";
import { StepTitle } from "./fields";
import { groupLines } from "./quote-utils";

export type SendState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "sent"; quoteNumber: string; demo: boolean }
  | { status: "error"; message: string };

export function QuoteRecap({
  result,
  getForm,
  quoteNumber,
  sendState,
  onSend,
}: {
  result: QuoteResult;
  getForm: () => QuoteFormData;
  quoteNumber: string;
  sendState: SendState;
  onSend: () => void;
}) {
  const [pdfState, setPdfState] = useState<"idle" | "loading" | "error">("idle");
  const groups = groupLines(result.lines);

  const downloadPdf = async () => {
    setPdfState("loading");
    try {
      // Chargement à la demande : @react-pdf/renderer n'alourdit pas la page.
      const [{ pdf }, { QuotePdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./QuotePdf"),
      ]);
      const blob = await pdf(
        <QuotePdfDocument
          result={result}
          form={getForm()}
          quoteNumber={quoteNumber}
          date={new Date()}
        />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `devis-${quoteNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setPdfState("idle");
    } catch (err) {
      console.error("[devis] génération PDF impossible", err);
      setPdfState("error");
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <StepTitle
        title="Récapitulatif de votre devis"
        description={`Devis n° ${quoteNumber} · estimation indicative, devis définitif après échange.`}
      />

      <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/70">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <caption className="sr-only">Détail ligne par ligne de l&apos;estimation</caption>
            <thead>
              <tr className="bg-ink text-left text-white">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Prestation
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Qté
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Prix unitaire
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Sous-total
                </th>
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.category}>
                <tr className="bg-surface/80">
                  <th
                    scope="rowgroup"
                    colSpan={4}
                    className="px-4 py-2 text-left text-xs font-bold uppercase tracking-wider text-ink-soft"
                  >
                    {g.category}
                  </th>
                </tr>
                {g.lines.map((l) => {
                  const included = l.detail === "Inclus";
                  const suffix = l.recurrence === "monthly" ? " /mois" : "";
                  return (
                    <tr key={l.id} className="border-b border-ink/5 last:border-0">
                      <td className="px-4 py-3 text-ink">
                        {l.label}
                        {l.detail && !included ? (
                          <span className="block text-xs text-ink-soft">{l.detail}</span>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink">{l.quantity}</td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink-soft">
                        {included ? "Inclus" : formatEUR(l.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold tabular-nums text-ink">
                        {included ? "—" : `${formatEUR(l.subtotal)}${suffix}`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl bg-ink p-5 text-white">
          <p className="text-xs text-white/75">Création · paiement unique</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{formatEUR(result.oneTime.total)}</p>
          <p className="text-xs text-white/70">
            {formatEUR(result.oneTime.min)} – {formatEUR(result.oneTime.max)}
          </p>
        </div>
        <div className="rounded-3xl bg-white p-5 text-ink">
          <p className="text-xs text-ink-soft">Mensuel · abonnements</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{formatEUR(result.monthly.total)}</p>
          <p className="text-xs text-ink-soft">
            {formatEUR(result.monthly.min)} – {formatEUR(result.monthly.max)}
          </p>
        </div>
        <div className="rounded-3xl bg-accent/50 p-5 text-ink">
          <p className="text-xs text-ink">Première année</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{formatEUR(result.firstYear)}</p>
          <p className="flex items-center gap-1 text-xs text-ink">
            <Timer className="h-3.5 w-3.5" aria-hidden /> Délai : {formatDelay(result.delay)}
          </p>
        </div>
      </div>

      {sendState.status === "sent" ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-3xl bg-primary/30 p-5 text-ink"
        >
          <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden />
          <div>
            <p className="font-bold">Demande envoyée, merci !</p>
            <p className="text-sm">
              Votre devis n° <strong>{sendState.quoteNumber}</strong> est bien reçu. Nous vous
              recontactons sous 24 h ouvrées.
              {sendState.demo ? " (Mode démo : aucune donnée n'a été transmise.)" : ""}
            </p>
          </div>
        </div>
      ) : null}
      {sendState.status === "error" ? (
        <p role="alert" className="rounded-3xl bg-accent/40 p-4 text-sm font-semibold text-ink">
          {sendState.message}
        </p>
      ) : null}
      {pdfState === "error" ? (
        <p role="alert" className="rounded-3xl bg-accent/40 p-4 text-sm font-semibold text-ink">
          Le PDF n&apos;a pas pu être généré. Réessayez dans un instant.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          variant="secondary"
          size="lg"
          onClick={downloadPdf}
          disabled={pdfState === "loading"}
        >
          {pdfState === "loading" ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : (
            <FileDown className="h-5 w-5" aria-hidden />
          )}
          Télécharger mon devis en PDF
        </Button>
        <Button
          size="lg"
          onClick={onSend}
          disabled={sendState.status === "sending" || sendState.status === "sent"}
        >
          {sendState.status === "sending" ? (
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
          ) : (
            <Send className="h-5 w-5" aria-hidden />
          )}
          {sendState.status === "sent" ? "Demande envoyée" : "Envoyer ma demande"}
        </Button>
        {site.calendlyUrl ? (
          <ButtonLink href={site.calendlyUrl} external variant="accent" size="lg">
            <CalendarDays className="h-5 w-5" aria-hidden /> Prendre rendez-vous
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
