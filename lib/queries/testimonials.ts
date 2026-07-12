import { sanityFetch } from "@/sanity/lib/fetch";
import { mapTestimonial } from "@/lib/mappers";
import { demoTestimonials } from "@/lib/demo-data";
import type { Testimonial } from "@/types/sanity";
import type { TestimonialView } from "@/types/content";

export async function getTestimonials(): Promise<TestimonialView[]> {
  const data = await sanityFetch<Testimonial[]>({
    query: `*[_type == "testimonial" && active != false] | order(order asc) {
      _id, clientName, quote, rating, context, photo, isDemoContent, order, active
    }`,
    tags: ["testimonial"],
  });
  if (!data || data.length === 0) return demoTestimonials;
  return data.map(mapTestimonial);
}
