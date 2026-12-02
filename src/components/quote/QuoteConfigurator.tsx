"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FormProvider,
  useForm,
  useWatch,
  type DefaultValues,
  type FieldPath,
} from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { calculateQuote, generateQuoteNumber } from "@/lib/quote-calculator";
import { defaultQuoteForm, quoteFormSchema, type QuoteFormData } from "@/lib/schemas";
import { safeStorageGet, safeStorageRemove, safeStorageSet } from "@/lib/utils";
import { QuoteRecap, type SendState } from "./QuoteRecap";
import { QuoteSummary } from "./QuoteSummary";
import {
  StepApps,
  StepContact,
  StepEstablishment,
  StepPlanning,
  StepSeo,
  StepSocial,
  StepWebsite,
} from "./steps";

const STORAGE_KEY = "cc-quote-draft-v1";

const steps = [
  { id: "etablissement", label: "Établissement", fields: ["establishment"] },
  { id: "site", label: "Site web", fields: ["website"] },
  { id: "apps", label: "Applications", fields: ["apps"] },
  { id: "reseaux", label: "Réseaux sociaux", fields: ["social"] },
  { id: "seo", label: "SEO", fields: ["seo"] },
  { id: "planning", label: "Calendrier & budget", fields: ["planning"] },
  { id: "coordonnees", label: "Coordonnées", fields: ["contact"] },
  { id: "recap", label: "Récapitulatif", fields: [] },
] as const satisfies ReadonlyArray<{
  id: string;
  label: string;
  fields: ReadonlyArray<FieldPath<QuoteFormData>>;
}>;

const PLANNING_STEP = 5;

interface Draft {
  values: DefaultValues<QuoteFormData>;
  step: number;
  maxReached: number;
  quoteNumber: string;
  savedAt: string;
}

