import type { MetadataRoute } from "next";

import { experience, projects } from "@/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...experience.map(({ slug }) => `/work/${slug}/`),
    ...projects.map(({ slug }) => `/projects/${slug}/`),
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
