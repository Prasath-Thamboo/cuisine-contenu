"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp, Info, Timer, X } from "lucide-react";
import { useEffect, useState } from "react";
import { formatDelay, type QuoteResult } from "@/lib/quote-calculator";
import { cn, formatEUR } from "@/lib/utils";
import { groupLines, priceLabel } from "./quote-utils";

function SummaryContent({ result }: { result: QuoteResult }) {
  const groups = groupLines(result.lines);
  return (
    <div className="flex flex-col gap-5">
      {result.isEmpty ? (
        <p className="rounded-2xl bg-white/60 p-4 text-sm text-ink-soft">
          Vos choix apparaîtront ici, avec le prix de chaque ligne, au fur et à mesure.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {groups.map((g) => (
            <div key={g.category}>
              <p className="eyebrow mb-1.5 text-[10px] text-ink-soft">{g.category}</p>
              <ul className="flex flex-col gap-1.5">
                <AnimatePresence initial={false}>
                  {g.lines.map((l) => (
                    <motion.li
                      key={l.id}
                      layout
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="flex items-start justify-between gap-3 text-sm"
                    >
                      <span className="text-ink">
                        {l.label}
                        {l.quantity > 1 ? (
                          <span className="text-ink-soft"> × {l.quantity}</span>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 font-semibold tabular-nums",
                          l.subtotal < 0 ? "rounded-full bg-accent/50 px-2 text-ink" : "text-ink",
                        )}
                      >
                        {priceLabel(l)}
                      </span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-ink p-4 text-white">
          <p className="text-xs text-white/75">Création (unique)</p>
          <p className="text-2xl font-bold tabular-nums" aria-live="polite">
            {formatEUR(result.oneTime.total)}
          </p>
          {result.oneTime.total > 0 ? (
            <p className="mt-0.5 text-[11px] text-white/70">
              {formatEUR(result.oneTime.min)} – {formatEUR(result.oneTime.max)}
            </p>
          ) : null}
        </div>
        <div className="rounded-2xl bg-white p-4 text-ink">
          <p className="text-xs text-ink-soft">Mensuel</p>
          <p className="text-2xl font-bold tabular-nums" aria-live="polite">
            {formatEUR(result.monthly.total)}
          </p>
          {result.monthly.total > 0 ? (
            <p className="mt-0.5 text-[11px] text-ink-soft">
              {formatEUR(result.monthly.min)} – {formatEUR(result.monthly.max)}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <div className="flex items-center justify-between rounded-2xl bg-white/60 px-4 py-2.5">
          <span className="text-ink-soft">Première année</span>
          <span className="font-bold tabular-nums text-ink">{formatEUR(result.firstYear)}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-white/60 px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-ink-soft">
            <Timer className="h-4 w-4" aria-hidden /> Délai estimé
          </span>
          <span className="font-bold text-ink">{formatDelay(result.delay)}</span>
        </div>
        {result.adBudgetMonthly > 0 ? (
          <p className="px-1 text-xs text-ink-soft">
            + budget publicitaire de {formatEUR(result.adBudgetMonthly)} / mois, payé directement
            aux plateformes.
          </p>
        ) : null}
      </div>

      <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        Estimation indicative en € HT, devis définitif après échange.
      </p>
    </div>
  );
}

/** Panneau récapitulatif : collant à droite (desktop) / tiroir en bas (mobile). */
export function QuoteSummary({ result }: { result: QuoteResult }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Desktop */}
      <aside aria-label="Récapitulatif du devis" className="hidden lg:block">
        <div className="glass-strong scrollbar-thin sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-4xl p-6">
          <h2 className="mb-4 text-lg font-bold text-ink">Votre estimation</h2>
          <SummaryContent result={result} />
        </div>
      </aside>

      {/* Mobile : barre résumée + tiroir */}
      <div className="fixed inset-x-3 bottom-[5.25rem] z-30 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="quote-drawer"
          className="glass-strong flex w-full items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 shadow-glass-lg"
        >
          <span className="flex flex-col items-start text-left">
            <span className="text-[11px] text-ink-soft">Création · Mensuel</span>
            <span className="text-sm font-bold tabular-nums text-ink">
              {formatEUR(result.oneTime.total)} · {formatEUR(result.monthly.total)}/mois
            </span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white">
            Détail <ChevronUp className="h-4 w-4" aria-hidden />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              key="drawer"
              id="quote-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Récapitulatif du devis"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="glass-strong fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-4xl p-6 pb-10 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-ink">Votre estimation</h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fermer le récapitulatif"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-surface"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <SummaryContent result={result} />
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
