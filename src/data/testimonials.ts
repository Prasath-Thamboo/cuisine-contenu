/** Témoignages clients (exemples à remplacer par de vrais avis). */
import { images, type SiteImage } from "./images";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: SiteImage;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "En six mois, la moitié de nos commandes passent par notre propre app. On a enfin récupéré nos marges, et nos clients adorent la carte de fidélité.",
    name: "Marco R.",
    role: "Gérant · Pizzeria Fratelli, Lyon",
    avatar: images.avatars[1],
  },
  {
    quote:
      "Ils comprennent la restauration : les tournages se font hors service, les réponses aux messages sont rapides, et le ton est le nôtre.",
    name: "Claire D.",
    role: "Propriétaire · Brasserie Le Comptoir, Bordeaux",
    avatar: images.avatars[0],
  },
  {
    quote:
      "Nos Reels ont explosé. On est complets plusieurs semaines à l'avance et de nouveaux clients nous disent nous avoir découverts sur TikTok.",
    name: "Kenji T.",
    role: "Chef · Maison Sakura, Paris",
    avatar: images.avatars[2],
  },
  {
    quote:
      "Un seul back-office pour nos quatre cuisines : c'est le jour et la nuit. Le tableau de bord mensuel nous aide vraiment à décider.",
    name: "Sarah B.",
    role: "Co-fondatrice · Smash District, Lille",
    avatar: images.avatars[3],
  },
];
