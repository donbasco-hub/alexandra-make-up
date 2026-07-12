import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { CourseCard } from "@/components/sections/CourseCard";
import type { CourseView, HomepageView } from "@/types/content";

export function CoursesGrid({
  homepage,
  courses,
}: {
  homepage: HomepageView;
  courses: CourseView[];
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Cursuri"
            title={homepage.coursesTitle}
            intro={homepage.coursesIntro}
          />
          <ArrowLink href="/cursuri" className="shrink-0">
            Toate cursurile →
          </ArrowLink>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {courses.map((course, i) => (
            <Reveal key={course.id} delay={i * 0.08}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
