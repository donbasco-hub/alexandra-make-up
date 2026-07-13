import { sanityFetch } from "@/sanity/lib/fetch";
import { mapAboutPage } from "@/lib/mappers";
import { demoAboutPage } from "@/lib/demo-data";
import type { AboutPage } from "@/types/sanity";
import type { AboutPageView } from "@/types/content";

export async function getAboutPage(): Promise<AboutPageView> {
  const data = await sanityFetch<AboutPage>({
    query: `*[_type == "aboutPage"][0]{
      pageTitle, intro, story, values, studioDescription,
      portrait, portraitSecondary, signatureImage, behindTheScenesVideo{ asset->{ url } },
      studioGallery, seo
    }`,
    tags: ["aboutPage"],
  });
  return data ? mapAboutPage(data) : demoAboutPage;
}
