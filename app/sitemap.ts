import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/resume", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/work", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/work/school-erp", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/work/atlas", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/work/nexus", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/hire", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/services", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/notes", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/notes/pc-build-guide-1", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/notes/pc-build-guide-2", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/notes/pc-build-guide-3", changeFrequency: "yearly" as const, priority: 0.5 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}