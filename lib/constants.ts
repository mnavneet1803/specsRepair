import type {
  ContactInfo,
  FAQItem,
  GalleryItem,
  HowItWorksStep,
  NavLink,
  Review,
  Service,
  WhyChooseUsItem,
} from "@/types";

export const SITE_NAME = "Edmonton Eyeglass Repair";

export const SITE_DESCRIPTION =
  "Edmonton eyeglass repair, glasses repair, sunglasses repair, eyewear repair, and frame repair. Fast local service on Whyte Ave with walk-ins welcome.";

export const SITE_URL = "https://specsrepair.ca";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Repair Request", href: "/contact#repair-request" },
  { label: "Contact", href: "/contact#contact" },
];

export const PHONE_HREF = "tel:7805550123";

const WHATSAPP_NUMBER_E164 = "17805550123";

export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(
  "Hi, I'd like help with an eyeglass repair in Edmonton."
)}`;

export const HERO_TRUST_INDICATORS = [
  { label: "Local Edmonton Service", icon: "location" as const },
  { label: "Fast Turnaround", icon: "clock" as const },
  { label: "Experienced Repairs", icon: "expert" as const },
];

export const TRUST_BADGES = [
  { id: "local", label: "Local Edmonton Shop" },
  { id: "same-day", label: "Same-Day Repairs" },
  { id: "free-quote", label: "Free Assessment" },
  { id: "rated", label: "5-Star Service" },
] as const;

export const CONTACT_INFO: ContactInfo = {
  phone: "(780) 555-0123",
  email: "hello@specsrepair.ca",
  address: "123 Whyte Ave, Edmonton, AB T6E 1Z8",
  hours: [
    "Monday – Friday: 9:00 AM – 6:00 PM",
    "Saturday: 10:00 AM – 4:00 PM",
    "Sunday: Closed",
  ],
};

export const CONTACT_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT_INFO.address)}`;

