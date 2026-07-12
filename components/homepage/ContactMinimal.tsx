import { Reveal } from "@/components/motion/Reveal";
import { telHref, whatsappHref } from "@/lib/utils";
import type { ContactInfoView } from "@/types/content";

export function ContactMinimal({ contact }: { contact: ContactInfoView }) {
  return (
    <section className="bg-pearl py-24 md:py-32">
      <div className="container-editorial flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <Reveal>
          <p className="eyebrow-label text-champagne-dark mb-6">Contact</p>
          <p className="text-espresso font-serif text-2xl font-light sm:text-3xl">
            {contact.city} · pe bază de programare
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-2 text-sm md:items-end">
          <a
            href={telHref(contact.phone)}
            className="text-espresso hover:text-champagne-dark transition-colors"
          >
            {contact.phone}
          </a>
          <a
            href={whatsappHref(
              contact.whatsapp,
              "Bună! Aș dori o programare la Alexandra Make Up.",
            )}
            className="text-espresso hover:text-champagne-dark transition-colors"
          >
            WhatsApp
          </a>
          {contact.instagramUrl ? (
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-espresso hover:text-champagne-dark transition-colors"
            >
              {contact.instagramHandle ?? "Instagram"}
            </a>
          ) : null}
          <a
            href="/contact"
            className="text-taupe-dark decoration-champagne mt-2 underline underline-offset-4"
          >
            Vezi locația →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