export function QuoteConfigurator() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [restored, setRestored] = useState(false);
  const [quoteNumber, setQuoteNumber] = useState("CC-0000-0000");
  const [emptyError, setEmptyError] = useState<string>();
  const [sendState, setSendState] = useState<SendState>({ status: "idle" });
  const honeypotRef = useRef<HTMLInputElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const methods = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: defaultQuoteForm as DefaultValues<QuoteFormData>,
    mode: "onTouched",
    shouldUnregister: false,
  });
  const { control, trigger, reset, getValues, handleSubmit } = methods;

  /* Restauration du brouillon (localStorage) + pré-remplissage depuis ?besoin= */
  useEffect(() => {
    const draft = safeStorageGet<Draft>("local", STORAGE_KEY);
    const besoin = searchParams.get("besoin")?.slice(0, 300);
    if (draft?.values) {
      reset({ ...(defaultQuoteForm as DefaultValues<QuoteFormData>), ...draft.values });
      const last = steps.length - 1;
      setStep(Math.min(Math.max(0, draft.step ?? 0), last));
      setMaxReached(Math.min(Math.max(0, draft.maxReached ?? 0), last));
      setQuoteNumber(draft.quoteNumber || generateQuoteNumber());
      setRestored(true);
    } else {
      setQuoteNumber(generateQuoteNumber());
    }
    if (besoin && !getValues("contact.message")) {
      methods.setValue("contact.message", `Mon besoin : ${besoin}`);
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement au montage
  }, []);

  /* Calcul en temps réel */
  const values = useWatch({ control });
  const result = useMemo(() => calculateQuote(values), [values]);

  /* Sauvegarde automatique (légèrement différée) */
  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      const draft: Draft = {
        values,
        step,
        maxReached,
        quoteNumber,
        savedAt: new Date().toISOString(),
      };
      safeStorageSet("local", STORAGE_KEY, draft);
    }, 400);
    return () => clearTimeout(t);
  }, [values, step, maxReached, quoteNumber, hydrated]);

  const goTo = useCallback((index: number) => {
    setStep(index);
    setEmptyError(undefined);
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }, []);

  const next = async () => {
    const current = steps[step];
    if (!current) return;
    const valid =
      current.fields.length === 0
        ? true
        : await trigger([...current.fields], { shouldFocus: true });
    if (!valid) return;
    if (step === PLANNING_STEP && result.isEmpty) {
      setEmptyError(
        "Sélectionnez au moins une prestation (site web, application, réseaux sociaux ou SEO) pour obtenir une estimation.",
      );
      return;
    }
    const target = Math.min(step + 1, steps.length - 1);
    setMaxReached((m) => Math.max(m, target));
    goTo(target);
  };

  const prev = () => goTo(Math.max(0, step - 1));

  const restart = () => {
    safeStorageRemove("local", STORAGE_KEY);
    reset(defaultQuoteForm as DefaultValues<QuoteFormData>);
    setQuoteNumber(generateQuoteNumber());
    setMaxReached(0);
    setRestored(false);
    setSendState({ status: "idle" });
    goTo(0);
  };

  const send = handleSubmit(
    async (form) => {
      setSendState({ status: "sending" });
      try {
        const res = await fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            form,
            quoteNumber,
            website: honeypotRef.current?.value ?? "",
            page: window.location.pathname,
          }),
        });
        const data: unknown = await res.json().catch(() => null);
        if (!res.ok || !data || typeof data !== "object" || !("quoteNumber" in data)) {
          const message =
            data && typeof data === "object" && "error" in data && typeof data.error === "string"
              ? data.error
              : "L'envoi a échoué. Vérifiez votre connexion et réessayez.";
          setSendState({ status: "error", message });
          return;
        }
        const payload = data as { quoteNumber: string; demo?: boolean };
        setQuoteNumber(payload.quoteNumber);
        setSendState({
          status: "sent",
          quoteNumber: payload.quoteNumber,
          demo: Boolean(payload.demo),
        });
      } catch {
        setSendState({
          status: "error",
          message: "L'envoi a échoué. Vérifiez votre connexion et réessayez.",
        });
      }
    },
    () => {
      setSendState({
        status: "error",
        message:
          "Certaines informations sont incomplètes. Revenez aux étapes précédentes pour les corriger.",
      });
    },
  );

  const isLast = step === steps.length - 1;

  return (
    <FormProvider {...methods}>
      <div ref={topRef} className="scroll-mt-28" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="glass rounded-4xl p-5 sm:p-6">
            <Stepper steps={steps} current={step} maxReached={maxReached} onSelect={goTo} />
            {restored ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-primary/25 px-4 py-2.5 text-sm text-ink">
                <span>Nous avons retrouvé votre devis en cours : reprenez où vous en étiez.</span>
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Recommencer
                </button>
              </div>
            ) : null}
          </div>

          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!isLast) void next();
            }}
            className="glass-strong rounded-4xl p-6 sm:p-10"
            aria-live="polite"
          >
            {/* Honeypot anti-spam : invisible pour les humains */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Ne pas remplir
                <input
                  ref={honeypotRef}
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && <StepEstablishment />}
                {step === 1 && <StepWebsite />}
                {step === 2 && <StepApps />}
                {step === 3 && <StepSocial />}
                {step === 4 && <StepSeo />}
                {step === 5 && <StepPlanning emptyError={emptyError} />}
                {step === 6 && <StepContact />}
                {step === 7 && (
                  <QuoteRecap
                    result={result}
                    getForm={() => getValues()}
                    quoteNumber={quoteNumber}
                    sendState={sendState}
                    onSend={() => void send()}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
              <Button
                variant="ghost"
                onClick={prev}
                disabled={step === 0}
                className={step === 0 ? "invisible" : ""}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden /> Précédent
              </Button>
              {!isLast ? (
                <Button type="submit" size="lg">
                  {step === steps.length - 2 ? "Voir mon récapitulatif" : "Continuer"}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
              ) : (
                <Button variant="ghost" onClick={restart}>
                  <RotateCcw className="h-4 w-4" aria-hidden /> Nouveau devis
                </Button>
              )}
            </div>
          </form>
          <p className="px-2 text-center text-xs text-ink-soft lg:hidden">
            Vos réponses sont sauvegardées automatiquement sur cet appareil.
          </p>
        </div>

        <QuoteSummary result={result} />
      </div>
      <div className="h-24 lg:hidden" aria-hidden />
    </FormProvider>
  );
}
