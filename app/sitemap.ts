import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo/site";
import { getAllServiceSlugs } from "@/lib/queries/services";
import { getAllCourseSlugs } from "@/lib/queries/courses";

const STATIC_ROUTES = [
  "",
  "/servicii",
  "/cursuri",
  "/portofoliu",
  "/despre",
  "/programare",
  "/contact",
  "/politica-de-confidentialitate",
  "/termeni-si-conditii",
  "/politica-cookies",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [serviceSlugs, courseSlugs] = await Promise.all([
    getAllServiceSlugs(),
    getAllCourseSlugs(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${siteUrl}/servicii/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const courseEntries: MetadataRoute.Sitemap = courseSlugs.map((slug) => ({
    url: `${siteUrl}/cursuri/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...serviceEntries, ...courseEntries];
}
