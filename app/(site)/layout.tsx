import type { Metadata } from "next";
import { VisualEditing } from "next-sanity/visual-editing";

import "../globals.css";
import { fontSans, fontSerif } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { CookieConsent } from "@/components/CookieConsent";
import { SignatureCursor } from "@/components/ui/SignatureCursor";
import { getContactInfo } from "@/lib/queries/contact";
import {
  getFooter,
  getNavigation,
  getSeoDefaults,
  getSiteSettings,
} from "@/lib/queries/siteSettings";
import { isDraftModeEnabled } from "@/sanity/lib/fetch";
import { siteUrl } from "@/lib/seo/site";
import { organizationJsonLd } from "@/lib/seo/jsonld";
import { JsonLdScript } from "@/components/seo/JsonLdScript";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoDefaults();
  return {
    metadataBase: new URL(siteUrl),
    title: { template: seo.titleTemplate, default: seo.defaultTitle },
    description: seo.defaultDescription,
    keywords: seo.keywords,
    verification: seo.googleSiteVerification ? { google: seo.googleSiteVerification } : undefined,
    openGraph: {
      type: "website",
      locale: "ro_RO",
      siteName: "Alexandra Make Up",
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      url: siteUrl,
      images: [{ url: `${siteUrl}/opengraph-image` }],
    },
    twitter: {
      card: "summary_large_image",
      site: seo.twitterHandle,
      images: [`${siteUrl}/opengraph-image`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [navigation, siteSettings, footer, contact, preview] = await Promise.all([
    getNavigation(),
    getSiteSettings(),
    getFooter(),
    getContactInfo(),
    isDraftModeEnabled(),
  ]);

  return (
    <html
      lang="ro"
      data-scroll-behavior="smooth"
      className={`${fontSerif.variable} ${fontSans.variable}`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <JsonLdScript data={organizationJsonLd(contact)} />
        <SkipToContent />
        <Header navigation={navigation} siteSettings={siteSettings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer footer={footer} contact={contact} siteSettings={siteSettings} />
        {siteSettings.showWhatsappButton ? (
          <WhatsAppButton whatsapp={contact.whatsapp} message={contact.whatsappMessage} />
        ) : null}
        {siteSettings.showCookieBanner ? (
          <CookieConsent analyticsEnabled={siteSettings.analyticsEnabled} />
        ) : null}
        {preview ? <VisualEditing /> : null}
        <SignatureCursor />
      </body>
    </html>
  );
}
