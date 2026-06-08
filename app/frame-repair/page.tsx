import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";
import { createServiceMetadata } from "@/lib/metadata";
import { SERVICE_PAGES } from "@/lib/service-pages";

const content = SERVICE_PAGES["frame-repair"];

export const metadata: Metadata = createServiceMetadata(
  content.title,
  "Frame repair and eyewear repair in Edmonton. Metal welding, acetate fixes, bridge repair, and structural frame restoration by local specialists.",
  content.slug
);

export default function FrameRepairPage() {
  return <ServicePageLayout content={content} />;
}
