import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PUBLIC_ROUTES = [
  { path: "", priority: 1 },
  { path: "/business", priority: 0.8 },
  { path: "/distribution", priority: 0.8 },
  { path: "/label", priority: 0.8 },
  { path: "/track", priority: 0.8 },
  { path: "/demos", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return PUBLIC_ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
