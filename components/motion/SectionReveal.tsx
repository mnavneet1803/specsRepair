"use client";

import { m, useReducedMotion } from "framer-motion";
import { sectionRevealVariants } from "@/lib/motion/config";
import { getMotionProps } from "@/lib/motion/utils";
import type { MotionComponentProps } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

/** Canonical scroll-triggered section reveal — fade + slight upward motion, once. */
export default function SectionReveal({
  children,
  className,
  delay = 0,
  duration,
  once = true,
  amount = 0.12,
}: MotionComponentProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={cn(className)}
      {...getMotionProps(sectionRevealVariants, { delay, duration, once, amount })}
    >
      {children}
    </m.div>
  );
}
