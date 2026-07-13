import { sanityFetch } from "@/sanity/lib/fetch";
import { mapPortfolioItem } from "@/lib/mappers";
import { demoPortfolioCategories, demoPortfolioItems } from "@/lib/demo-data";
import type { PortfolioCategory, PortfolioItem } from "@/types/sanity";
import type { PortfolioCategoryView, PortfolioItemView } from "@/types/content";

export const ITEM_FIELDS = `{
  _id, title, "slug": slug.current, makeupType, description, photographer, model, date,
  order, featured, active, mainImage, video{ asset->{ url } }, additionalImages,
  "category": category->{ "title": title, "slug": slug.current }
}`;

export async function getPortfolioItems(): Promise<PortfolioItemView[]> {
  const data = await sanityFetch<PortfolioItem[]>({
    query: `*[_type == "portfolioItem" && active != false] | order(order asc) ${ITEM_FIELDS}`,
    tags: ["portfolioItem"],
  });
  if (!data || data.length === 0) return demoPortfolioItems;
  return data.map(mapPortfolioItem);
}

export async function getFeaturedPortfolioItems(limit = 8): Promise<PortfolioItemView[]> {
  const items = await getPortfolioItems();
  const featured = items.filter((i) => i.featured);
  return (featured.length > 0 ? featured : items).slice(0, limit);
}

export async function getPortfolioCategories(): Promise<PortfolioCategoryView[]> {
  const data = await sanityFetch<PortfolioCategory[]>({
    query: `*[_type == "portfolioCategory"] | order(order asc) { _id, title, "slug": slug.current }`,
    tags: ["portfolioCategory"],
  });
  if (!data || data.length === 0) return demoPortfolioCategories;
  return data.map((c) => ({ id: c._id, title: c.title, slug: c.slug }));
}
