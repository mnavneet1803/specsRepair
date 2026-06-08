import type { Metadata } from "next";
import dynamic from "next/dynamic";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import {
  FAQSectionSkeleton,
  GallerySectionSkeleton,
  ReviewsSectionSkeleton,
} from "@/components/loading";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { HERO_TRUST_INDICATORS, HOME_FAQS, PHONE_HREF } from "@/lib/constants";
import { homeMetadata } from "@/lib/metadata";

const RepairGallerySection = dynamic(
  () => import("@/components/RepairGallerySection"),
  { loading: () => <GallerySectionSkeleton /> }
);

const ReviewsSection = dynamic(
  () => import("@/components/ReviewsSection"),
  { loading: () => <ReviewsSectionSkeleton /> }
);

const FAQSection = dynamic(() => import("@/components/FAQSection"), {
  loading: () => <FAQSectionSkeleton />,
});

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <HeroSection
        variant="conversion"
        title="Broken Glasses? Get Professional Repair Assistance in Edmonton"
        subtitle="Upload a photo of your damaged eyeglasses or sunglasses and our repair specialist will contact you."
        ctaLabel="Request Repair"
        ctaHref="/contact#repair-request"
        secondaryCtaLabel="Call Now"
        secondaryCtaHref={PHONE_HREF}
        trustIndicators={HERO_TRUST_INDICATORS}
      />
      <ServicesSection />
      <HowItWorks />
      <RepairGallerySection />
      <WhyChooseUs />
      <ReviewsSection />
      <FAQSection faqs={HOME_FAQS} />
      <ContactSection />
    </>
  );
}
