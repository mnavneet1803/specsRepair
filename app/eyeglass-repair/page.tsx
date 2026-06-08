import type { Metadata } from "next";
import ServicePageLayout from "@/components/ServicePageLayout";
import { createServiceMetadata } from "@/lib/metadata";
import { SERVICE_PAGES } from "@/lib/service-pages";

const content = SERVICE_PAGES["eyeglass-repair"];

export const metadata: Metadata = createServiceMetadata(
  content.title,
  "Expert eyeglass repair and glasses repair in Edmonton. Hinges, screws, nose pads, frame alignment, and prescription frame restoration on Whyte Ave.",
  content.slug
);

export default function EyeglassRepairPage() {
  return <ServicePageLayout content={content} />;
}
