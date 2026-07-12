import { sanityFetch } from "@/sanity/lib/fetch";
import { mapFaq } from "@/lib/mappers";
import { demoFaqs } from "@/lib/demo-data";
import type { Faq } from "@/types/sanity";
import type { FaqView } from "@/types/content";

export async function getFaqs(): Promise<FaqView[]> {
  const data = await sanityFetch<Faq[]>({
    query: `*[_type == "faq" && active != false] | order(order asc) {
      _id, question, answer, category, order, active
    }`,
    tags: ["faq"],
  });
  if (!data || data.length === 0) return demoFaqs;
  return data.map(mapFaq);
}
