import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FigureImage } from "@/components/ui/FigureImage";
import type { ContactInfoView, PortfolioItemView } from "@/types/content";

export function InstagramSection({
  title,
  items,
  contact,
}: {
  title: string;
  items: PortfolioItemView[];
  contact: ContactInfoView;
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={contact.instagramHandle} title={title} align="center" />
        <div className="mt-10 grid grid-cols-3 gap-3 md:grid-cols-6">
          {items.slice(0, 6).map((item) => (
            <a
              key={item.id}
              href={contact.instagramUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <FigureImage
                image={item.mainImage}
                aspect="square"
                sizes="(min-width: 768px) 16vw, 33vw"
              />
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={contact.instagramUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-espresso decoration-champagne text-sm underline underline-offset-4"
          >
            Urmărește {contact.instagramHandle} →
          </a>
        </div>
      </Container>
    </section>
  );
}
