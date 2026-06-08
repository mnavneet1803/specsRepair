"use client";

import { m, useReducedMotion } from "framer-motion";
import { slideLeftVariants } from "@/lib/motion/config";
import { getMotionProps } from "@/lib/motion/utils";
import type { MotionComponentProps } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export default function SlideLeft({
  children,
  className,
  delay = 0,
  duration,
  once = true,
  amount = 0.2,
}: MotionComponentProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={cn(className)}
      {...getMotionProps(slideLeftVariants, { delay, duration, once, amount })}
    >
      {children}
    </m.div>
  );
}
