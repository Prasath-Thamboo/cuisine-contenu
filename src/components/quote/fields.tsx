"use client";

import { Check, Minus, Plus } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Controller, useFormContext, type FieldPath } from "react-hook-form";
import { FieldError } from "@/components/ui/Input";
import { formatEUR, cn } from "@/lib/utils";
import type { QuoteFormData } from "@/lib/schemas";

type QPath = FieldPath<QuoteFormData>;

/** Lit un message d'erreur imbriqué (ex. "website.pages") dans l'objet errors de RHF. */
export function useFieldError(name: QPath): string | undefined {
  const {
    formState: { errors },
  } = useFormContext<QuoteFormData>();
  let node: unknown = errors;
  for (const key of name.split(".")) {
    if (node && typeof node === "object" && key in node)
      node = (node as Record<string, unknown>)[key];
    else return undefined;
  }
  if (node && typeof node === "object" && "message" in node) {
    const msg = (node as { message?: unknown }).message;
    return typeof msg === "string" ? msg : undefined;
  }
  return undefined;
}

export function StepTitle({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h2 className="font-serif text-3xl font-medium text-ink sm:text-4xl">{title}</h2>
      {description ? <p className="mt-2 text-ink-soft">{description}</p> : null}
    </div>
  );
}

export function FieldGroup({
  legend,
  hint,
  children,
  error,
  required,
}: {
  legend: string;
  hint?: string;
  children: ReactNode;
  error?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="mb-1 text-sm font-semibold text-ink">
        {legend}
        {required ? (
          <span className="ml-0.5 text-ink-soft" aria-hidden>
            *
          </span>
        ) : null}
        {hint ? (
          <span className="mt-0.5 block text-xs font-normal text-ink-soft">{hint}</span>
        ) : null}
      </legend>
      {children}
      <FieldError id={`${id}-err`} message={error} />
    </fieldset>
  );
}

interface Choice {
  value: string;
  label: string;
  description?: string;
  price?: string;
  badge?: string;
}

/** Choix unique sous forme de cartes (boutons radio accessibles). */
export function ChoiceCards({
  name,
  legend,
  choices,
  columns = 3,
  required,
  hint,
}: {
  name: QPath;
  legend: string;
  choices: readonly Choice[];
  columns?: 2 | 3 | 4;
  required?: boolean;
  hint?: string;
}) {
  const { control } = useFormContext<QuoteFormData>();
  const error = useFieldError(name);
  const groupName = useId();
  return (
    <FieldGroup legend={legend} error={error} required={required} hint={hint}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <div
            role="radiogroup"
            className={cn(
              "grid gap-2.5 sm:grid-cols-2",
              columns === 3 && "lg:grid-cols-3",
              columns === 4 && "lg:grid-cols-4",
            )}
          >
            {choices.map((c) => {
              const checked = field.value === c.value;
              return (
                <label
                  key={c.value}
                  className={cn(
                    "relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-all focus-within:ring-2 focus-within:ring-ink focus-within:ring-offset-2",
                    checked
                      ? "border-ink bg-ink text-white shadow-glass-sm"
                      : "border-white/80 bg-white/70 text-ink hover:bg-white",
                  )}
                >
                  <input
                    type="radio"
                    name={groupName}
                    value={c.value}
                    checked={checked}
                    onChange={() => field.onChange(c.value)}
                    onBlur={field.onBlur}
                    className="sr-only"
                  />
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold">{c.label}</span>
                    {c.badge ? (
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                          checked ? "bg-accent text-ink" : "bg-accent/50 text-ink",
                        )}
                      >
                        {c.badge}
                      </span>
                    ) : null}
                  </span>
                  {c.description ? (
                    <span
                      className={cn("mt-1 text-xs", checked ? "text-white/80" : "text-ink-soft")}
                    >
                      {c.description}
                    </span>
                  ) : null}
                  {c.price ? (
                    <span
                      className={cn(
                        "mt-2 text-xs font-semibold",
                        checked ? "text-accent" : "text-ink",
                      )}
                    >
                      {c.price}
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        )}
      />
    </FieldGroup>
  );
}

/** Choix multiples sous forme de puces / cartes cochables. */
export function CheckboxChips({
  name,
  legend,
  choices,
  hint,
  required,
  variant = "chip",
}: {
  name: QPath;
  legend: string;
  choices: readonly Choice[];
  hint?: string;
  required?: boolean;
  variant?: "chip" | "card";
}) {
  const { control } = useFormContext<QuoteFormData>();
  const error = useFieldError(name);
  return (
    <FieldGroup legend={legend} hint={hint} error={error} required={required}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          const value: string[] = Array.isArray(field.value) ? (field.value as string[]) : [];
          const toggle = (v: string) =>
            field.onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
          return (
            <div
              className={cn(
                variant === "chip"
                  ? "flex flex-wrap gap-2"
                  : "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {choices.map((c) => {
                const checked = value.includes(c.value);
                return (
                  <label
                    key={c.value}
                    className={cn(
                      "flex cursor-pointer items-start gap-2.5 border transition-all focus-within:ring-2 focus-within:ring-ink focus-within:ring-offset-2",
                      variant === "chip" ? "rounded-full px-4 py-2.5" : "rounded-2xl p-4",
                      checked
                        ? "border-ink bg-ink text-white"
                        : "border-white/80 bg-white/70 text-ink hover:bg-white",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(c.value)}
                      onBlur={field.onBlur}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                        checked ? "border-accent bg-accent text-ink" : "border-ink/30 bg-white",
                      )}
                    >
                      {checked ? <Check className="h-3 w-3" /> : null}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-semibold">
                        {c.label}
                        {c.badge ? (
                          <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-ink">
                            {c.badge}
                          </span>
                        ) : null}
                      </span>
                      {c.description ? (
                        <span
                          className={cn("text-xs", checked ? "text-white/80" : "text-ink-soft")}
                        >
                          {c.description}
                        </span>
                      ) : null}
                      {c.price ? (
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            checked ? "text-accent" : "text-ink-soft",
                          )}
                        >
                          {c.price}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>
          );
        }}
      />
    </FieldGroup>
  );
}

/** Interrupteur on/off (case à cocher stylée). */
export function Toggle({
  name,
  label,
  description,
  price,
}: {
  name: QPath;
  label: string;
  description?: string;
  price?: string;
}) {
  const { control } = useFormContext<QuoteFormData>();
  const id = useId();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const checked = field.value === true;
        return (
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl border p-4 transition-colors",
              checked ? "border-ink/40 bg-white" : "border-white/80 bg-white/60",
            )}
          >
            <label htmlFor={id} className="flex min-w-0 cursor-pointer flex-col">
              <span className="text-sm font-semibold text-ink">{label}</span>
              {description ? <span className="text-xs text-ink-soft">{description}</span> : null}
              {price ? (
                <span className="mt-0.5 text-xs font-semibold text-ink">{price}</span>
              ) : null}
            </label>
            <button
              id={id}
              type="button"
              role="switch"
              aria-checked={checked}
              onClick={() => field.onChange(!checked)}
              onBlur={field.onBlur}
              className={cn(
                "relative h-7 w-12 shrink-0 rounded-full transition-colors",
                checked ? "bg-ink" : "bg-ink/20",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all",
                  checked ? "left-6 bg-accent" : "left-1",
                )}
              />
            </button>
          </div>
        );
      }}
    />
  );
}

