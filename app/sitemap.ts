import type { MetadataRoute } from "next";
import { caseStudies, seo } from "@/content";

const pages = [
  seo.home,
  seo.projects,
  ...caseStudies.map(({ slug, lastModified }) => ({
    path: `/projects/${slug}`,
    lastModified,
  })),
  seo.research,
  seo.privacy,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: new URL(page.path, seo.siteUrl).href,
    lastModified: page.lastModified,
    changeFrequency: page.path === "/" ? "monthly" : "yearly",
    priority: page.path === "/" ? 1 : page.path === "/privacy" ? 0.2 : 0.8,
  }));
}
