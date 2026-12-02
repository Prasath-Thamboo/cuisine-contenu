import { cn } from "@/lib/utils";

/**
 * Logo texte SVG « Cuisine&Contenu ».
 * - variant="dark"  : texte bleu nuit (sur fond clair)
 * - variant="light" : texte blanc (sur fond foncé / photo)
 * Le « & » est toujours en Warm Sunset Peach.
 * Versions fichiers : public/logo.svg, public/logo-light.svg, src/app/icon.svg (favicon).
 */
export function Logo({
  variant = "dark",
  className,
  title = "Cuisine&Contenu",
}: {
  variant?: "dark" | "light";
  className?: string;
  title?: string;
}) {
  const text = variant === "dark" ? "#2F2D5F" : "#FFFFFF";
  return (
    <svg
      viewBox="0 0 250 36"
      role="img"
      aria-label={title}
      className={cn("h-7 w-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="0"
        y="27"
        fontFamily="var(--font-sans), 'Plus Jakarta Sans', system-ui, sans-serif"
        fontSize="26"
        fontWeight="800"
        letterSpacing="-0.6"
      >
        <tspan fill={text}>Cuisine</tspan>
        <tspan
          fill="#F5B69E"
          fontFamily="var(--font-serif), Fraunces, Georgia, serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize="30"
        >
          &amp;
        </tspan>
        <tspan fill={text}>Contenu</tspan>
      </text>
    </svg>
  );
}
