import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { HomepageView } from "@/types/content";

export function FinalCta({ homepage }: { homepage: HomepageView }) {
  return (
    <section className="bg-espresso text-pearl py-20 md:py-28">
      <Container className="text-center">
        <h2 className="font-serif text-3xl font-light text-balance sm:text-4xl">
          {homepage.finalCtaTitle}
        </h2>
        {homepage.finalCtaText ? (
          <p className="text-pearl/80 mx-auto mt-4 max-w-xl">{homepage.finalCtaText}</p>
        ) : null}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/programare" className="bg-pearl text-espresso hover:bg-champagne">
            Programează un machiaj
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="secondary"
            className="border-pearl text-pearl hover:bg-pearl hover:text-espresso"
          >
            Contactează-ne
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
