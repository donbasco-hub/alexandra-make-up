import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/forms/BookingForm";
import { CourseInterestForm } from "@/components/forms/CourseInterestForm";
import { BookingProcess } from "@/components/sections/BookingProcess";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getServices } from "@/lib/queries/services";
import { getCourses } from "@/lib/queries/courses";
import { getHomepage } from "@/lib/queries/homepage";
import { getFaqs } from "@/lib/queries/faq";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Programare",
    fallbackDescription:
      "Solicită o programare pentru machiaj sau înscrie-te la un curs de make-up la studioul Alexandra Make Up din Râmnicu Vâlcea.",
    path: "/programare",
  });
}

interface PageProps {
  searchParams: Promise<{ serviciu?: string; curs?: string }>;
}

export default async function ProgramarePage({ searchParams }: PageProps) {
  const { serviciu, curs } = await searchParams;
  const [services, courses, homepage, faqs] = await Promise.all([
    getServices(),
    getCourses(),
    getHomepage(),
    getFaqs(),
  ]);

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Programare", path: "/programare" },
        ])}
      />
      <JsonLdScript data={faqJsonLd(faqs)} />

      <section id="serviciu" className="scroll-mt-24 py-16 md:py-24">
        <Container className="max-w-2xl">
          <SectionHeading
            eyebrow="Programare"
            title="Solicită un machiaj"
            intro="Completează formularul și te contactăm pentru a confirma data și ora."
          />
          <div className="mt-10">
            <BookingForm services={services} defaultService={serviciu} />
          </div>
        </Container>
      </section>

      <section id="curs" className="bg-ivory scroll-mt-24 py-16 md:py-24">
        <Container className="max-w-2xl">
          <SectionHeading
            eyebrow="Cursuri"
            title="Înscrie-te la un curs"
            intro="Spune-ne ce curs te interesează și revenim cu toate detaliile."
          />
          <div className="mt-10">
            <CourseInterestForm courses={courses} defaultCourse={curs} />
          </div>
        </Container>
      </section>

      <BookingProcess homepage={homepage} />
      <FaqSection faqs={faqs} />
    </>
  );
}
