import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { telHref, whatsappHref } from "@/lib/utils";
import type { ContactInfoView, FooterView, SiteSettingsView } from "@/types/content";

export function Footer({
  footer,
  contact,
  siteSettings,
}: {
  footer: FooterView;
  contact: ContactInfoView;
  siteSettings: SiteSettingsView;
}) {
  return (
    <footer className="border-nude-soft bg-ivory border-t">
      <Container className="grid gap-10 py-16 md:grid-cols-3">
        <div>
          <p className="text-espresso font-serif text-xl">{siteSettings.wordmark}</p>
          {footer.footerText ? (
            <p className="text-espresso-soft/80 mt-4 max-w-sm text-sm leading-relaxed">
              {footer.footerText}
            </p>
          ) : null}
        </div>

        <div className="text-espresso-soft text-sm">
          <p className="text-espresso mb-3 font-medium">Contact</p>
          <ul className="space-y-2">
            <li>{contact.city}</li>
            <li>
              <a href={telHref(contact.phone)} className="hover:text-espresso">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={whatsappHref(contact.whatsapp, contact.whatsappMessage)} className="hover:text-espresso">
                WhatsApp
              </a>
            </li>
            {contact.email ? (
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-espresso">
                  {contact.email}
                </a>
              </li>
            ) : null}
            {contact.instagramUrl ? (
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso"
                >
                  {contact.instagramHandle ?? "Instagram"}
                </a>
              </li>
            ) : null}
            {contact.facebookUrl ? (
              <li>
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso"
                >
                  Facebook
                </a>
              </li>
            ) : null}
            {contact.tiktokUrl ? (
              <li>
                <a
                  href={contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-espresso"
                >
                  TikTok
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div className="text-espresso-soft text-sm">
          <p className="text-espresso mb-3 font-medium">Informații</p>
          <ul className="space-y-2">
            {footer.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-espresso">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-nude-soft border-t py-6">
        <Container>
          <p className="text-taupe-dark text-xs">{footer.copyrightText}</p>
        </Container>
      </div>
    </footer>
  );
}
