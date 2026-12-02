import { Calculator, Home, LayoutGrid, Mail, Trophy, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** Raccourcis de la barre latérale (desktop) et de la barre d'onglets (mobile). */
export const shortcutNav: NavItem[] = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/services", label: "Services", icon: LayoutGrid },
  { href: "/devis", label: "Devis", icon: Calculator },
  { href: "/realisations", label: "Réalisations", icon: Trophy },
  { href: "/contact", label: "Contact", icon: Mail },
];

/** Liens de la barre de navigation segmentée (hint = petite étiquette au-dessus, comme la maquette). */
export const mainNav: Array<{ href: string; label: string; hint: string }> = [
  { href: "/services", label: "Services", hint: "Nos expertises" },
  { href: "/realisations", label: "Réalisations", hint: "Études de cas" },
  { href: "/a-propos", label: "L'agence", hint: "Notre méthode" },
  { href: "/contact", label: "Contact", hint: "Parlons-en" },
];

export const keyStats: Array<{ value: string; label: string }> = [
  { value: "120+", label: "restaurants accompagnés" },
  { value: "18 M", label: "vues générées sur les réseaux" },
  { value: "+37 %", label: "de réservations en moyenne" },
  { value: "4,9/5", label: "satisfaction clients" },
];

export const clientLogos: string[] = [
  "Pizzeria Fratelli",
  "Le Comptoir",
  "Maison Sakura",
  "Smash District",
  "Café Lumière",
  "La Table d'Anna",
  "Boulangerie Ferrand",
  "Taco Loco",
];
