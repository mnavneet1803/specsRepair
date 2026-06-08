"use client";

import { Children, isValidElement } from "react";
import { m, useReducedMotion } from "framer-motion";
import { staggerItemVariants } from "@/lib/motion/config";
import { getStaggerProps } from "@/lib/motion/utils";
import type { StaggerContainerProps } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export default function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
  delayChildren = 0,
  once = true,
  amount = 0.12,
  role,
  "aria-label": ariaLabel,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();
  const items = Children.toArray(children).filter(isValidElement);

  if (shouldReduceMotion) {
    return (
      <div className={className} role={role} aria-label={ariaLabel}>
        {children}
      </div>
    );
  }

  return (
    <m.div
      className={cn(className)}
      role={role}
      aria-label={ariaLabel}
      {...getStaggerProps({ staggerDelay, delayChildren, once, amount })}
    >
      {items.map((child) => (
        <m.div key={child.key} variants={staggerItemVariants}>
          {child}
        </m.div>
      ))}
    </m.div>
  );
}
