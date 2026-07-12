import { sanityFetch } from "@/sanity/lib/fetch";
import { mapHomepage } from "@/lib/mappers";
import { demoHomepage } from "@/lib/demo-data";
import type { Homepage } from "@/types/sanity";
import type { HomepageView } from "@/types/content";

export async function getHomepage(): Promise<HomepageView> {
  const data = await sanityFetch<Homepage>({
    query: `*[_type == "homepage"][0]{
      heroTitle, heroSubtitle, heroImage, heroVideo{ asset->{ url } },
      heroPrimaryCta, heroSecondaryCta,
      introTitle, introText, introImage,
      servicesTitle, servicesIntro,
      editorialTitle, editorialText, editorialImage,
      coursesTitle, coursesIntro,
      galleryTitle,
      processTitle, processSteps,
      instagramTitle,
      finalCtaTitle, finalCtaText,
      beforeAfterTitle, beforeAfterIntro, beforeAfterPairs,
      seo
    }`,
    tags: ["homepage"],
  });
  return data ? mapHomepage(data) : demoHomepage;
}
