"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepperStep {
  id: string;
  label: string;
}

/** Barre de progression en pilule + liste d'étapes cliquables (pour revenir en arrière). */
export function Stepper({
  steps,
  current,
  maxReached,
  onSelect,
}: {
  steps: readonly StepperStep[];
  current: number;
  maxReached: number;
  onSelect: (index: number) => void;
}) {
  const progress = ((current + 1) / steps.length) * 100;
  const currentStep = steps[current];

  return (
    <nav aria-label="Étapes du devis" className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <p className="font-semibold text-ink">
          Étape {current + 1} / {steps.length}
          {currentStep ? (
            <span className="ml-2 font-normal text-ink-soft">· {currentStep.label}</span>
          ) : null}
        </p>
        <p className="text-ink-soft">{Math.round(progress)} %</p>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-white/70 p-0.5 shadow-inner"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-label="Progression du devis"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ol className="scrollbar-thin -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {steps.map((step, i) => {
          const done = i < current;
          const reachable = i <= maxReached;
          return (
            <li key={step.id} className="shrink-0">
              <button
                type="button"
                disabled={!reachable}
                onClick={() => onSelect(i)}
                aria-current={i === current ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  i === current && "bg-ink text-white",
                  i !== current && reachable && "bg-white/70 text-ink hover:bg-white",
                  !reachable && "bg-white/30 text-ink-soft/70",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px]",
                    i === current ? "bg-white/20" : done ? "bg-accent text-ink" : "bg-surface",
                  )}
                >
                  {done ? <Check className="h-3 w-3" aria-hidden /> : i + 1}
                </span>
                {step.label}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
