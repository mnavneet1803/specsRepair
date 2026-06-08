"use client";

import { m, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/motion";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import {
  buildViewport,
  timelineContentVariants,
  timelineIconVariants,
  timelineLineHorizontalVariants,
  timelineLineVerticalVariants,
  timelineNumberVariants,
} from "@/lib/motion/config";
import { cn } from "@/lib/utils";
import type { HowItWorksStep } from "@/types";

interface HowItWorksProps {
  title?: string;
  subtitle?: string;
  variant?: "default" | "sidebar";
}

const stepRevealVariants = {
  hidden: {},
  show: {},
};

export default function HowItWorks({
  title = "How It Works",
  subtitle = "Five simple steps from photo to repair — no confusion, no hassle.",
  variant = "default",
}: HowItWorksProps) {
  const isSidebar = variant === "sidebar";
  const shouldReduceMotion = useReducedMotion();

  const stepsList = (
    <Timeline
      compact={isSidebar}
      horizontal={!isSidebar}
      animated={!shouldReduceMotion}
      className={isSidebar ? "mt-8" : "mt-14"}
    />
  );

  if (isSidebar) {
    return (
      <div className="lg:sticky lg:top-28">
        <div className="text-left">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">{subtitle}</p>
        </div>
        {stepsList}
      </div>
    );
  }

  return (
    <section className="section section--white" id="how-it-works">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Simple Process</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading text-lg">{subtitle}</p>
        </SectionReveal>
        {stepsList}
      </div>
    </section>
  );
}

function Timeline({
  compact,
  horizontal,
  animated,
  className,
}: {
  compact: boolean;
  horizontal: boolean;
  animated: boolean;
  className?: string;
}) {
  const listClassName = cn(
    className,
    horizontal
      ? "flex flex-col xl:flex-row xl:items-start xl:gap-0"
      : "flex flex-col"
  );

  return (
    <ol
      className={listClassName}
      aria-label="Repair process steps"
    >
      {HOW_IT_WORKS_STEPS.map((step, index) => (
        <TimelineStep
          key={step.step}
          step={step}
          isLast={index === HOW_IT_WORKS_STEPS.length - 1}
          compact={compact}
          horizontal={horizontal}
          animated={animated}
        />
      ))}
    </ol>
  );
}

function TimelineStep({
  step,
  isLast,
  compact,
  horizontal,
  animated,
}: {
  step: HowItWorksStep;
  isLast: boolean;
  compact: boolean;
  horizontal: boolean;
  animated: boolean;
}) {
  const stepClassName = cn(
    "relative list-none",
    horizontal
      ? "flex gap-4 pb-10 last:pb-0 xl:flex-1 xl:flex-col xl:items-center xl:gap-0 xl:px-2 xl:pb-0"
      : "flex gap-4 pb-10 last:pb-0"
  );

  const nodeColumn = (
    <div
      className={cn(
        "relative flex shrink-0 flex-col items-center",
        horizontal ? "w-12 xl:w-full" : "w-12"
      )}
    >
      <TimelineNumber step={step.step} animated={animated} />
      <TimelineIcon step={step} animated={animated} className="mt-2" />

      {!isLast && (
        <TimelineConnector
          animated={animated}
          orientation="vertical"
          className={cn(
            "mt-2 min-h-[2rem] w-0.5 flex-1",
            horizontal && "xl:hidden"
          )}
        />
      )}
    </div>
  );

  const content = (
    <StepContent step={step} compact={compact} animated={animated} horizontal={horizontal} />
  );

  const horizontalConnector =
    horizontal && !isLast ? (
      <TimelineConnector
        animated={animated}
        orientation="horizontal"
        className="absolute left-1/2 top-6 hidden h-0.5 w-full xl:block"
      />
    ) : null;

  if (!animated) {
    return (
      <li className={stepClassName}>
        {horizontalConnector}
        {nodeColumn}
        {content}
      </li>
    );
  }

  return (
    <m.li
      className={stepClassName}
      initial="hidden"
      whileInView="show"
      viewport={buildViewport(true, horizontal ? 0.18 : 0.22)}
      variants={stepRevealVariants}
    >
      {horizontalConnector}
      {nodeColumn}
      {content}
    </m.li>
  );
}

function TimelineNumber({
  step,
  animated,
}: {
  step: number;
  animated: boolean;
}) {
  const badge = (
    <div
      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white shadow-sm ring-4 ring-white"
      aria-hidden
    >
      {step}
    </div>
  );

  if (!animated) return badge;

  return <m.div variants={timelineNumberVariants}>{badge}</m.div>;
}

function TimelineIcon({
  step,
  animated,
  className,
}: {
  step: HowItWorksStep;
  animated: boolean;
  className?: string;
}) {
  const iconBox = (
    <div
      className={cn(
        "relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-brand-100",
        className
      )}
    >
      <StepIcon icon={step.icon} className="h-6 w-6" />
    </div>
  );

  if (!animated) return iconBox;

  return <m.div variants={timelineIconVariants}>{iconBox}</m.div>;
}

function TimelineConnector({
  animated,
  orientation,
  className,
}: {
  animated: boolean;
  orientation: "vertical" | "horizontal";
  className?: string;
}) {
  const lineVariants =
    orientation === "horizontal"
      ? timelineLineHorizontalVariants
      : timelineLineVerticalVariants;

  const lineClassName = cn(
    "absolute inset-0 bg-brand-500",
    orientation === "horizontal" ? "origin-left" : "origin-top"
  );

  return (
    <div className={cn("relative overflow-hidden", className)} aria-hidden>
      <div className="absolute inset-0 bg-gray-200" />
      {animated ? (
        <m.div className={lineClassName} variants={lineVariants} />
      ) : (
        <div className={lineClassName} />
      )}
    </div>
  );
}

function StepContent({
  step,
  compact,
  horizontal,
  animated,
}: {
  step: HowItWorksStep;
  compact: boolean;
  horizontal: boolean;
  animated: boolean;
}) {
  const article = (
    <article
      className={cn(
        "min-w-0 flex-1 rounded-2xl border border-gray-200/70 bg-[#f4f7fa] p-6 shadow-soft sm:p-7",
        compact ? "p-4 sm:p-5" : "p-6 sm:p-7",
        horizontal && "xl:mt-5 xl:w-full xl:text-center"
      )}
    >
      <h3
        className={cn(
          "font-bold leading-snug text-gray-900",
          compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
        )}
      >
        <span className="sr-only">Step {step.step}: </span>
        {step.title}
      </h3>
      <p
        className={cn(
          "mt-2 leading-relaxed text-gray-600",
          compact ? "text-sm sm:text-base" : "text-base text-gray-700"
        )}
      >
        {step.description}
      </p>
    </article>
  );

  if (!animated) return article;

  return <m.div variants={timelineContentVariants}>{article}</m.div>;
}

function StepIcon({
  icon,
  className,
}: {
  icon: HowItWorksStep["icon"];
  className?: string;
}) {
  switch (icon) {
    case "camera":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
        </svg>
      );
    case "submit":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      );
    case "review":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      );
    case "contact":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      );
    case "location":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      );
  }
}
