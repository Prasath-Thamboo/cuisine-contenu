import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps<T extends ElementType> = {
  as?: T;
  strong?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Carte « verre dépoli » : fond blanc semi-transparent, flou, bordure fine, ombre douce. */
export function GlassCard<T extends ElementType = "div">({
  as,
  strong = false,
  className,
  children,
  ...props
}: GlassCardProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component
      className={cn(strong ? "glass-strong" : "glass", "rounded-3xl", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
