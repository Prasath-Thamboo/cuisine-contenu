"use client";

import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const fieldBase =
  "w-full rounded-2xl border border-white/80 bg-white/80 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/70 shadow-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/60 aria-[invalid=true]:border-accent aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-accent/60";

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%232F2D5F' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")";

interface FieldWrapperProps {
  label: ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  id: string;
  children: ReactNode;
  className?: string;
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-ink">
      <span aria-hidden className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
      {message}
    </p>
  );
}

export function FieldWrapper({
  label,
  error,
  hint,
  required,
  id,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-0.5 text-ink-soft" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? <p className="text-xs text-ink-soft">{hint}</p> : null}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type InputProps = ComponentPropsWithoutRef<"input"> & {
  label: ReactNode;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, required, className, wrapperClassName, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <FieldWrapper
      label={label}
      error={error}
      hint={hint}
      required={required}
      id={inputId}
      className={wrapperClassName}
    >
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        aria-required={required}
        className={cn(fieldBase, "h-12", className)}
        {...props}
      />
    </FieldWrapper>
  );
});

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  label: ReactNode;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, hint, required, className, wrapperClassName, id, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <FieldWrapper
      label={label}
      error={error}
      hint={hint}
      required={required}
      id={inputId}
      className={wrapperClassName}
    >
      <textarea
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        aria-required={required}
        className={cn(fieldBase, "min-h-32 resize-y", className)}
        {...props}
      />
    </FieldWrapper>
  );
});

type SelectProps = ComponentPropsWithoutRef<"select"> & {
  label: ReactNode;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, hint, required, className, wrapperClassName, id, options, placeholder, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <FieldWrapper
      label={label}
      error={error}
      hint={hint}
      required={required}
      id={inputId}
      className={wrapperClassName}
    >
      <select
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        aria-required={required}
        className={cn(
          fieldBase,
          "h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
          className,
        )}
        style={{ backgroundImage: chevron }}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
});
