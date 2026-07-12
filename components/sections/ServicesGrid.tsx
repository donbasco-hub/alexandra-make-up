import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/sections/ServiceCard";
import type { HomepageView, ServiceView } from "@/types/content";

export function ServicesGrid({
  homepage,
  services,
}: {
  homepage: HomepageView;
  services: ServiceView[];
}) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Servicii"
            title={homepage.servicesTitle}
            intro={homepage.servicesIntro}
          />
          <ArrowLink href="/servicii" className="shrink-0">
            Toate serviciile →
          </ArrowLink>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
