import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow mb-4 flex items-center gap-3 text-ink-soft",
            align === "center" && "justify-center",
          )}
        >
          <span>{eyebrow}</span>
          <span aria-hidden className="h-px w-12 bg-ink/30" />
        </p>
      ) : null}
      <Heading className="text-balance font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
        {title}
      </Heading>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </div>
  );
}
