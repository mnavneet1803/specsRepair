"use client";

import { SectionReveal, StaggerContainer } from "@/components/motion";
import {
  CONTACT_DIRECTIONS_URL,
  CONTACT_INFO,
  CONTACT_MAP_EMBED_URL,
  PHONE_HREF,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ContactSectionProps {
  title?: string;
  subtitle?: string;
}

export default function ContactSection({
  title = "Visit Us in Edmonton",
  subtitle = "Stop by our Whyte Ave shop or reach out — walk-ins welcome during business hours.",
}: ContactSectionProps) {
  const phoneHref = PHONE_HREF;

  return (
    <section className="section section--white" id="contact">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10 xl:gap-12">
          <StaggerContainer className="space-y-6" staggerDelay={0.07}>
            <ContactDetailCard
              icon="location"
              label="Edmonton Address"
              content={
                <address className="mt-2 not-italic text-base font-medium leading-relaxed text-gray-900 sm:text-lg">
                  {CONTACT_INFO.address}
                </address>
              }
            />

            <ContactDetailCard
              icon="phone"
              label="Phone Number"
              content={
                <a
                  href={phoneHref}
                  className="link-underline mt-2 inline-block text-base font-medium text-gray-900 hover:text-brand-600 sm:text-lg"
                >
                  {CONTACT_INFO.phone}
                </a>
              }
            />

            <ContactDetailCard
              icon="email"
              label="Email"
              content={
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="link-underline mt-2 inline-block break-all text-base font-medium text-gray-900 hover:text-brand-600 sm:text-lg"
                >
                  {CONTACT_INFO.email}
                </a>
              }
            />

            <ContactDetailCard
              icon="hours"
              label="Business Hours"
              content={
                <ul className="mt-2 space-y-2 text-base text-gray-700 sm:text-lg">
                  {CONTACT_INFO.hours.map((hour) => (
                    <li key={hour}>{hour}</li>
                  ))}
                </ul>
              }
            />

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a
                href={phoneHref}
                className="btn-primary min-h-[3.25rem] flex-1 gap-2 px-6 text-base"
              >
                <PhoneIcon className="h-5 w-5 shrink-0" />
                Call Now
              </a>
              <a
                href={CONTACT_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[3.25rem] flex-1 gap-2 px-6 text-base"
              >
                <DirectionsIcon className="h-5 w-5 shrink-0" />
                Directions
              </a>
            </div>
          </StaggerContainer>

          <SectionReveal
            className="relative min-h-[320px] overflow-hidden rounded-2xl border border-gray-200/80 shadow-soft sm:min-h-[400px] lg:min-h-[520px] lg:h-full"
            delay={0.08}
          >
            <iframe
              title={`Map showing ${CONTACT_INFO.address}`}
              src={CONTACT_MAP_EMBED_URL}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

function ContactDetailCard({
  icon,
  label,
  content,
}: {
  icon: "location" | "phone" | "email" | "hours";
  label: string;
  content: ReactNode;
}) {
  return (
    <div className="card-interactive surface-card-muted flex gap-4 p-5 sm:p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        <ContactIcon icon={icon} className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="eyebrow text-brand-700">{label}</h3>
        {content}
      </div>
    </div>
  );
}

function ContactIcon({
  icon,
  className,
}: {
  icon: "location" | "phone" | "email" | "hours";
  className?: string;
}) {
  switch (icon) {
    case "location":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      );
    case "phone":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      );
    case "email":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      );
    case "hours":
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
  }
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function DirectionsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
    </svg>
  );
}
