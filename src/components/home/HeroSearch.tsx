"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { images } from "@/data/images";

/** Carte « Trouvez votre formule » : le texte saisi pré-remplit le configurateur de devis. */
export function HeroSearch() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const besoin = value.trim();
    router.push(besoin ? `/devis?besoin=${encodeURIComponent(besoin.slice(0, 300))}` : "/devis");
  };

  return (
    <div className="glass w-full max-w-md animate-fade-up rounded-3xl p-5 [animation-delay:100ms]">
      <h2 className="text-2xl font-bold leading-tight text-ink">Trouvez votre formule</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Dites-nous en quelques mots ce dont vous avez besoin.
      </p>
      <form
        onSubmit={onSubmit}
        className="mt-4 flex items-center gap-2 rounded-full bg-white/90 p-1.5 pl-5 shadow-sm"
      >
        <label htmlFor="hero-besoin" className="sr-only">
          Type d&apos;établissement, besoin
        </label>
        <input
          id="hero-besoin"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type d'établissement, besoin…"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-soft/80 focus:outline-none"
          maxLength={300}
        />
        <button
          type="submit"
          aria-label="Trouver ma formule"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition hover:bg-ink/90"
        >
          <ArrowRight className="h-5 w-5" aria-hidden />
        </button>
      </form>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex gap-1.5">
          {[images.pizza, images.fineDining, images.burger].map((img) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl border-2 border-white object-cover shadow-sm"
            />
          ))}
        </div>
        <p className="flex flex-col leading-tight">
          <strong className="text-lg font-bold text-ink">120+</strong>
          <span className="text-xs text-ink-soft">restaurants accompagnés</span>
        </p>
      </div>
    </div>
  );
}
