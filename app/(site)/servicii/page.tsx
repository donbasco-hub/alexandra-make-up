import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getServices } from "@/lib/queries/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Servicii de machiaj profesional",
    fallbackDescription:
      "Machiaj de ocazie și machiaj de mireasă în Râmnicu Vâlcea — servicii profesionale, adaptate fiecărui client.",
    path: "/servicii",
  });
}

export default async function ServiciiPage() {
  const services = await getServices();

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Servicii", path: "/servicii" },
        ])}
      />
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Servicii"
            title="Machiaj profesional pentru fiecare ocazie"
            intro="Fiecare serviciu este gândit pentru a scoate în evidență trăsăturile tale naturale, cu rezistență și confort pe toată durata evenimentului."
          />

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
