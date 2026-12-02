import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/case-studies";
import { Icon } from "@/lib/icons";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-4xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={study.image.src}
          alt={study.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {study.type} · {study.ville}
        </span>
        <p className="absolute bottom-4 left-4 right-4 text-2xl font-extrabold text-white">
          {study.resultatPhare}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-ink">{study.client}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{study.resume}</p>
        <ul className="mt-5 grid grid-cols-3 gap-2">
          {study.indicateurs.map((ind) => (
            <li key={ind.label} className="rounded-2xl bg-surface/80 p-2 text-center">
              <Icon name={ind.icone} className="mx-auto h-4 w-4 text-ink" />
              <p className="mt-1 text-sm font-bold text-ink">{ind.valeur}</p>
              <p className="text-[10px] leading-tight text-ink-soft">{ind.label}</p>
            </li>
          ))}
        </ul>
        <Link
          href={`/realisations#${study.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
        >
          Voir le projet <ArrowRight className="h-4 w-4" aria-hidden />
          <span className="sr-only"> {study.client}</span>
        </Link>
      </div>
    </article>
  );
}
