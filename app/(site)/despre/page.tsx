import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";

import { Container } from "@/components/ui/Container";
import { FigureImage } from "@/components/ui/FigureImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getAboutPage } from "@/lib/queries/about";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  return buildMetadata({
    seo: about.seo,
    fallbackTitle: "Despre Alexandra",
    fallbackDescription:
      "Povestea Alexandrei și a studioului de machiaj din Râmnicu Vâlcea — atenție la detalii, tehnică și încredere în sine.",
    path: "/despre",
  });
}

export default async function DesprePage() {
  const about = await getAboutPage();

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Despre", path: "/despre" },
        ])}
      />

      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-2">
          {about.portrait ? (
            <Reveal>
              <FigureImage image={about.portrait} aspect="portrait" priority />
            </Reveal>
          ) : null}
          <Reveal delay={0.1}>
            <h1 className="text-espresso font-serif text-3xl font-light sm:text-4xl">
              {about.pageTitle}
            </h1>
            {about.intro ? (
              <p className="text-espresso-soft/85 mt-5 leading-relaxed whitespace-pre-line">
                {about.intro}
              </p>
            ) : null}
          </Reveal>
        </Container>

        {about.story && about.story.length > 0 ? (
          <Container className="mt-16 max-w-3xl">
            <div className="portable-text text-espresso-soft/85">
              <PortableText value={about.story as never} />
            </div>
          </Container>
        ) : null}

        {about.values.length > 0 ? (
          <Container className="mt-20 max-w-4xl">
            <SectionHeading eyebrow="Principii" title="Cum lucrez" align="center" />
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {about.values.map((value, i) => (
                <Reveal key={value.title} delay={i * 0.08} className="text-center">
                  <h3 className="text-espresso font-serif text-lg">{value.title}</h3>
                  {value.description ? (
                    <p className="text-espresso-soft/80 mt-2 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  ) : null}
                </Reveal>
              ))}
            </div>
          </Container>
        ) : null}

        {about.studioDescription && about.studioDescription.length > 0 ? (
          <Container className="mt-20 max-w-3xl">
            <h2 className="text-espresso font-serif text-2xl font-light">Studioul</h2>
            <div className="portable-text text-espresso-soft/85 mt-4">
              <PortableText value={about.studioDescription as never} />
            </div>
          </Container>
        ) : null}

        {about.studioGallery.length > 0 ? (
          <Container className="mt-12">
            <div className="grid grid-cols-2 gap-4">
              {about.studioGallery.map((img, i) => (
                <FigureImage key={i} image={img} aspect="landscape" />
              ))}
            </div>
          </Container>
        ) : null}
      </section>
    </>
  );
}
