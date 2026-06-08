import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import RepairRequestForm from "@/components/RepairRequestForm";
import { contactMetadata } from "@/lib/metadata";

export const metadata: Metadata = contactMetadata;

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="Request a repair quote, ask a question, or find our Edmonton location."
        ctaLabel="Call Us"
        ctaHref="tel:7805550123"
      />
      <section className="py-20 scroll-mt-24" id="repair-request">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div>
              <h2 className="section-heading">Request a Repair</h2>
              <p className="section-subheading">
                Fill out the form and we&apos;ll get back to you within one
                business day.
              </p>
              <div className="mt-8">
                <RepairRequestForm />
              </div>
            </div>
            <HowItWorks
              variant="sidebar"
              title="What Happens Next"
              subtitle="Five simple steps from photo to repair — no confusion, no hassle."
            />
          </div>
        </div>
      </section>
      <ContactSection />
      <FAQSection
        title="Before You Visit"
        subtitle="Helpful info for first-time customers."
        faqs={[
          {
            question: "Do I need an appointment?",
            answer:
              "Walk-ins are welcome during store hours. For complex repairs, calling ahead helps us prepare.",
          },
          {
            question: "What should I bring?",
            answer:
              "Bring your damaged glasses and any loose parts. If you have a previous repair receipt, that helps too.",
          },
        ]}
      />
    </>
  );
}
