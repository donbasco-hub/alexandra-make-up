import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function BookingProcess({ homepage }: { homepage: HomepageView }) {
  if (homepage.processSteps.length === 0) return null;

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="Programare" title={homepage.processTitle} align="center" />

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {homepage.processSteps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} className="text-center">
              <span className="text-champagne-dark font-serif text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-espresso mt-4 font-serif text-lg">{step.title}</h3>
              {step.description ? (
                <p className="text-espresso-soft/80 mt-2 text-sm leading-relaxed">
                  {step.description}
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/programare">Programează-te acum</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
