"use client";

import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/HeroSection";
import { SectionReveal, StaggerContainer } from "@/components/motion";
import RepairRequestForm from "@/components/RepairRequestForm";
import WhyChooseUs from "@/components/WhyChooseUs";
import type { ServicePageContent } from "@/types";

interface ServicePageLayoutProps {
  content: ServicePageContent;
}

export default function ServicePageLayout({ content }: ServicePageLayoutProps) {
  return (
    <>
      <HeroSection
        title={content.title}
        subtitle={content.heroSubtitle}
        ctaLabel="Get a Quote"
        ctaHref="/contact"
      />

      <section className="section section--canvas">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionReveal>
              <h2 className="section-heading">What We Repair</h2>
              <StaggerContainer
                className="mt-8 space-y-4"
                staggerDelay={0.05}
                role="list"
              >
                {content.services.map((service) => (
                  <div
                    key={service}
                    role="listitem"
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {service}
                  </div>
                ))}
              </StaggerContainer>
            </SectionReveal>

            <SectionReveal delay={0.08}>
              <h2 className="section-heading">Request This Repair</h2>
              <p className="section-subheading">
                Tell us about your glasses and we&apos;ll provide an estimate.
              </p>
              <div className="mt-8">
                <RepairRequestForm
                  defaultRepairDescription={`I need help with ${content.title}. `}
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <FAQSection faqs={content.faqs} />
      <ContactSection />
    </>
  );
}
