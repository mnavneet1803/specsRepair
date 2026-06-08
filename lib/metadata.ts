import type { Metadata } from "next";
import { CONTACT_INFO, SITE_NAME, SITE_URL } from "@/lib/constants";

export const SEO_KEYWORDS = [
  "Eyeglass Repair Edmonton",
  "Glasses Repair Edmonton",
  "Sunglasses Repair Edmonton",
  "Eyewear Repair Edmonton",
  "Frame Repair Edmonton",
  "prescription glasses repair Edmonton",
  "eyeglass frame repair Edmonton",
  "local eyeglass repair shop",
] as const;

const DEFAULT_OG_IMAGE = "/opengraph-image";

const ROOT_DESCRIPTION =
  "Professional eyeglass repair, glasses repair, sunglasses repair, eyewear repair, and frame repair in Edmonton, AB. Fast local service on Whyte Ave — walk-ins welcome.";

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (envUrl || SITE_URL).replace(/\/$/, "");
}

function buildSocialMetadata(
  title: string,
  description: string,
  url: string,
  siteUrl: string
): Pick<Metadata, "openGraph" | "twitter"> {
  const ogImage = `${siteUrl}${DEFAULT_OG_IMAGE}`;

  return {
    openGraph: {
      type: "website",
      locale: "en_CA",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — professional eyeglass repair in Edmonton, Alberta`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [...SEO_KEYWORDS],
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    ...buildSocialMetadata(title, description, url, siteUrl),
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Eyeglass Repair Edmonton | Glasses & Sunglasses Repair",
    template: `%s | ${SITE_NAME}`,
  },
  description: ROOT_DESCRIPTION,
  keywords: [...SEO_KEYWORDS],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Eyewear Repair",
  alternates: {
    canonical: getSiteUrl(),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "CA-AB",
    "geo.placename": "Edmonton",
  },
  ...buildSocialMetadata(
    "Eyeglass Repair Edmonton | Glasses & Sunglasses Repair",
    ROOT_DESCRIPTION,
    getSiteUrl(),
    getSiteUrl()
  ),
};

export const homeMetadata = createPageMetadata({
  title: "Eyeglass Repair Edmonton | Glasses & Sunglasses Repair",
  description:
    "Edmonton eyeglass repair specialists for glasses, sunglasses, frames, and eyewear. Upload a photo for a free assessment. Fast turnaround on Whyte Ave — call or walk in today.",
  path: "/",
});

export const contactMetadata = createPageMetadata({
  title: "Contact Us | Eyeglass Repair Edmonton",
  description:
    "Contact Edmonton Eyeglass Repair for glasses repair, sunglasses repair, and frame repair quotes. Visit our Whyte Ave location or submit a repair request online.",
  path: "/contact",
});

export function createServiceMetadata(
  serviceTitle: string,
  description: string,
  slug: string
): Metadata {
  const keywordMap: Record<string, string[]> = {
    "eyeglass-repair": [
      "Eyeglass Repair Edmonton",
      "Glasses Repair Edmonton",
      "prescription glasses repair Edmonton",
    ],
    "sunglasses-repair": [
      "Sunglasses Repair Edmonton",
      "designer sunglasses repair Edmonton",
    ],
    "frame-repair": [
      "Frame Repair Edmonton",
      "Eyewear Repair Edmonton",
      "metal frame repair Edmonton",
    ],
  };

  return createPageMetadata({
    title: `${serviceTitle} Edmonton`,
    description,
    path: `/${slug}`,
    keywords: [...new Set([...(keywordMap[slug] ?? []), ...SEO_KEYWORDS])],
  });
}

export const businessPhone = CONTACT_INFO.phone.replace(/\D/g, "");
