import type { MetadataRoute } from "next";

import { education, experience, projects } from "@/content";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...education.map(({ slug }) => `/education/${slug}/`),
    ...experience.map(({ slug }) => `/work/${slug}/`),
    ...projects.map(({ slug }) => `/projects/${slug}/`),
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
