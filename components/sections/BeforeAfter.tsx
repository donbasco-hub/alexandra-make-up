import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FigureImage } from "@/components/ui/FigureImage";
import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function BeforeAfter({ homepage }: { homepage: HomepageView }) {
  if (homepage.beforeAfterPairs.length === 0) return null;

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Rezultate"
          title={homepage.beforeAfterTitle}
          intro={homepage.beforeAfterIntro}
          align="center"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {homepage.beforeAfterPairs.map((pair, i) => (
            <Reveal key={i} delay={i * 0.1}>
              {pair.label ? (
                <p className="text-taupe-dark mb-3 text-sm tracking-wide uppercase">{pair.label}</p>
              ) : null}
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <FigureImage image={pair.before} aspect="portrait" />
                  <span className="bg-pearl/90 text-espresso absolute top-3 left-3 px-2 py-1 text-[0.65rem] tracking-widest uppercase">
                    Înainte
                  </span>
                </div>
                <div className="relative">
                  <FigureImage image={pair.after} aspect="portrait" />
                  <span className="bg-espresso/90 text-pearl absolute top-3 left-3 px-2 py-1 text-[0.65rem] tracking-widest uppercase">
                    După
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
