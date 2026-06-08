import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";
import { createServiceMetadata } from "@/lib/metadata";
import { SERVICE_PAGES } from "@/lib/service-pages";

const content = SERVICE_PAGES["sunglasses-repair"];

export const metadata: Metadata = createServiceMetadata(
  content.title,
  "Professional sunglasses repair in Edmonton for all brands. Hinge fixes, temple repair, nose pads, and designer frame restoration — fast local service.",
  content.slug
);

export default function SunglassesRepairPage() {
  return <ServicePageLayout content={content} />;
}
