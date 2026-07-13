import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { MapEmbed } from "@/components/MapEmbed";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { getContactInfo } from "@/lib/queries/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { telHref, whatsappHref } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Contact",
    fallbackDescription:
      "Datele de contact ale studioului Alexandra Make Up din Râmnicu Vâlcea: telefon, WhatsApp, Instagram și locație.",
    path: "/contact",
  });
}

export default async function ContactPage() {
  const contact = await getContactInfo();

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd([
          { name: "Acasă", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-14 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Hai să vorbim"
              intro="Scrie-ne sau sună-ne — răspundem cât mai curând posibil."
            />

            {contact.isPlaceholder ? (
              <div className="mt-6">
                <DemoNotice>
                  Date de contact demonstrative — de completat din Sanity Studio
                </DemoNotice>
              </div>
            ) : null}

            <dl className="mt-8 space-y-6 text-sm">
              <div>
                <dt className="text-taupe-dark text-xs tracking-wide uppercase">Studio</dt>
                <dd className="text-espresso mt-1">
                  {contact.businessName}, {contact.city}
                </dd>
              </div>
              <div>
                <dt className="text-taupe-dark text-xs tracking-wide uppercase">Adresă</dt>
                <dd className="text-espresso mt-1">{contact.address}</dd>
              </div>
              <div>
                <dt className="text-taupe-dark text-xs tracking-wide uppercase">Telefon</dt>
                <dd className="mt-1">
                  <a href={telHref(contact.phone)} className="text-espresso hover:underline">
                    {contact.phone}
                  </a>
                </dd>
              </div>
              {contact.email ? (
                <div>
                  <dt className="text-taupe-dark text-xs tracking-wide uppercase">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${contact.email}`} className="text-espresso hover:underline">
                      {contact.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-taupe-dark text-xs tracking-wide uppercase">Program</dt>
                <dd className="text-espresso mt-1">{contact.scheduleNote}</dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink
                href={whatsappHref(contact.whatsapp, "Bună! Aș dori mai multe detalii.")}
                external
              >
                Scrie pe WhatsApp
              </ButtonLink>
              <ButtonLink href={telHref(contact.phone)} variant="secondary" external>
                Sună acum
              </ButtonLink>
              {contact.instagramUrl ? (
                <ButtonLink href={contact.instagramUrl} variant="secondary" external>
                  Instagram
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <MapEmbed
            address={contact.address}
            googleMapsUrl={contact.googleMapsUrl}
            phone={contact.phone}
            fallbackImage={contact.locationImage}
          />
        </Container>
      </section>
    </>
  );
}
