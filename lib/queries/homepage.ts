import { sanityFetch } from "@/sanity/lib/fetch";
import { mapHomepage } from "@/lib/mappers";
import { demoHomepage } from "@/lib/demo-data";
import { COURSE_FIELDS } from "@/lib/queries/courses";
import { ITEM_FIELDS } from "@/lib/queries/portfolio";
import type { Homepage } from "@/types/sanity";
import type { HomepageView } from "@/types/content";

export async function getHomepage(): Promise<HomepageView> {
  const data = await sanityFetch<Homepage>({
    query: `*[_type == "homepage"][0]{
      showManifest, showFace, showBridal, showOccasion, showBeforeAfter, showBeautyMotion,
      showAcademy, showPortfolio, showArtist, showFinalCta, showLocation,
      heroTitle, heroSubtitle, heroImage, heroImageMobile,
      heroVideo{ asset->{ url } }, heroVideoMobile{ asset->{ url } },
      heroVideoEnabled, heroTextPosition, heroOverlay,
      heroEditionCode, heroMicrotext,
      heroPrimaryCta, heroSecondaryCta,
      introTitle, introText, introImage,
      servicesTitle, servicesIntro,
      editorialTitle, editorialText, editorialImage,
      bridalSceneTitle, bridalSceneTagline, occasionSceneTitle, occasionSceneTagline,
      detailGallery,
      coursesTitle, coursesIntro,
      academyVideo{ asset->{ url } }, academyImage,
      "academySelectedCourses": academySelectedCourses[]-> ${COURSE_FIELDS},
      galleryTitle, gallerySubtitle,
      "portfolioSelectedItems": portfolioSelectedItems[]-> ${ITEM_FIELDS},
      processTitle, processSteps,
      instagramTitle,
      finalCtaTitle, finalCtaText, finalCtaImage, finalCtaVideo{ asset->{ url } },
      beforeAfterTitle, beforeAfterIntro, beforeAfterPairs,
      seo
    }`,
    tags: ["homepage"],
  });
  return data ? mapHomepage(data) : demoHomepage;
}
