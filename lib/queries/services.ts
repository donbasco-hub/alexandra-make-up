import { sanityFetch } from "@/sanity/lib/fetch";
import { mapService } from "@/lib/mappers";
import { demoServices } from "@/lib/demo-data";
import type { Service } from "@/types/sanity";
import type { ServiceView } from "@/types/content";

const SERVICE_FIELDS = `{
  _id, name, "slug": slug.current, shortDescription, longDescription,
  benefits, included, recommendations, price, currency, pricePrefix, duration,
  order, featured, active, mainImage, secondaryImage, video{ asset->{ url } },
  beforeImage, afterImage, gallery, seo
}`;

export async function getServices(): Promise<ServiceView[]> {
  const data = await sanityFetch<Service[]>({
    query: `*[_type == "service" && active != false] | order(order asc) ${SERVICE_FIELDS}`,
    tags: ["service"],
  });
  if (!data || data.length === 0) return demoServices;
  return data.map(mapService);
}

export async function getServiceBySlug(slug: string): Promise<ServiceView | null> {
  const data = await sanityFetch<Service>({
    query: `*[_type == "service" && slug.current == $slug][0] ${SERVICE_FIELDS}`,
    params: { slug },
    tags: [`service:${slug}`],
  });
  if (data) return mapService(data);
  return demoServices.find((s) => s.slug === slug) ?? null;
}

export async function getAllServiceSlugs(): Promise<string[]> {
  const data = await sanityFetch<string[]>({
    query: `*[_type == "service" && active != false].slug.current`,
    tags: ["service"],
  });
  if (!data || data.length === 0) return demoServices.map((s) => s.slug);
  return data;
}
