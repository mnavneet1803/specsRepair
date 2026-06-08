export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  href: string;
  icon:
    | "frame"
    | "sunglasses"
    | "nose-pad"
    | "screw"
    | "alignment"
    | "lens"
    | "general";
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: "camera" | "submit" | "review" | "contact" | "location";
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: string[];
}

export interface RepairRequestFormData {
  name: string;
  email: string;
  phone: string;
  repairDescription: string;
}

export interface RepairRequestFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  repairDescription?: string;
  image?: string;
}

export interface HeroTrustIndicator {
  label: string;
  icon?: "location" | "clock" | "expert";
}

export interface HeroSectionProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  trustIndicators?: HeroTrustIndicator[];
  variant?: "default" | "conversion";
}

export interface ServicePageContent {
  slug: string;
  title: string;
  description: string;
  heroSubtitle: string;
  services: string[];
  faqs: FAQItem[];
}
