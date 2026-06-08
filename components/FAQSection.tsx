"use client";

import { useId, useState } from "react";
import { SectionReveal, StaggerContainer } from "@/components/motion";
import { buildFaqPageSchema } from "@/lib/faq-schema";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types";

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FAQItem[];
  includeSchema?: boolean;
}

export default function FAQSection({
  title = "Frequently Asked Questions",
  subtitle = "Answers to common questions about eyeglass and sunglasses repair in Edmonton.",
  faqs,
  includeSchema = true,
}: FAQSectionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function togglePanel(index: number) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section
      className="section section--muted"
      id="faq"
      aria-labelledby={`${baseId}-heading`}
    >
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqPageSchema(faqs)),
          }}
        />
      )}

      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">FAQ</p>
          <h2 id={`${baseId}-heading`} className="section-heading mt-4">
            {title}
          </h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        <StaggerContainer className="mx-auto mt-12 max-w-3xl" staggerDelay={0.06}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-button-${index}`;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <article
                key={faq.question}
                className={cn(
                  "border-b border-gray-200 transition-colors duration-200 last:border-b-0",
                  isOpen && "bg-white/50"
                )}
              >
                <h3 className="text-lg sm:text-xl">
                  <button
                    type="button"
                    id={buttonId}
                    className={cn(
                      "flex w-full items-start justify-between gap-4 rounded-lg py-5 text-left",
                      "text-base font-bold text-gray-900 transition-colors duration-200 sm:text-lg",
                      "hover:text-brand-800",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
                      isOpen && "text-brand-800"
                    )}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => togglePanel(index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronIcon
                      className={cn(
                        "mt-1 h-5 w-5 shrink-0 text-brand-600 transition-transform duration-300 ease-out",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className="faq-accordion-panel"
                  data-open={isOpen}
                >
                  <div className="overflow-hidden">
                    <p
                      className={cn(
                        "pb-5 text-base leading-relaxed text-gray-700 transition-opacity duration-300 ease-out sm:text-lg",
                        isOpen ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
      />
    </svg>
  );
}
