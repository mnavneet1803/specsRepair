import type { ReactNode } from "react";
import type { Transition, Variant } from "framer-motion";

export interface MotionComponentProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

export interface StaggerContainerProps extends MotionComponentProps {
  staggerDelay?: number;
  delayChildren?: number;
  role?: string;
  "aria-label"?: string;
}

export type MotionVariants = {
  hidden: Variant;
  show: Variant;
};

export type MotionTransition = Transition;
