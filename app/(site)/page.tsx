import type { Metadata } from "next";

import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { EditorialStory } from "@/components/sections/EditorialStory";
import { CoursesGrid } from "@/components/sections/CoursesGrid";
import { GallerySelection } from "@/components/sections/GallerySelection";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { BookingProcess } from "@/components/sections/BookingProcess";
import { FaqSection } from "@/components/sections/FaqSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { MapContact } from "@/components/sections/MapContact";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getHomepage } from "@/lib/queries/homepage";
import { getServices } from "@/lib/queries/services";
import { getCourses } from "@/lib/queries/courses";
import { getFeaturedPortfolioItems } from "@/lib/queries/portfolio";
import { getTestimonials } from "@/lib/queries/testimonials";
import { getFaqs } from "@/lib/queries/faq";
import { getContactInfo } from "@/lib/queries/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqJsonLd } from "@/lib/seo/jsonld";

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
  const [homepage, services, courses, portfolioItems, testimonials, faqs, contact] =
    await Promise.all([
      getHomepage(),
      getServices(),
      getCourses(),
      getFeaturedPortfolioItems(),
      getTestimonials(),
      getFaqs(),
      getContactInfo(),
    ]);

  return (
    <>
      <JsonLdScript data={faqJsonLd(faqs)} />
      <Hero homepage={homepage} />
      <AboutIntro homepage={homepage} />
      <ServicesGrid homepage={homepage} services={services.slice(0, 4)} />
      <EditorialStory homepage={homepage} />
      <CoursesGrid homepage={homepage} courses={courses.slice(0, 3)} />
      <GallerySelection title={homepage.galleryTitle} items={portfolioItems} />
      <BeforeAfter homepage={homepage} />
      <Testimonials testimonials={testimonials} />
      <BookingProcess homepage={homepage} />
      <FaqSection faqs={faqs} />
      <InstagramSection title={homepage.instagramTitle} items={portfolioItems} contact={contact} />
      <MapContact contact={contact} />
      <FinalCta homepage={homepage} />
    </>
  );
}
