import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "glass" | "accent" | "primary" | "ink";

const tones: Record<Tone, string> = {
  glass: "glass text-ink",
  accent: "bg-accent/40 text-ink",
  primary: "bg-primary/35 text-ink",
  ink: "bg-ink text-white",
};

export function Pill({
  children,
  tone = "glass",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
