import type { Variants } from 'framer-motion';

export const FORGE_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: FORGE_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const heroLineReveal: Variants = {
  hidden: { opacity: 0, y: '105%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.85, ease: FORGE_EASE },
  },
};

export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: FORGE_EASE },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.15 as const,
};
