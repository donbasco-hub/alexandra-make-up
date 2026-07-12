import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import type { FaqView } from "@/types/content";

export function FaqSection({ faqs }: { faqs: FaqView[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Întrebări frecvente"
          title="Ce te-ar putea interesa"
          align="center"
        />
        <div className="mt-12">
          <FaqAccordion faqs={faqs} />
        </div>
      </Container>
    </section>
  );
}
