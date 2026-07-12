import { sanityFetch } from "@/sanity/lib/fetch";
import { mapLegalPage } from "@/lib/mappers";
import { demoLegalPages } from "@/lib/demo-data";
import type { LegalPage } from "@/types/sanity";
import type { LegalPageView } from "@/types/content";

const FIELDS = `{ _id, title, "slug": slug.current, lastUpdated, isModelContent, body }`;

export async function getLegalPageBySlug(slug: string): Promise<LegalPageView | null> {
  const data = await sanityFetch<LegalPage>({
    query: `*[_type == "legalPage" && slug.current == $slug][0] ${FIELDS}`,
    params: { slug },
    tags: [`legalPage:${slug}`],
  });
  if (data) return mapLegalPage(data);
  return demoLegalPages.find((p) => p.slug === slug) ?? null;
}
