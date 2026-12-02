"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { safeStorageGet, safeStorageSet } from "@/lib/utils";

const STORAGE_KEY = "cc-cookie-consent";
const OPEN_EVENT = "cc:open-cookie-settings";

export type CookieConsent = { analytics: boolean; date: string };

/** Lit le consentement enregistré (à utiliser avant de charger un outil de mesure d'audience). */
export function getCookieConsent(): CookieConsent | null {
  return safeStorageGet<CookieConsent>("local", STORAGE_KEY);
}

/**
 * Bannière de consentement RGPD : « Refuser » est aussi visible et accessible que « Accepter ».
 * Aucun cookie non essentiel n'est déposé tant que l'utilisateur n'a pas accepté.
 * Le choix est conservé 6 mois.
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getCookieConsent();
    const sixMonths = 1000 * 60 * 60 * 24 * 182;
    if (!consent || Date.now() - new Date(consent.date).getTime() > sixMonths) setVisible(true);

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const save = (analytics: boolean) => {
    const consent: CookieConsent = { analytics, date: new Date().toISOString() };
    safeStorageSet("local", STORAGE_KEY, consent);
    window.dispatchEvent(new CustomEvent("cc:cookie-consent", { detail: consent }));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed inset-x-3 bottom-24 z-[57] sm:inset-x-auto sm:left-6 sm:max-w-md lg:bottom-6 lg:left-28"
        >
          <div className="glass-strong rounded-3xl p-5 shadow-glass-lg">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/50">
                <Cookie className="h-5 w-5 text-ink" aria-hidden />
              </span>
              <div>
                <h2 id="cookie-title" className="font-semibold text-ink">
                  Un petit cookie ?
                </h2>
                <p id="cookie-desc" className="mt-1 text-sm leading-relaxed text-ink-soft">
                  Nous utilisons des cookies de mesure d&apos;audience pour améliorer le site,
                  uniquement avec votre accord.{" "}
                  <Link
                    href="/confidentialite"
                    className="font-semibold text-ink underline underline-offset-2"
                  >
                    En savoir plus
                  </Link>
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => save(false)}>
                Tout refuser
              </Button>
              <Button onClick={() => save(true)}>Tout accepter</Button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="text-white/85 hover:text-accent"
    >
      Gérer les cookies
    </button>
  );
}
