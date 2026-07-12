import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { FigureImage } from "@/components/ui/FigureImage";
import { Reveal } from "@/components/motion/Reveal";
import type { PortfolioItemView } from "@/types/content";

export function GallerySelection({ title, items }: { title: string; items: PortfolioItemView[] }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Portofoliu" title={title} />
          <ArrowLink href="/portofoliu" className="shrink-0">
            Vezi tot portofoliul →
          </ArrowLink>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.slice(0, 8).map((item, i) => (
            <Reveal
              key={item.id}
              delay={(i % 4) * 0.06}
              className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}
            >
              <FigureImage image={item.mainImage} aspect={i % 5 === 0 ? "square" : "portrait"} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