export const CONTACT_MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT_INFO.address)}&output=embed`;

export const SERVICES: Service[] = [
  {
    id: "eyeglass-frame-repair",
    title: "Eyeglass Frame Repair",
    description:
      "Restore broken hinges, cracked bridges, and damaged temples on prescription frames.",
    href: "/eyeglass-repair",
    icon: "frame",
  },
  {
    id: "sunglasses-repair",
    title: "Sunglasses Repair",
    description:
      "Fix bent arms, loose hinges, and structural damage on designer and everyday sunglasses.",
    href: "/sunglasses-repair",
    icon: "sunglasses",
  },
  {
    id: "nose-pad-replacement",
    title: "Nose Pad Replacement",
    description:
      "Replace worn or missing nose pads for a comfortable, secure fit on any frame style.",
    href: "/eyeglass-repair",
    icon: "nose-pad",
  },
  {
    id: "screw-replacement",
    title: "Screw Replacement",
    description:
      "Quick replacement of lost or stripped screws to reattach temples and keep frames intact.",
    href: "/eyeglass-repair",
    icon: "screw",
  },
  {
    id: "frame-alignment",
    title: "Frame Alignment",
    description:
      "Professional adjustments so your glasses sit straight, balanced, and comfortable all day.",
    href: "/frame-repair",
    icon: "alignment",
  },
  {
    id: "lens-replacement-assistance",
    title: "Lens Replacement Assistance",
    description:
      "We help coordinate lens replacement and re-seating when lenses are scratched or popped out.",
    href: "/contact#repair-request",
    icon: "lens",
  },
  {
    id: "general-eyewear-repairs",
    title: "General Eyewear Repairs",
    description:
      "From minor tune-ups to full restorations — if you wear it, we can likely repair it.",
    href: "/contact#repair-request",
    icon: "general",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: "Take a photo of your damaged eyewear",
    description:
      "Use your phone to capture clear photos of the damage — broken hinges, cracks, or loose parts.",
    icon: "camera",
  },
  {
    step: 2,
    title: "Submit repair request",
    description:
      "Fill out our simple online form and attach your photo. It only takes a few minutes.",
    icon: "submit",
  },
  {
    step: 3,
    title: "We review the issue",
    description:
      "Our repair specialist examines your photos and determines the best fix for your frames.",
    icon: "review",
  },
  {
    step: 4,
    title: "We contact you with options",
    description:
      "We call or email you with repair options, pricing, and estimated turnaround time.",
    icon: "contact",
  },
  {
    step: 5,
    title: "Visit our Edmonton location",
    description:
      "Bring your glasses to our shop on Whyte Ave. Walk-ins welcome — no appointment needed.",
    icon: "location",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "broken-frame",
    title: "Broken Frame Repair",
    description: "Snapped temple arm welded and refinished to match the original frame.",
    beforeImage: "/images/gallery/broken-frame-before.jpg",
    afterImage: "/images/gallery/broken-frame-after.jpg",
    beforeAlt: "Eyeglass frame with broken temple arm before repair",
    afterAlt: "Eyeglass frame fully restored after broken frame repair",
  },
  {
    id: "bent-frame",
    title: "Bent Frame Repair",
    description: "Warped metal frame straightened and rebalanced for a comfortable fit.",
    beforeImage: "/images/gallery/bent-frame-before.svg",
    afterImage: "/images/gallery/bent-frame-after.svg",
    beforeAlt: "Badly bent eyeglass frame before alignment",
    afterAlt: "Straightened eyeglass frame after bent frame repair",
  },
  {
    id: "nose-pad",
    title: "Nose Pad Replacement",
    description: "Worn silicone pads replaced with new ones for all-day comfort.",
    beforeImage: "/images/gallery/nose-pad-before.svg",
    afterImage: "/images/gallery/nose-pad-after.svg",
    beforeAlt: "Eyeglasses with worn nose pads before replacement",
    afterAlt: "Eyeglasses with new nose pads after replacement",
  },
  {
    id: "sunglasses",
    title: "Sunglasses Repair",
    description: "Loose hinge tightened and temple arm reattached on designer sunglasses.",
    beforeImage: "/images/gallery/sunglasses-before.svg",
    afterImage: "/images/gallery/sunglasses-after.svg",
    beforeAlt: "Damaged sunglasses with loose hinge before repair",
    afterAlt: "Fully repaired sunglasses after hinge and temple fix",
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: "Local Edmonton Experts",
    description:
      "Family-owned and operated in Edmonton with years of experience in optical repairs.",
  },
  {
    title: "Fast Turnaround",
    description:
      "Most common repairs completed same-day or within 48 hours so you're not without your glasses.",
  },
  {
    title: "All Brands Welcome",
    description:
      "We repair designer frames, budget brands, vintage pieces, and everything in between.",
  },
  {
    title: "Fair, Transparent Pricing",
    description:
      "Free assessments and honest quotes before any work begins. No hidden fees.",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Sarah M.",
    rating: 5,
    text: "Fixed my broken Ray-Ban hinge in under an hour. Friendly staff and great price!",
    date: "March 2026",
  },
  {
    id: "2",
    author: "James T.",
    rating: 5,
    text: "Saved my wife's favourite frames when another shop said they were unrepairable. Highly recommend.",
    date: "February 2026",
  },
  {
    id: "3",
    author: "Priya K.",
    rating: 5,
    text: "Quick sunglasses repair before my trip. Professional service and convenient Whyte Ave location.",
    date: "January 2026",
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: "Can broken eyeglasses be repaired?",
    answer:
      "Yes. Most broken eyeglasses can be repaired, including snapped temples, cracked bridges, loose hinges, and missing screws. Our Edmonton repair specialists assess metal, acetate, and titanium frames and restore them using professional optical tools and parts.",
  },
  {
    question: "How much does eyeglass repair cost?",
    answer:
      "Eyeglass repair costs depend on the type of damage. Simple fixes like screw or nose pad replacement often start at a modest flat rate, while frame welding or temple replacement may cost more. We provide a free assessment and upfront quote before any work begins — no hidden fees.",
  },
  {
    question: "How long do repairs take?",
    answer:
      "Most common eyeglass repairs in Edmonton are completed same-day or within 24–48 hours. Straightforward fixes such as screw replacements, nose pad changes, and minor adjustments are often ready while you wait. Complex frame welding or custom parts may take 2–5 business days.",
  },
  {
    question: "Can sunglasses be repaired?",
    answer:
      "Yes. We repair sunglasses of all brands, including designer frames. Common sunglasses repairs include hinge fixes, temple reattachment, nose pad replacement, and frame alignment. Polarized or tinted lenses can be re-seated; lens replacement can be coordinated if needed.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "No appointment is required. Walk-ins are welcome at our Edmonton location during store hours. If you prefer, you can submit a repair request online with a photo and we will contact you with options before you visit.",
  },
];

export const REPAIR_TYPES = [
  "Eyeglass Repair",
  "Sunglasses Repair",
  "Frame Repair",
  "Other",
] as const;
