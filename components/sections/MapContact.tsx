import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapEmbed } from "@/components/MapEmbed";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { telHref, whatsappHref } from "@/lib/utils";
import type { ContactInfoView } from "@/types/content";

export function MapContact({ contact }: { contact: ContactInfoView }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Locație" title="Vino în studio" />
          <ul className="text-espresso-soft mt-6 space-y-3 text-sm">
            <li>{contact.address}</li>
            <li>
              <a href={telHref(contact.phone)} className="hover:text-espresso">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={whatsappHref(contact.whatsapp)} className="hover:text-espresso">
                Scrie pe WhatsApp
              </a>
            </li>
            <li>{contact.scheduleNote}</li>
          </ul>
          {contact.isPlaceholder ? (
            <div className="mt-5">
              <DemoNotice>Date de contact demonstrative — de completat din Studio</DemoNotice>
            </div>
          ) : null}
        </div>
        <MapEmbed address={contact.address} googleMapsUrl={contact.googleMapsUrl} />
      </Container>
    </section>
  );
}
