import { Container } from "@/components/ui/Container";
import { FigureImage } from "@/components/ui/FigureImage";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function AboutIntro({ homepage }: { homepage: HomepageView }) {
  if (!homepage.introTitle && !homepage.introText) return null;

  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        {homepage.introImage ? (
          <Reveal className="md:order-1">
            <FigureImage image={homepage.introImage} aspect="portrait" />
          </Reveal>
        ) : null}
        <Reveal className={homepage.introImage ? "md:order-2" : ""} delay={0.1}>
          <p className="text-champagne-dark mb-3 text-xs font-medium tracking-[0.2em] uppercase">
            Despre Alexandra
          </p>
          <h2 className="text-espresso font-serif text-3xl font-light text-balance sm:text-4xl">
            {homepage.introTitle}
          </h2>
          {homepage.introText ? (
            <p className="text-espresso-soft/85 mt-5 leading-relaxed">{homepage.introText}</p>
          ) : null}
          <ArrowLink href="/despre" className="mt-6">
            Citește povestea completă →
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}
