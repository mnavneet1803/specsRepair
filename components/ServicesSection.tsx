"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { SectionReveal } from "@/components/motion";
import {
  buildViewport,
  SERVICE_CARD_STAGGER,
  serviceCardHoverTransition,
  serviceCardVariants,
} from "@/lib/motion/config";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
}

export default function ServicesSection({
  title = "Our Repair Services",
  subtitle = "Professional eyewear repairs for every need, right here in Edmonton.",
}: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section section--muted" id="services">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">What We Fix</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        {shouldReduceMotion ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} animated={false} />
            ))}
          </div>
        ) : (
          <m.div
            className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8"
            initial="hidden"
            whileInView="show"
            viewport={buildViewport(true, 0.12)}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: SERVICE_CARD_STAGGER,
                  delayChildren: 0.05,
                },
              },
            }}
          >
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} animated />
            ))}
          </m.div>
        )}
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  animated,
}: {
  service: Service;
  animated: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  const cardClassName = cn(
    "group flex h-full flex-col rounded-2xl border border-gray-200/80 bg-white p-6 shadow-soft sm:p-8",
    !animated && "card-interactive"
  );

  const cardContent = (
    <>
      <div
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-xl",
          "bg-brand-50 text-brand-600 ring-1 ring-brand-100",
          "transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600"
        )}
      >
        <ServiceIcon icon={service.icon} className="h-7 w-7" />
      </div>

      <h3 className="mt-5 text-xl font-bold text-gray-900">{service.title}</h3>
      <p className="mt-3 flex-1 text-base leading-relaxed text-gray-600">
        {service.description}
      </p>

      <Link
        href={service.href}
        className={cn(
          "mt-6 inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-lg",
          "border border-brand-200 bg-brand-50 px-4 text-base font-semibold text-brand-700",
          "transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out",
          "hover:-translate-y-px hover:border-brand-600 hover:bg-brand-600 hover:text-white hover:shadow-sm",
          "active:translate-y-0",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
          "sm:w-auto sm:self-start"
        )}
      >
        Learn More
        <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </>
  );

  if (!animated || shouldReduceMotion) {
    return <article className={cardClassName}>{cardContent}</article>;
  }

  return (
    <m.article
      variants={serviceCardVariants}
      whileHover={{
        y: -3,
        borderColor: "rgba(22, 75, 105, 0.2)",
        boxShadow:
          "0 8px 24px -8px rgba(15, 42, 61, 0.1), 0 2px 8px rgba(15, 42, 61, 0.04)",
      }}
      transition={serviceCardHoverTransition}
      className={cardClassName}
    >
      {cardContent}
    </m.article>
  );
}

function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  switch (icon) {
    case "frame":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12c0-1.5.75-3 2.25-3s2.25 1.5 2.25 3-.75 3-2.25 3-2.25-1.5-2.25-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 12c0-1.5.75-3 2.25-3s2.25 1.5 2.25 3-.75 3-2.25 3-2.25-1.5-2.25-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12h10.5" />
        </svg>
      );
    case "sunglasses":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h2.5l1.5-3h10l1.5 3H21" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 10v2a8 8 0 0016 0v-2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 14h8" />
        </svg>
      );
    case "nose-pad":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 8v2a2 2 0 104 0V8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 14c0 1.657 1.343 3 3 3s3-1.343 3-3" />
        </svg>
      );
    case "screw":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 16v-2m8-6h2M4 12H2" />
          <circle cx="12" cy="12" r="4" strokeLinecap="round" strokeLinejoin="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8M8 12h8" />
        </svg>
      );
    case "alignment":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7l10 10M17 7L7 17" />
        </svg>
      );
    case "lens":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <circle cx="12" cy="12" r="7" strokeLinecap="round" strokeLinejoin="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5a7 7 0 017 7 7 7 0 01-7 7" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l6 6M15 9l-6 6" />
        </svg>
      );
    case "general":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M9.879 16.121A3 3 0 1012.015 11L11 14H9l.879 2.121z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l-3-3m0 0L9 6m3-3v12" />
        </svg>
      );
  }
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}
