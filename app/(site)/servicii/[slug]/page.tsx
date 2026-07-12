import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";

import { Container } from "@/components/ui/Container";
import { FigureImage } from "@/components/ui/FigureImage";
import { PriceTag } from "@/components/ui/PriceTag";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getAllServiceSlugs, getServiceBySlug } from "@/lib/queries/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";

export async function generateStaticParams() {
  const slugs = await getAllServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

interface PageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    seo: service.seo,
    fallbackTitle: service.name,
    fallbackDescription: service.shortDescription,
    path: `/servicii/${service.slug}`,
    ogImageFallback: service.mainImage.src,
  });
}

export default async function ServiceDetailPage({ params }: PageParams) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLdScript data={serviceJsonLd(service)} />
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Servicii", path: "/servicii" },
          { name: service.name, path: `/servicii/${service.slug}` },
        ])}
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <FigureImage image={service.mainImage} aspect="portrait" priority />
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-espresso font-serif text-3xl font-light sm:text-4xl">
              {service.name}
            </h1>
            <p className="text-espresso-soft/85 mt-4 leading-relaxed">{service.shortDescription}</p>

            <div className="mt-6 flex items-center gap-6 text-sm">
              <PriceTag
                price={service.price}
                currency={service.currency}
                prefix={service.pricePrefix}
                className="text-espresso text-lg"
              />
              <span className="text-taupe-dark">{service.duration}</span>
            </div>

            <ButtonLink href={`/programare?serviciu=${service.slug}`} className="mt-8">
              Programează acest serviciu
            </ButtonLink>

            {service.benefits.length > 0 ? (
              <div className="mt-10">
                <h2 className="text-espresso font-serif text-lg">Beneficii</h2>
                <ul className="text-espresso-soft/85 mt-3 space-y-2 text-sm">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden="true" className="text-champagne-dark">
                        —
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {service.included.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-espresso font-serif text-lg">Ce este inclus</h2>
                <ul className="text-espresso-soft/85 mt-3 space-y-2 text-sm">
                  {service.included.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden="true" className="text-champagne-dark">
                        —
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {service.recommendations.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-espresso font-serif text-lg">
                  Recomandări înainte de programare
                </h2>
                <ul className="text-espresso-soft/85 mt-3 space-y-2 text-sm">
                  {service.recommendations.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden="true" className="text-champagne-dark">
                        —
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Reveal>
        </Container>

        {service.longDescription && service.longDescription.length > 0 ? (
          <Container className="mt-16 max-w-3xl">
            <div className="portable-text text-espresso-soft/85">
              <PortableText value={service.longDescription as never} />
            </div>
          </Container>
        ) : null}

        {service.gallery.length > 0 ? (
          <Container className="mt-16">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {service.gallery.map((img, i) => (
                <FigureImage key={i} image={img} aspect="portrait" />
              ))}
            </div>
          </Container>
        ) : null}
      </section>
    </>
  );
}
