import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/metadata";

const ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/eyeglass-repair", changeFrequency: "monthly", priority: 0.85 },
  { path: "/sunglasses-repair", changeFrequency: "monthly", priority: 0.85 },
  { path: "/frame-repair", changeFrequency: "monthly", priority: 0.85 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
