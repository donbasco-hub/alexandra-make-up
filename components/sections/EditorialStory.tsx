import { PortableText } from "@portabletext/react";

import { Container } from "@/components/ui/Container";
import { FigureImage } from "@/components/ui/FigureImage";
import { Reveal } from "@/components/motion/Reveal";
import type { HomepageView } from "@/types/content";

export function EditorialStory({ homepage }: { homepage: HomepageView }) {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-champagne-dark mb-3 text-xs font-medium tracking-[0.2em] uppercase">
            Studio
          </p>
          <h2 className="text-espresso font-serif text-3xl font-light text-balance sm:text-4xl">
            {homepage.editorialTitle}
          </h2>
          {homepage.editorialText ? (
            <div className="portable-text text-espresso-soft/85 mt-5">
              <PortableText value={homepage.editorialText as never} />
            </div>
          ) : null}
        </Reveal>
        {homepage.editorialImage ? (
          <Reveal delay={0.1}>
            <FigureImage image={homepage.editorialImage} aspect="portrait" />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
