import type { ServicePageContent } from "@/types";

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  "eyeglass-repair": {
    slug: "eyeglass-repair",
    title: "Eyeglass Repair",
    description:
      "Expert prescription eyeglass repair in Edmonton. Hinges, screws, nose pads, and more.",
    heroSubtitle:
      "Keep your vision clear with fast, affordable repairs for prescription eyeglasses.",
    services: [
      "Hinge and temple arm repair",
      "Screw replacement and tightening",
      "Nose pad replacement",
      "Lens re-seating and adjustment",
      "Bridge and frame alignment",
    ],
    faqs: [
      {
        question: "Can you repair broken prescription lenses?",
        answer:
          "We handle frame repairs and can coordinate lens replacement with our optical partners if needed.",
      },
      {
        question: "Will my prescription be affected?",
        answer:
          "Structural repairs do not alter your prescription. Lens work is only performed when explicitly requested.",
      },
    ],
  },
  "sunglasses-repair": {
    slug: "sunglasses-repair",
    title: "Sunglasses Repair",
    description:
      "Sunglasses repair services in Edmonton for all brands and styles.",
    heroSubtitle:
      "Restore your favourite sunglasses with professional repairs and quality parts.",
    services: [
      "Temple and hinge repair",
      "Nose pad and pad arm replacement",
      "Lens pop-out and re-seating",
      "Polarized lens replacement referrals",
      "Designer frame restoration",
    ],
    faqs: [
      {
        question: "Do you repair polarized sunglasses?",
        answer:
          "Yes. We repair the frame structure and can refer you for polarized lens replacement if lenses are damaged.",
      },
      {
        question: "Can you match original parts on designer sunglasses?",
        answer:
          "We stock common parts and source OEM-compatible components for major designer brands.",
      },
    ],
  },
  "frame-repair": {
    slug: "frame-repair",
    title: "Frame Repair",
    description:
      "Metal and acetate frame repair in Edmonton. Welding, soldering, and structural fixes.",
    heroSubtitle:
      "Extend the life of your frames with expert metal and plastic frame repair.",
    services: [
      "Metal frame welding and soldering",
      "Acetate arm reattachment",
      "Bridge repair and reinforcement",
      "Temple tip replacement",
      "Vintage frame restoration",
    ],
    faqs: [
      {
        question: "Is frame welding safe for my glasses?",
        answer:
          "Our technicians use precision micro-welding techniques designed specifically for eyewear. Lenses are protected during all metal work.",
      },
      {
        question: "Can severely cracked acetate frames be saved?",
        answer:
          "Many acetate breaks can be bonded with professional-grade adhesives. We'll assess the frame and advise if repair is viable.",
      },
    ],
  },
};
