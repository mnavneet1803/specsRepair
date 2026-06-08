import type { MotionVariants, MotionTransition } from "@/lib/motion/types";

export const DEFAULT_DURATION = 0.45;

export const DEFAULT_TRANSITION: MotionTransition = {
  duration: DEFAULT_DURATION,
  ease: [0.25, 0.46, 0.45, 0.94],
};

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.12,
  margin: "0px 0px -64px 0px",
} as const;

/** Premium easing — Apple/Stripe-inspired */
export const HERO_EASE = [0.22, 1, 0.36, 1] as const;

/** Premium scroll reveal — opacity + slight upward motion (GPU-friendly) */
export const SECTION_REVEAL_Y = 14;
export const SECTION_REVEAL_DURATION = 0.5;
export const SECTION_STAGGER_DELAY = 0.08;

export const sectionRevealVariants: MotionVariants = {
  hidden: { opacity: 0, y: SECTION_REVEAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: SECTION_REVEAL_DURATION, ease: HERO_EASE },
  },
};

export const fadeInVariants: MotionVariants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: SECTION_REVEAL_DURATION, ease: HERO_EASE },
  },
};

export const slideUpVariants: MotionVariants = sectionRevealVariants;

export const slideLeftVariants: MotionVariants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0 },
};

export const slideRightVariants: MotionVariants = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0 },
};

export const scaleInVariants: MotionVariants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1 },
};

export const staggerItemVariants: MotionVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: SECTION_REVEAL_DURATION, ease: HERO_EASE },
  },
};

/** Service cards — subtle upward reveal on scroll */
export const serviceCardVariants: MotionVariants = {
  hidden: { opacity: 0, y: SECTION_REVEAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: SECTION_REVEAL_DURATION,
      ease: HERO_EASE,
    },
  },
};

export const SERVICE_CARD_STAGGER = 0.09;

export const serviceCardHoverTransition: MotionTransition = {
  duration: 0.22,
  ease: HERO_EASE,
};

/** Process timeline — scroll-triggered step reveals */
export const TIMELINE_STEP_STAGGER = 0.09;

export const timelineNumberVariants: MotionVariants = {
  hidden: { opacity: 0, scale: 0.55 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: HERO_EASE, delay: 0 },
  },
};

export const timelineIconVariants: MotionVariants = {
  hidden: { opacity: 0, scale: 0.82, y: 6 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.42, ease: HERO_EASE, delay: TIMELINE_STEP_STAGGER },
  },
};

export const timelineLineVerticalVariants: MotionVariants = {
  hidden: { scaleY: 0, opacity: 0.4 },
  show: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: HERO_EASE,
      delay: TIMELINE_STEP_STAGGER * 2,
    },
  },
};

export const timelineLineHorizontalVariants: MotionVariants = {
  hidden: { scaleX: 0, opacity: 0.4 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: HERO_EASE,
      delay: TIMELINE_STEP_STAGGER * 2,
    },
  },
};

export const timelineContentVariants: MotionVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: HERO_EASE,
      delay: TIMELINE_STEP_STAGGER * 3,
    },
  },
};

/** Before/after gallery — scroll reveal and hover zoom */
export const galleryCardVariants: MotionVariants = {
  hidden: { opacity: 0, y: SECTION_REVEAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: SECTION_REVEAL_DURATION,
      ease: HERO_EASE,
      staggerChildren: 0.12,
      delayChildren: 0.16,
    },
  },
};

export const GALLERY_CARD_STAGGER = 0.1;

export const galleryCompareBeforeRevealVariants: MotionVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.7, ease: HERO_EASE },
  },
};

export const galleryCompareAfterRevealVariants: MotionVariants = {
  hidden: { clipPath: "inset(0 0 0 100%)" },
  show: {
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.7, ease: HERO_EASE },
  },
};

export const galleryDividerRevealVariants: MotionVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  show: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.55, ease: HERO_EASE },
  },
};

export const galleryImageHoverTransition: MotionTransition = {
  duration: 0.5,
  ease: HERO_EASE,
};

export const galleryCardHoverTransition: MotionTransition = {
  duration: 0.28,
  ease: HERO_EASE,
};

/** Premium hero reveal — subtle, Apple/Stripe-inspired */
export const HERO_DURATION = 0.6;

export const heroSlideUpVariants: MotionVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export const heroSlideRightVariants: MotionVariants = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0 },
};

export function buildHeroTransition(delay = 0, duration = HERO_DURATION): MotionTransition {
  return {
    duration,
    delay,
    ease: HERO_EASE,
  };
}

export function buildTransition(
  delay = 0,
  duration = DEFAULT_DURATION
): MotionTransition {
  return {
    ...DEFAULT_TRANSITION,
    delay,
    duration,
  };
}

export function buildViewport(once = true, amount = 0.2) {
  return {
    ...DEFAULT_VIEWPORT,
    once,
    amount,
  };
}
