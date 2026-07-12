import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "@/components/portfolio/Gallery";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getPortfolioCategories, getPortfolioItems } from "@/lib/queries/portfolio";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Portofoliu",
    fallbackDescription:
      "Portofoliu de machiaj — mireasă, soft glam, glam și editorial, realizat în studioul Alexandra Make Up din Râmnicu Vâlcea.",
    path: "/portofoliu",
  });
}

export default async function PortofoliuPage() {
  const [items, categories] = await Promise.all([getPortfolioItems(), getPortfolioCategories()]);

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Portofoliu", path: "/portofoliu" },
        ])}
      />
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Portofoliu"
            title="Machiaj în lucru, în lumină reală"
            intro="O selecție din lucrările realizate în studio, organizate pe categorii."
          />
          <div className="mt-14">
            <Gallery items={items} categories={categories} />
          </div>
        </Container>
      </section>
    </>
  );
}
