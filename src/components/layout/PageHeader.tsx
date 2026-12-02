import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

/** En-tête des pages intérieures : dégradé coucher de soleil + fil d'Ariane. */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb: Array<{ name: string; path: string }>;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-sunset pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div
        aria-hidden
        className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white/40 blur-3xl"
      />
      <div className="container-page relative">
        <nav aria-label="Fil d'Ariane" className="mb-8">
          <ol className="glass inline-flex flex-wrap items-center gap-1 rounded-full px-4 py-1.5 text-xs font-medium text-ink-soft">
            <li>
              <Link href="/" className="hover:text-ink">
                Accueil
              </Link>
            </li>
            {breadcrumb.map((b, i) => (
              <li key={b.path} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" aria-hidden />
                {i === breadcrumb.length - 1 ? (
                  <span aria-current="page" className="text-ink">
                    {b.name}
                  </span>
                ) : (
                  <Link href={b.path} className="hover:text-ink">
                    {b.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow flex items-center gap-3 text-ink">
          {eyebrow}
          <span aria-hidden className="h-px w-12 bg-ink/40" />
        </p>
        <h1 className="mt-5 max-w-4xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
