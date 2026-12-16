import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion tokens matching the original Framer spring and reveal physics.
 */
export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const HERO_ICON_SPRING: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 40,
};

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const FADE_UP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: SMOOTH_EASE,
    },
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const PERSONA_SWAP_VARIANTS: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: SMOOTH_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.22, ease: SMOOTH_EASE },
  },
};
