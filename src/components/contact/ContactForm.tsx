"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { FieldError, Input, Select, Textarea } from "@/components/ui/Input";
import { contactRequestSchema, type ContactRequest } from "@/lib/schemas";

type Status =
  | { type: "idle" }
  | { type: "sending" }
  | { type: "sent"; demo: boolean }
  | { type: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const honeypotRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactRequest>({
    resolver: zodResolver(contactRequestSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      business: "",
      email: "",
      phone: "",
      subject: "projet",
      message: "",
      consent: false,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypotRef.current?.value ?? "" }),
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) {
        const message =
          data && typeof data === "object" && "error" in data && typeof data.error === "string"
            ? data.error
            : "L'envoi a échoué. Réessayez dans un instant.";
        setStatus({ type: "error", message });
        return;
      }
      const demo = Boolean(data && typeof data === "object" && "demo" in data && data.demo);
      setStatus({ type: "sent", demo });
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "L'envoi a échoué. Vérifiez votre connexion et réessayez.",
      });
    }
  });

  if (status.type === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-3xl bg-primary/25 p-8">
        <CheckCircle2 className="h-10 w-10 text-ink" aria-hidden />
        <h2 className="text-2xl font-bold text-ink">Message bien reçu, merci !</h2>
        <p className="text-ink-soft">
          Nous vous répondons sous 24 h ouvrées.
          {status.demo ? " (Mode démo : aucune donnée n'a été transmise.)" : ""}
        </p>
        <Button variant="secondary" onClick={() => setStatus({ type: "idle" })}>
          Envoyer un autre message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Ne pas remplir
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Nom et prénom"
          required
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Établissement"
          autoComplete="organization"
          error={errors.business?.message}
          {...register("business")}
        />
        <Input
          type="email"
          label="Email"
          required
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          type="tel"
          label="Téléphone"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <Select
        label="Sujet"
        options={[
          { value: "projet", label: "Un nouveau projet" },
          { value: "devis", label: "Une question sur un devis" },
          { value: "rdv", label: "Prendre rendez-vous" },
          { value: "autre", label: "Autre demande" },
        ]}
        {...register("subject")}
      />
      <Textarea
        label="Votre message"
        required
        rows={6}
        placeholder="Parlez-nous de votre établissement et de votre projet…"
        error={errors.message?.message}
        {...register("message")}
      />
      <div>
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-white/60 p-4 text-sm text-ink">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 accent-ink"
            aria-invalid={errors.consent ? true : undefined}
            {...register("consent")}
          />
          <span>
            J&apos;accepte que mes données soient utilisées pour répondre à ma demande.{" "}
            <Link href="/confidentialite" className="font-semibold underline underline-offset-2">
              Politique de confidentialité
            </Link>{" "}
            <span aria-hidden>*</span>
          </span>
        </label>
        <div className="mt-2">
          <FieldError message={errors.consent?.message} />
        </div>
      </div>
      {status.type === "error" ? (
        <p role="alert" className="rounded-2xl bg-accent/40 p-4 text-sm font-semibold text-ink">
          {status.message}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={status.type === "sending"} className="self-start">
        {status.type === "sending" ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
        ) : (
          <Send className="h-5 w-5" aria-hidden />
        )}
        Envoyer mon message
      </Button>
    </form>
  );
}
