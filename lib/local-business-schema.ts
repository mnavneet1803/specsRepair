import { CONTACT_INFO, SERVICES, SITE_NAME } from "@/lib/constants";
import { getSiteUrl } from "@/lib/metadata";

function parseHoursToSchema() {
  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ];
}

export function buildLocalBusinessSchema() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Optician"],
    "@id": `${siteUrl}/#localbusiness`,
    name: SITE_NAME,
    description:
      "Professional eyeglass repair, glasses repair, sunglasses repair, eyewear repair, and frame repair in Edmonton, Alberta.",
    url: siteUrl,
    telephone: `+1-${CONTACT_INFO.phone.replace(/\D/g, "")}`,
    email: CONTACT_INFO.email,
    image: `${siteUrl}/opengraph-image`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Whyte Ave",
      addressLocality: "Edmonton",
      addressRegion: "AB",
      postalCode: "T6E 1Z8",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 53.5182,
      longitude: -113.4989,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Edmonton",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Alberta",
        },
      },
    ],
    openingHoursSpecification: parseHoursToSchema(),
    hasMap: `${siteUrl}/contact#contact`,
    knowsAbout: [
      "Eyeglass Repair Edmonton",
      "Glasses Repair Edmonton",
      "Sunglasses Repair Edmonton",
      "Eyewear Repair Edmonton",
      "Frame Repair Edmonton",
    ],
    makesOffer: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        areaServed: "Edmonton, AB",
        url: `${siteUrl}${service.href}`,
      },
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/contact#repair-request`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      name: "Request Repair",
    },
  };
}
