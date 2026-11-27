import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/** Every public page, so search engines find the case studies, not just the home page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/content", "/about", "/contact", "/cv", "/certificates"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
