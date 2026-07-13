import type { Metadata } from "next";

import { HeroCinematic } from "@/components/homepage/HeroCinematic";
import { Manifesto } from "@/components/homepage/Manifesto";
import { FaceScene } from "@/components/homepage/FaceScene";
import { EditorialSplit } from "@/components/homepage/EditorialSplit";
import { BeforeAfterEditorial } from "@/components/homepage/BeforeAfterEditorial";
import { BeautyMotionStrip } from "@/components/homepage/BeautyMotionStrip";
import { AcademyEditorial } from "@/components/homepage/AcademyEditorial";
import { PortfolioEditorial } from "@/components/homepage/PortfolioEditorial";
import { ArtistSection } from "@/components/homepage/ArtistSection";
import { CtaStatement } from "@/components/homepage/CtaStatement";
import { LocationEditorial } from "@/components/homepage/LocationEditorial";
import { getHomepage } from "@/lib/queries/homepage";
import { getServices } from "@/lib/queries/services";
import { getCourses } from "@/lib/queries/courses";
import { getFeaturedPortfolioItems } from "@/lib/queries/portfolio";
import { getAboutPage } from "@/lib/queries/about";
import { getContactInfo } from "@/lib/queries/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatPrice } from "@/lib/utils";
import { fontDisplay } from "@/lib/fonts";

export async function generateMetadata(): Promise<Metadata> {
  const homepage = await getHomepage();
  return buildMetadata({
    seo: homepage.seo,
    fallbackTitle:
      "Alexandra Make Up — Machiaj profesional și cursuri de make-up în Râmnicu Vâlcea",
    fallbackDescription:
      "Studio de machiaj profesional și cursuri de make-up în Râmnicu Vâlcea. Machiaj de ocazie, machiaj de mireasă și cursuri de automachiaj și perfecționare.",
    path: "/",
  });
}

export default async function HomePage() {
  const [homepage, services, courses, portfolioItems, about, contact] = await Promise.all([
    getHomepage(),
    getServices(),
    getCourses(),
    getFeaturedPortfolioItems(),
    getAboutPage(),
    getContactInfo(),
  ]);

  const bridal = services.find((s) => s.slug === "machiaj-de-mireasa") ?? services[0];
  const occasion = services.find((s) => s.slug === "machiaj-de-ocazie") ?? services[1];

  return (
    <div className={fontDisplay.variable}>
      <HeroCinematic homepage={homepage} />
      <Manifesto homepage={homepage} />
      <FaceScene homepage={homepage} />

      {bridal ? (
        <EditorialSplit
          eyebrow="Bridal"
          title={homepage.bridalSceneTitle ?? "BRIDAL, REIMAGINED"}
          tagline={homepage.bridalSceneTagline}
          subtitle={bridal.name}
          description={bridal.shortDescription}
          meta={`${formatPrice(bridal.price, bridal.currency, bridal.pricePrefix)} · ${bridal.duration}`}
          image={bridal.mainImage}
          href={`/servicii/${bridal.slug}`}
          ctaLabel="Descoperă serviciul"
          tone="light"
        />
      ) : null}

      {occasion ? (
        <EditorialSplit
          eyebrow="Occasion"
          title={homepage.occasionSceneTitle ?? "YOUR MOMENT. AMPLIFIED."}
          tagline={homepage.occasionSceneTagline}
          subtitle={occasion.name}
          description={occasion.shortDescription}
          meta={`${formatPrice(occasion.price, occasion.currency, occasion.pricePrefix)} · ${occasion.duration}`}
          image={occasion.mainImage}
          href={`/servicii/${occasion.slug}`}
          ctaLabel="Descoperă serviciul"
          reverse
          tone="light"
        />
      ) : null}

      <BeforeAfterEditorial homepage={homepage} />
      <BeautyMotionStrip homepage={homepage} />
      <AcademyEditorial title={homepage.coursesTitle} tagline={homepage.coursesIntro} courses={courses.slice(0, 3)} />
      <PortfolioEditorial title={homepage.galleryTitle} items={portfolioItems} />
      <ArtistSection about={about} />
      <CtaStatement homepage={homepage} />
      <LocationEditorial contact={contact} />
    </div>
  );
}
