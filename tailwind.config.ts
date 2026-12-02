import type { Config } from "tailwindcss";

/**
 * Palette Cuisine&Contenu — extraite de la maquette d'inspiration.
 * N'ajoutez pas de couleurs dominantes : utilisez des opacités (ex. bg-primary/30)
 * ou des dégradés entre ces teintes.
 */
const palette = {
  primary: "#8DB9F0", // Powder Blue
  surface: "#E9E8F8", // Soft Lavender White
  accent: "#F5B69E", // Warm Sunset Peach
  ink: "#2F2D5F", // Bleu nuit (texte foncé, boutons principaux)
  glass: "#F9F6FB", // Blanc légèrement lavande (cartes « verre »)
} as const;

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ...palette,
        // Nuances dérivées (uniquement des mélanges des teintes ci-dessus)
        "ink-soft": "#4B4878", // ink éclairci, pour textes secondaires (AA sur surface/glass)
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      backgroundImage: {
        sunset: `linear-gradient(180deg, ${palette.primary} 0%, ${palette.surface} 55%, ${palette.accent} 100%)`,
        "sunset-diag": `linear-gradient(135deg, ${palette.primary} 0%, ${palette.surface} 50%, ${palette.accent} 100%)`,
        "sunset-soft": `linear-gradient(180deg, ${palette.surface} 0%, ${palette.glass} 50%, ${palette.surface} 100%)`,
      },
      boxShadow: {
        glass: "0 20px 60px -15px rgba(47, 45, 95, 0.18)",
        "glass-sm": "0 8px 30px -10px rgba(47, 45, 95, 0.15)",
        "glass-lg": "0 30px 80px -20px rgba(47, 45, 95, 0.28)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      letterSpacing: {
        eyebrow: "0.25em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-dot": {
          "0%, 80%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "40%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "bounce-dot": "bounce-dot 1.2s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
