import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CourseCard } from "@/components/sections/CourseCard";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getCourses } from "@/lib/queries/courses";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Cursuri de make-up",
    fallbackDescription:
      "Cursuri de automachiaj, perfecționare și machiaj profesional în Râmnicu Vâlcea — grupe restrânse, atenție reală.",
    path: "/cursuri",
  });
}

export default async function CursuriPage() {
  const courses = await getCourses();

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Cursuri", path: "/cursuri" },
        ])}
      />
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Cursuri"
            title="Învață machiajul, pas cu pas"
            intro="De la automachiaj, la perfecționare individuală și pregătire profesională — cursuri practice, în grupe restrânse."
          />

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {courses.map((course, i) => (
              <Reveal key={course.id} delay={i * 0.08}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
