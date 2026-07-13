import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";

import { Container } from "@/components/ui/Container";
import { FigureImage } from "@/components/ui/FigureImage";
import { PriceTag } from "@/components/ui/PriceTag";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getAllCourseSlugs, getCourseBySlug } from "@/lib/queries/courses";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, courseJsonLd } from "@/lib/seo/jsonld";

export async function generateStaticParams() {
  const slugs = await getAllCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}

interface PageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};
  return buildMetadata({
    seo: course.seo,
    fallbackTitle: course.title,
    fallbackDescription: course.shortDescription,
    path: `/cursuri/${course.slug}`,
    ogImageFallback: course.mainImage.src,
  });
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-8">
      <h2 className="text-espresso font-serif text-lg">{title}</h2>
      <ul className="text-espresso-soft/85 mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden="true" className="text-champagne-dark">
              —
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CourseDetailPage({ params }: PageParams) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const isBookable =
    course.status === "disponibil" ||
    course.status === "locuri_limitate" ||
    course.status === "grupa_completa";

  return (
    <>
      <JsonLdScript data={courseJsonLd(course)} />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Cursuri", path: "/cursuri" },
          { name: course.title, path: `/cursuri/${course.slug}` },
        ])}
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <div className="relative">
              <FigureImage image={course.mainImage} aspect="landscape" priority />
              <StatusBadge status={course.status} className="bg-pearl/90 absolute top-4 left-4" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-espresso font-serif text-3xl font-light sm:text-4xl">
              {course.title}
            </h1>
            {course.subtitle ? <p className="text-taupe-dark mt-2">{course.subtitle}</p> : null}
            <p className="text-espresso-soft/85 mt-4 leading-relaxed">{course.shortDescription}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-taupe-dark">Preț</dt>
                <dd>
                  <PriceTag
                    price={course.price}
                    currency={course.currency}
                    promoPrice={course.promoPrice}
                    className="text-espresso text-lg"
                  />
                </dd>
              </div>
              <div>
                <dt className="text-taupe-dark">Durată</dt>
                <dd className="text-espresso">{course.duration}</dd>
              </div>
              <div>
                <dt className="text-taupe-dark">Format</dt>
                <dd className="text-espresso">{course.format}</dd>
              </div>
              {course.availableSeats !== undefined ? (
                <div>
                  <dt className="text-taupe-dark">Locuri disponibile</dt>
                  <dd className="text-espresso">{course.availableSeats}</dd>
                </div>
              ) : null}
            </dl>

            <ButtonLink
              href={`/programare?curs=${course.slug}#curs`}
              variant={isBookable ? "primary" : "secondary"}
              className="mt-8"
            >
              {course.ctaLabel}
            </ButtonLink>

            <ListBlock title="Beneficii" items={course.benefits} />
            <ListBlock title="Ce este inclus" items={course.included} />
            <ListBlock title="Produse / kit incluse" items={course.kitItems} />
            <ListBlock title="Cerințe" items={course.requirements} />
          </Reveal>
        </Container>

        {course.fullDescription && course.fullDescription.length > 0 ? (
          <Container className="mt-16 max-w-3xl">
            <div className="portable-text text-espresso-soft/85">
              <PortableText value={course.fullDescription as never} />
            </div>
          </Container>
        ) : null}

        {course.curriculum.length > 0 ? (
          <Container className="mt-16 max-w-3xl">
            <h2 className="text-espresso font-serif text-2xl font-light">Programa cursului</h2>
            <ol className="mt-6 space-y-6">
              {course.curriculum.map((module, i) => (
                <li key={module.title} className="flex gap-4">
                  <span className="text-champagne-dark font-serif text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-espresso font-medium">{module.title}</p>
                    {module.description ? (
                      <p className="text-espresso-soft/80 mt-1 text-sm">{module.description}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        ) : null}

        {course.testimonial ? (
          <Container className="mt-16 max-w-2xl">
            <blockquote className="border-champagne text-espresso border-l-2 pl-6 text-lg leading-relaxed font-light italic">
              “{course.testimonial.quote}”
            </blockquote>
            <p className="text-taupe-dark mt-3 text-sm">— {course.testimonial.clientName}</p>
          </Container>
        ) : null}

        <Container className="mt-16 max-w-2xl">
          <div className="border-nude-soft bg-ivory border p-8 text-center">
            <h2 className="text-espresso font-serif text-xl">Te interesează acest curs?</h2>
            <p className="text-espresso-soft/85 mt-2 text-sm">
              Completează formularul de interes și te contactăm cu toate detaliile.
            </p>
            <ButtonLink href={`/programare?curs=${course.slug}#curs`} className="mt-6">
              {course.ctaLabel}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
