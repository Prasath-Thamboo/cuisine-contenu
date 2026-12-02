"use client";

import { motion } from "framer-motion";
import { MessageSquarePlus, SendHorizontal, X } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Logo } from "@/components/ui/Logo";
import { chatResponseSchema } from "@/lib/schemas";
import { safeStorageGet, safeStorageSet } from "@/lib/utils";
import { MessageBubble, TypingIndicator } from "./MessageBubble";
import { QuickReplies } from "./QuickReplies";
import type { ChatMessage, ChatState } from "./types";

const STORAGE_KEY = "cc-chat-v1";
const MAX_LENGTH = 1000;
const TIMEOUT_MS = 30_000;
const HISTORY_LIMIT = 20;

export const DEFAULT_SUGGESTIONS = [
  "Quels sont vos tarifs ?",
  "Je veux une application de livraison",
  "Combien de temps pour un site ?",
  "Prendre rendez-vous",
];

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : // Repli pour les très vieux navigateurs : UUID v4 pseudo-aléatoire
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
      });

function welcome(): ChatMessage {
  return {
    id: uid(),
    role: "assistant",
    content:
      "Bonjour ! 👋 Je suis l'assistant de **Cuisine&Contenu**, l'agence web 100 % restauration. Une question sur nos services, nos tarifs ou nos délais ? Je suis là.",
    timestamp: new Date().toISOString(),
  };
}

function freshState(): ChatState {
  return { sessionId: uid(), messages: [welcome()], suggestions: DEFAULT_SUGGESTIONS };
}

export function ChatWindow({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const [state, setState] = useState<ChatState>(
    () => safeStorageGet<ChatState>("session", STORAGE_KEY) ?? freshState(),
  );
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Persistance de la session (sessionStorage)
  useEffect(() => {
    safeStorageSet("session", STORAGE_KEY, state);
  }, [state]);

  // Défilement automatique vers le dernier message
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [state.messages, pending]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      abortRef.current?.abort();
    };
  }, [onClose]);

  const send = useCallback(
    async (text: string, { retry = false }: { retry?: boolean } = {}) => {
      const message = text.trim().slice(0, MAX_LENGTH);
      if (!message || pending) return;

      // Historique envoyé à n8n : sans les messages d'erreur, ni le message en cours
      const baseMessages = state.messages.filter((m) => !m.error);
      const history = baseMessages
        .slice(-HISTORY_LIMIT)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

      const userMessage: ChatMessage = {
        id: uid(),
        role: "user",
        content: message,
        timestamp: new Date().toISOString(),
      };

      setState((s) => ({
        ...s,
        messages: [...s.messages.filter((m) => !m.error), ...(retry ? [] : [userMessage])],
        suggestions: [],
      }));
      setInput("");
      setPending(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            sessionId: state.sessionId,
            message,
            history: retry ? history.slice(0, -1) : history,
            metadata: { page: pathname, locale: "fr", timestamp: new Date().toISOString() },
          }),
        });
        const json: unknown = await res.json().catch(() => null);
        if (!res.ok) {
          const err =
            json && typeof json === "object" && "error" in json && typeof json.error === "string"
              ? json.error
              : "Oups, je n'ai pas pu répondre.";
          throw new Error(err);
        }
        const parsed = chatResponseSchema.safeParse(json);
        if (!parsed.success) throw new Error("Réponse inattendue de l'assistant.");

        setState((s) => ({
          ...s,
          messages: [
            ...s.messages,
            {
              id: uid(),
              role: "assistant",
              content: parsed.data.reply,
              action: parsed.data.action,
              timestamp: new Date().toISOString(),
            },
          ],
          suggestions: parsed.data.suggestions,
        }));
      } catch (err) {
        const aborted = err instanceof Error && err.name === "AbortError";
        setState((s) => ({
          ...s,
          messages: [
            ...s.messages,
            {
              id: uid(),
              role: "assistant",
              error: true,
              timestamp: new Date().toISOString(),
              content: aborted
                ? "Désolé, je mets trop de temps à répondre. Voulez-vous réessayer ?"
                : `${err instanceof Error ? err.message : "Une erreur est survenue."} Vous pouvez réessayer, ou nous écrire via la page [Contact](/contact).`,
            },
          ],
        }));
      } finally {
        clearTimeout(timer);
        setPending(false);
      }
    },
    [pending, pathname, state.messages, state.sessionId],
  );

  const lastUserMessage = [...state.messages].reverse().find((m) => m.role === "user");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setPending(false);
    setState(freshState());
    setInput("");
    inputRef.current?.focus();
  };

  // Sur mobile, fermer le chat quand on suit un lien interne
  const onNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) onClose();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="glass-strong fixed inset-0 z-[55] flex flex-col overflow-hidden sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(640px,calc(100vh-8rem))] sm:w-[400px] sm:rounded-4xl sm:shadow-glass-lg"
    >
      <header className="flex items-center justify-between gap-2 bg-gradient-to-r from-primary/50 via-surface/60 to-accent/50 px-5 py-4">
        <div className="min-w-0">
          <h2 id="chat-title" className="sr-only">
            Assistant Cuisine&amp;Contenu
          </h2>
          <Logo className="h-5" />
          <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-soft">
            <span aria-hidden className="h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
            Assistant · répond en quelques secondes
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={reset}
            className="flex h-9 items-center gap-1.5 rounded-full bg-white/70 px-3 text-xs font-semibold text-ink hover:bg-white"
            title="Nouvelle conversation"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Nouvelle</span>
            <span className="sr-only sm:hidden">Nouvelle conversation</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la discussion"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-ink hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </header>

      <ul
        ref={listRef}
        className="scrollbar-thin flex flex-1 flex-col gap-3 overflow-y-auto bg-surface/40 px-4 py-5"
        aria-live="polite"
        aria-relevant="additions"
      >
        {state.messages.map((m) => (
          <MessageBubble
            key={m.id}
            message={m}
            onNavigate={onNavigate}
            onRetry={
              m.error && lastUserMessage
                ? () => void send(lastUserMessage.content, { retry: true })
                : undefined
            }
          />
        ))}
        {pending ? <TypingIndicator /> : null}
      </ul>

      <div className="border-t border-white/70 bg-white/60 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {!pending ? (
          <div className="mb-3">
            <QuickReplies
              suggestions={state.suggestions}
              onSelect={(s) => void send(s)}
              disabled={pending}
            />
          </div>
        ) : null}
        <form onSubmit={onSubmit} className="flex items-end gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Votre message
          </label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={MAX_LENGTH}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Écrivez votre message…"
            className="max-h-32 min-h-[44px] flex-1 resize-none rounded-3xl border border-white/80 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={!input.trim() || pending}
            aria-label="Envoyer le message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition hover:bg-ink/90 disabled:opacity-40"
          >
            <SendHorizontal className="h-5 w-5" aria-hidden />
          </button>
        </form>
        {input.length > MAX_LENGTH * 0.8 ? (
          <p className="mt-1 px-2 text-right text-[10px] text-ink-soft">
            {input.length}/{MAX_LENGTH}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}
