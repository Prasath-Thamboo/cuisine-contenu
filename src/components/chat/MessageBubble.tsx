"use client";

import { ArrowRight, CalendarDays, ExternalLink, RotateCcw } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SimpleMarkdown } from "./markdown";
import type { ChatMessage } from "./types";

const timeFormatter = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });

function ActionButton({ message, onNavigate }: { message: ChatMessage; onNavigate: () => void }) {
  const action = message.action;
  if (!action) return null;
  const cls =
    "mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/90";

  if (action.type === "open_quote") {
    return (
      <Link href="/devis" className={cls} onClick={onNavigate}>
        Ouvrir le configurateur de devis <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
    );
  }
  if (action.type === "open_calendly") {
    return site.calendlyUrl ? (
      <a href={site.calendlyUrl} target="_blank" rel="noopener noreferrer" className={cls}>
        <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Choisir un créneau
      </a>
    ) : (
      <Link href="/contact" className={cls} onClick={onNavigate}>
        <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Demander un rendez-vous
      </Link>
    );
  }
  const internal = action.url.startsWith("/");
  return internal ? (
    <Link href={action.url} className={cls} onClick={onNavigate}>
      {action.label ?? "Ouvrir le lien"} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  ) : (
    <a href={action.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {action.label ?? "Ouvrir le lien"} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
    </a>
  );
}

export function MessageBubble({
  message,
  onRetry,
  onNavigate,
}: {
  message: ChatMessage;
  onRetry?: () => void;
  onNavigate: () => void;
}) {
  const isUser = message.role === "user";
  const time = timeFormatter.format(new Date(message.timestamp));

  return (
    <li className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed",
          isUser && "rounded-br-lg bg-ink text-white",
          !isUser && !message.error && "rounded-bl-lg bg-white text-ink shadow-sm",
          message.error && "rounded-bl-lg border border-accent bg-accent/25 text-ink",
        )}
      >
        <span className="sr-only">{isUser ? "Vous : " : "Assistant : "}</span>
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        ) : (
          <SimpleMarkdown text={message.content} />
        )}
        {!isUser ? <ActionButton message={message} onNavigate={onNavigate} /> : null}
        {message.error && onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Réessayer
          </button>
        ) : null}
      </div>
      <time dateTime={message.timestamp} className="mt-1 px-2 text-[10px] text-ink-soft">
        {time}
      </time>
    </li>
  );
}

export function TypingIndicator() {
  return (
    <li className="flex items-start" aria-live="polite">
      <div className="flex items-center gap-2 rounded-3xl rounded-bl-lg bg-white px-4 py-3 shadow-sm">
        <span className="sr-only">L&apos;assistant est en train d&apos;écrire…</span>
        <span aria-hidden className="flex gap-1">
          {[0, 150, 300].map((d) => (
            <span
              key={d}
              className="h-2 w-2 animate-bounce-dot rounded-full bg-ink/60"
              style={{ animationDelay: `${d}ms` }}
            />
          ))}
        </span>
        <span aria-hidden className="text-xs text-ink-soft">
          en train d&apos;écrire…
        </span>
      </div>
    </li>
  );
}
