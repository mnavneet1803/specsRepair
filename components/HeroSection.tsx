"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  buildHeroTransition,
  heroSlideRightVariants,
  heroSlideUpVariants,
} from "@/lib/motion/config";
import { CONTACT_INFO, PHONE_HREF } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { HeroSectionProps, HeroTrustIndicator } from "@/types";

const HERO_DELAYS = {
  eyebrow: 0,
  headline: 0,
  subheadline: 0.2,
  cta: 0.4,
  trust: 0.6,
  card: 0.35,
} as const;

export default function HeroSection({
  title,
  subtitle,
  ctaLabel = "Request Repair",
  ctaHref = "/contact#repair-request",
  secondaryCtaLabel = "Call Now",
  secondaryCtaHref = PHONE_HREF,
  trustIndicators,
  variant = "default",
}: HeroSectionProps) {
  if (variant === "conversion") {
    return (
      <ConversionHero
        title={title}
        subtitle={subtitle}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
        secondaryCtaLabel={secondaryCtaLabel}
        secondaryCtaHref={secondaryCtaHref}
        trustIndicators={trustIndicators}
      />
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#f4f7fa]">
      <div className="section-container py-24 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <HeroReveal delay={HERO_DELAYS.eyebrow}>
            <p className="eyebrow mb-5">Edmonton Eyeglass Repair</p>
          </HeroReveal>

          <HeroReveal delay={HERO_DELAYS.headline}>
            <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {title}
            </h1>
          </HeroReveal>

          {subtitle && (
            <HeroReveal delay={HERO_DELAYS.subheadline} className="mt-6">
              <p className="text-lg leading-relaxed text-gray-600 sm:text-xl">
                {subtitle}
              </p>
            </HeroReveal>
          )}

          <HeroReveal delay={HERO_DELAYS.cta} className="mt-10">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={ctaHref} className="btn-primary">
                {ctaLabel}
              </Link>
              {secondaryCtaLabel && secondaryCtaHref && (
                <CtaLink
                  href={secondaryCtaHref}
                  label={secondaryCtaLabel}
                  variant="secondary"
                />
              )}
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}

function HeroReveal({
  children,
  delay,
  className,
  variant = "up",
}: {
  children: ReactNode;
  delay: number;
  className?: string;
  variant?: "up" | "right";
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants =
    variant === "right" ? heroSlideRightVariants : heroSlideUpVariants;

  return (
    <m.div
      className={className}
      initial="hidden"
      animate="show"
      variants={variants}
      transition={buildHeroTransition(delay)}
    >
      {children}
    </m.div>
  );
}

function ConversionHero({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  trustIndicators = [],
}: Required<
  Pick<
    HeroSectionProps,
    | "title"
    | "ctaLabel"
    | "ctaHref"
    | "secondaryCtaLabel"
    | "secondaryCtaHref"
  >
> &
  Pick<HeroSectionProps, "subtitle" | "trustIndicators">) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(45,132,181,0.18),transparent_55%)]"
        aria-hidden
      />

      <div className="section-container relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <HeroReveal delay={HERO_DELAYS.eyebrow}>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-sm font-medium text-brand-100">
                Edmonton Eyeglass Repair Specialists
              </span>
            </HeroReveal>

            <HeroReveal delay={HERO_DELAYS.headline} className="mt-6">
              <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {title}
              </h1>
            </HeroReveal>

            {subtitle && (
              <HeroReveal delay={HERO_DELAYS.subheadline} className="mt-6">
                <p className="text-lg leading-relaxed text-brand-100/90 sm:text-xl">
                  {subtitle}
                </p>
              </HeroReveal>
            )}

            <HeroReveal delay={HERO_DELAYS.cta} className="mt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link href={ctaHref} className="btn-primary min-h-[3.25rem] bg-white px-8 text-lg text-brand-900 hover:bg-gray-50">
                  {ctaLabel}
                </Link>
                <CtaLink
                  href={secondaryCtaHref}
                  label={secondaryCtaLabel}
                  variant="conversion-outline"
                  showPhoneIcon
                />
              </div>
            </HeroReveal>

            {trustIndicators.length > 0 && (
              <HeroReveal delay={HERO_DELAYS.trust} className="mt-10">
                {shouldReduceMotion ? (
                  <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                    {trustIndicators.map((item) => (
                      <li key={item.label}>
                        <TrustBadge indicator={item} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <m.ul
                    className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
                    initial="hidden"
                    animate="show"
                    variants={{
                      hidden: {},
                      show: {
                        transition: { staggerChildren: 0.08, delayChildren: 0 },
                      },
                    }}
                  >
                    {trustIndicators.map((item) => (
                      <m.li
                        key={item.label}
                        variants={heroSlideUpVariants}
                        transition={buildHeroTransition(0, 0.5)}
                      >
                        <TrustBadge indicator={item} />
                      </m.li>
                    ))}
                  </m.ul>
                )}
              </HeroReveal>
            )}
          </div>

          <HeroReveal delay={HERO_DELAYS.card} variant="right">
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <UploadPromptCard />
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}

function UploadPromptCard() {
  return (
    <div className="surface-card p-6 sm:p-8">
      <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          <GlassesIcon className="h-7 w-7" />
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-950">Photo Repair Request</p>
          <p className="text-sm text-gray-600">Get a specialist callback fast</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-dashed border-brand-200 bg-brand-50/60 px-6 py-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
          <CameraIcon className="h-8 w-8 text-brand-600" />
        </div>
        <p className="mt-4 text-base font-semibold text-gray-900">
          Upload a photo of your damaged glasses
        </p>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          Show broken hinges, cracked frames, or loose parts so we can assess
          your repair before you visit.
        </p>
        <Link
          href="/contact#repair-request"
          className="btn-primary mt-6 w-full sm:w-auto"
        >
          Start Repair Request
        </Link>
      </div>

      <p className="mt-5 text-center text-sm text-gray-500">
        Prefer to talk? Call{" "}
        <a
          href={PHONE_HREF}
          className="font-semibold text-brand-700 hover:text-brand-800"
        >
          {CONTACT_INFO.phone}
        </a>
      </p>
    </div>
  );
}

function TrustBadge({ indicator }: { indicator: HeroTrustIndicator }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/6 px-4 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white">
        <TrustIcon icon={indicator.icon} />
      </span>
      <span className="text-sm font-medium text-white sm:text-base">{indicator.label}</span>
    </div>
  );
}

function CtaLink({
  href,
  label,
  variant,
  showPhoneIcon,
}: {
  href: string;
  label: string;
  variant: "secondary" | "conversion-outline";
  showPhoneIcon?: boolean;
}) {
  const isExternal = href.startsWith("tel:") || href.startsWith("http");

  const className = cn(
    "inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-xl px-8 text-lg font-bold transition-colors",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variant === "secondary" && "btn-secondary",
    variant === "conversion-outline" &&
      cn(
        "border-2 border-white/80 bg-transparent text-white hover:bg-white/10",
        "focus-visible:outline-white"
      )
  );

  const content = (
    <>
      {showPhoneIcon && <PhoneIcon className="h-5 w-5 shrink-0" />}
      {label}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

function TrustIcon({ icon }: { icon?: HeroTrustIndicator["icon"] }) {
  switch (icon) {
    case "location":
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      );
    case "clock":
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "expert":
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      );
  }
}

function GlassesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12c0-1.5.75-3 2.25-3s2.25 1.5 2.25 3-.75 3-2.25 3-2.25-1.5-2.25-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 12c0-1.5.75-3 2.25-3s2.25 1.5 2.25 3-.75 3-2.25 3-2.25-1.5-2.25-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12h10.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 9V6.75A2.25 2.25 0 014.5 4.5h1.5M21.75 9V6.75A2.25 2.25 0 0019.5 4.5h-1.5" />
    </svg>
  );
}

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}
