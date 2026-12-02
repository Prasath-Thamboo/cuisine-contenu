import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <div>
      <SectionHeading eyebrow="Témoignages" align="center" title="Ils en parlent mieux que nous." />
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal
            as="li"
            key={t.name}
            delay={(i % 2) * 0.08}
            className="glass flex flex-col rounded-4xl p-7"
          >
            <div className="flex items-center justify-between">
              <Quote className="h-8 w-8 text-accent" aria-hidden />
              <div className="flex gap-0.5" aria-label="Note : 5 sur 5" role="img">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-ink text-ink" aria-hidden />
                ))}
              </div>
            </div>
            <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-ink">
              « {t.quote} »
            </blockquote>
            <div className="mt-6 flex items-center gap-3">
              <Image
                src={t.avatar.src}
                alt={t.avatar.alt}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-ink">{t.name}</p>
                <p className="text-sm text-ink-soft">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
