import type { MotionVariants, MotionTransition } from "@/lib/motion/types";
import {
  buildViewport,
  SECTION_REVEAL_DURATION,
  HERO_EASE,
} from "@/lib/motion/config";

function applyRevealOptions(
  variants: MotionVariants,
  delay = 0,
  duration = SECTION_REVEAL_DURATION
): MotionVariants {
  const show = variants.show;
  if (typeof show !== "object" || show === null || Array.isArray(show)) {
    return variants;
  }

  const existingTransition = show.transition;
  const baseTransition: MotionTransition =
    typeof existingTransition === "object" && existingTransition !== null
      ? existingTransition
      : { duration, ease: HERO_EASE };

  return {
    ...variants,
    show: {
      ...show,
      transition: {
        ...baseTransition,
        duration,
        delay,
      },
    },
  };
}

export function getMotionProps(
  variants: MotionVariants,
  options: {
    delay?: number;
    duration?: number;
    once?: boolean;
    amount?: number;
  } = {}
) {
  const {
    delay = 0,
    duration = SECTION_REVEAL_DURATION,
    once = true,
    amount = 0.12,
  } = options;

  return {
    variants: applyRevealOptions(variants, delay, duration),
    initial: "hidden" as const,
    whileInView: "show" as const,
    viewport: buildViewport(once, amount),
  };
}

export function getStaggerProps(
  options: {
    staggerDelay?: number;
    delayChildren?: number;
    once?: boolean;
    amount?: number;
  } = {}
) {
  const {
    staggerDelay = 0.08,
    delayChildren = 0,
    once = true,
    amount = 0.12,
  } = options;

  return {
    initial: "hidden" as const,
    whileInView: "show" as const,
    viewport: buildViewport(once, amount),
    variants: {
      hidden: {},
      show: {
        transition: {
          staggerChildren: staggerDelay,
          delayChildren,
        },
      },
    },
  };
}
