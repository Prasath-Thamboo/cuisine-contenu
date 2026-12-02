"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const transition = (delay: number) => ({ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const });
const shared = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

/**
 * Apparition douce au scroll.
 * Respecte prefers-reduced-motion via <MotionConfig reducedMotion="user"> (voir Providers).
 * Utilisez as="li" à l'intérieur d'une liste pour garder un HTML valide.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  if (as === "li") {
    return (
      <motion.li className={className} {...shared} transition={transition(delay)}>
        {children}
      </motion.li>
    );
  }
  return (
    <motion.div className={className} {...shared} transition={transition(delay)}>
      {children}
    </motion.div>
  );
}
