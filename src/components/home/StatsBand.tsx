import { clientLogos, keyStats } from "@/data/navigation";

export function StatsBand() {
  return (
    <section aria-label="Chiffres clés et clients" className="relative -mt-px bg-surface pt-12">
      <div className="container-page">
        <ul className="glass grid grid-cols-2 gap-y-6 rounded-4xl px-6 py-8 sm:px-10 lg:grid-cols-4">
          {keyStats.map((s) => (
            <li key={s.label} className="text-center">
              <p className="font-serif text-4xl font-medium text-ink sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <p className="eyebrow mb-4 text-center text-ink-soft">Ils nous font confiance</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {clientLogos.map((name) => (
              <li key={name} className="font-serif text-lg italic text-ink/60">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
