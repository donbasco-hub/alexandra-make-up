import Image from "next/image";
import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { formatPrice } from "@/lib/utils";
import type { CourseView } from "@/types/content";

export function AcademyEditorial({ title, courses }: { title: string; courses: CourseView[] }) {
  const featured = courses[0];

  return (
    <section className="bg-ink overflow-hidden py-4 md:py-8">
      <div className="flex flex-col md:min-h-[92vh] md:flex-row md:items-stretch">
        {featured ? (
          <div className="bg-ink-soft relative aspect-[4/5] w-full md:aspect-auto md:w-1/2">
            <Image
              src={featured.mainImage.src}
              alt={featured.mainImage.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="relative flex w-full flex-col justify-center px-6 py-16 md:w-1/2 md:px-14 lg:px-20">
          <Reveal>
            <p className="eyebrow-label text-rose-light mb-6">Academy</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-display-2 text-bone max-w-md text-balance">{title}</h2>
          </Reveal>

          <ul className="border-ink-soft mt-11 divide-y divide-solid">
            {courses.map((course, i) => (
              <Reveal key={course.id} delay={0.12 + i * 0.06}>
                <li>
                  <Link
                    href={`/cursuri/${course.slug}`}
                    className="group border-ink-soft flex items-baseline gap-4 border-t py-5 first:border-t-0"
                  >
                    <span className="text-rose-light/70 shrink-0 font-serif text-sm tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-bone group-hover:text-rose-light font-serif text-lg transition-colors sm:text-xl">
                      {course.title}
                    </span>
                    <span className="text-bone-dim ml-auto shrink-0 text-sm">
                      {formatPrice(course.price, course.currency)}
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <ArrowLink href="/cursuri" className="mt-9" tone="light">
              Toate cursurile →
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
