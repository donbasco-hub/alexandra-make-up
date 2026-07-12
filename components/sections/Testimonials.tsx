import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/motion/Reveal";
import type { TestimonialView } from "@/types/content";

function Stars({ rating }: { rating: number }) {
  return (
    <div aria-label={`${rating} din 5 stele`} className="text-champagne-dark flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">
          {i < rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export function Testimonials({ testimonials }: { testimonials: TestimonialView[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="Testimoniale" title="Ce spun clientele" align="center" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <figure className="border-nude-soft bg-pearl flex h-full flex-col border p-7">
                <Stars rating={t.rating} />
                <blockquote className="text-espresso-soft/90 mt-4 flex-1 text-sm leading-relaxed">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="text-espresso text-sm font-medium">{t.clientName}</p>
                  {t.context ? <p className="text-taupe-dark text-xs">{t.context}</p> : null}
                  {t.isDemoContent ? (
                    <DemoNotice>
                      <span className="mt-2 inline-block">Conținut demonstrativ</span>
                    </DemoNotice>
                  ) : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