/** Champ numérique avec boutons - / +. */
export function NumberStepper({
  name,
  label,
  min = 0,
  max = 100,
  step = 1,
  suffix,
  hint,
  unitPrice,
}: {
  name: QPath;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  unitPrice?: number;
}) {
  const { control } = useFormContext<QuoteFormData>();
  const error = useFieldError(name);
  const id = useId();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const value =
          typeof field.value === "number" && Number.isFinite(field.value) ? field.value : min;
        const set = (v: number) => field.onChange(Math.min(max, Math.max(min, v)));
        return (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-semibold text-ink">
              {label}
            </label>
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-full border border-white/80 bg-white/80 p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => set(value - step)}
                  disabled={value <= min}
                  aria-label={`Diminuer : ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-surface disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
                <input
                  id={id}
                  type="number"
                  inputMode="numeric"
                  min={min}
                  max={max}
                  step={step}
                  value={value}
                  onChange={(e) => {
                    const n = e.target.valueAsNumber;
                    field.onChange(Number.isFinite(n) ? n : min);
                  }}
                  onBlur={(e) => {
                    set(
                      Number.isFinite(e.target.valueAsNumber)
                        ? Math.round(e.target.valueAsNumber)
                        : min,
                    );
                    field.onBlur();
                  }}
                  aria-invalid={error ? true : undefined}
                  className="w-16 bg-transparent text-center text-base font-bold text-ink [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => set(value + step)}
                  disabled={value >= max}
                  aria-label={`Augmenter : ${label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition hover:bg-surface disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" aria-hidden />
                </button>
              </div>
              {suffix ? <span className="text-sm text-ink-soft">{suffix}</span> : null}
            </div>
            {hint && !error ? <p className="text-xs text-ink-soft">{hint}</p> : null}
            {unitPrice !== undefined ? (
              <p className="text-xs text-ink-soft">{formatEUR(unitPrice)} l&apos;unité</p>
            ) : null}
            <FieldError message={error} />
          </div>
        );
      }}
    />
  );
}
