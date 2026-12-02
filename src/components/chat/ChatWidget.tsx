"use client";

import { AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

// La fenêtre (et sa logique) n'est téléchargée qu'à la première ouverture.
const ChatWindow = dynamic(() => import("./ChatWindow").then((m) => m.ChatWindow), { ssr: false });

/** Bouton flottant du chatbot (pilule bleu nuit + badge Peach). */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const pathname = usePathname();
  const onQuotePage = pathname === "/devis";

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <AnimatePresence>{open ? <ChatWindow onClose={close} /> : null}</AnimatePresence>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setSeen(true);
        }}
        aria-expanded={open}
        aria-label={open ? "Fermer l'assistant" : "Ouvrir l'assistant : posez-nous vos questions"}
        className={cn(
          "fixed right-4 z-[56] flex h-14 items-center gap-2 rounded-full bg-ink pl-4 pr-5 text-sm font-semibold text-white shadow-glass-lg transition-all hover:bg-ink/90 sm:right-6 lg:bottom-6",
          onQuotePage ? "bottom-[9.5rem]" : "bottom-24",
          open && "max-lg:hidden",
        )}
      >
        <span className="relative">
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <MessageCircle className="h-5 w-5" aria-hidden />
          )}
          {!seen ? (
            <span
              aria-hidden
              className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-accent ring-2 ring-ink"
            />
          ) : null}
        </span>
        <span className="hidden sm:inline">{open ? "Fermer" : "Une question ?"}</span>
      </button>
    </>
  );
}
