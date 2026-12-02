/**
 * Toutes les images du site au même endroit.
 * Ce sont des placeholders Unsplash (libres de droits) : remplacez simplement les URL
 * par vos propres photos (ex. "/images/hero.jpg" placé dans /public/images).
 */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  hero: {
    src: unsplash("photo-1517248135467-4c7edcad34c4", 2400),
    alt: "Salle de restaurant chaleureuse au crépuscule, lumières tamisées et tables dressées",
  },
  interiorEvening: {
    src: unsplash("photo-1555396273-367ea4eb4db5"),
    alt: "Intérieur de restaurant convivial éclairé par des suspensions",
  },
  interiorBistro: {
    src: unsplash("photo-1552566626-52f8b828add9"),
    alt: "Bistrot moderne avec banquettes et grandes baies vitrées",
  },
  pizza: {
    src: unsplash("photo-1513104890138-7c749659a591"),
    alt: "Pizza napolitaine sortant du four à bois",
  },
  fineDining: {
    src: unsplash("photo-1414235077428-338989a2e8c0"),
    alt: "Assiette gastronomique dressée avec soin",
  },
  burger: {
    src: unsplash("photo-1571091718767-18b5b1457add"),
    alt: "Burger gourmand et frites maison",
  },
  chef: {
    src: unsplash("photo-1556910103-1c02745aae4d"),
    alt: "Cheffe en cuisine en train de dresser une assiette",
  },
  kitchen: {
    src: unsplash("photo-1466978913421-dad2ebd01d17"),
    alt: "Brigade en cuisine professionnelle pendant le service",
  },
  food: {
    src: unsplash("photo-1504674900247-0877df9cc836"),
    alt: "Table garnie de plats colorés vue du dessus",
  },
  avatars: [
    { src: unsplash("photo-1494790108377-be9c29b29330", 160), alt: "Portrait d'une restauratrice" },
    { src: unsplash("photo-1507003211169-0a1dd7228f2d", 160), alt: "Portrait d'un restaurateur" },
    { src: unsplash("photo-1500648767791-00dcc994a43e", 160), alt: "Portrait d'un chef" },
    { src: unsplash("photo-1438761681033-6461ffad8d80", 160), alt: "Portrait d'une gérante" },
  ],
} as const;

export type SiteImage = { src: string; alt: string };
