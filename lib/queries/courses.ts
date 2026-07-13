import { sanityFetch } from "@/sanity/lib/fetch";
import { mapCourse } from "@/lib/mappers";
import { demoCourses } from "@/lib/demo-data";
import type { Course } from "@/types/sanity";
import type { CourseView } from "@/types/content";

export const COURSE_FIELDS = `{
  _id, title, "slug": slug.current, subtitle, shortDescription, fullDescription,
  benefits, included, kitItems, requirements, curriculum, price, promoPrice, currency,
  duration, format, level, totalSeats, availableSeats, nextStartDate, status, ctaLabel,
  order, featured, active, mainImage, video{ asset->{ url } }, gallery, seo,
  "testimonial": testimonial->{ _id, clientName, quote, rating, context, photo, isDemoContent }
}`;

export async function getCourses(): Promise<CourseView[]> {
  const data = await sanityFetch<Course[]>({
    query: `*[_type == "course" && active != false] | order(order asc) ${COURSE_FIELDS}`,
    tags: ["course"],
  });
  if (!data || data.length === 0) return demoCourses;
  return data.map(mapCourse);
}

export async function getCourseBySlug(slug: string): Promise<CourseView | null> {
  const data = await sanityFetch<Course>({
    query: `*[_type == "course" && slug.current == $slug][0] ${COURSE_FIELDS}`,
    params: { slug },
    tags: [`course:${slug}`],
  });
  if (data) return mapCourse(data);
  return demoCourses.find((c) => c.slug === slug) ?? null;
}

export async function getAllCourseSlugs(): Promise<string[]> {
  const data = await sanityFetch<string[]>({
    query: `*[_type == "course" && active != false].slug.current`,
    tags: ["course"],
  });
  if (!data || data.length === 0) return demoCourses.map((c) => c.slug);
  return data;
}
