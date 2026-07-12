import { sanityFetch } from "@/sanity/lib/fetch";
import { mapSiteSettings, mapNavigation, mapFooter, mapSeoDefaults } from "@/lib/mappers";
import { demoSiteSettings, demoNavigation, demoFooter, demoSeoDefaults } from "@/lib/demo-data";
import type { SiteSettings, Navigation, Footer, SeoDefaults } from "@/types/sanity";
import type {
  SiteSettingsView,
  NavigationView,
  FooterView,
  SeoDefaultsView,
} from "@/types/content";

export async function getSiteSettings(): Promise<SiteSettingsView> {
  const data = await sanityFetch<SiteSettings>({
    query: `*[_type == "siteSettings"][0]{
      wordmark, tagline, logo, defaultOgImage, showWhatsappButton, showCookieBanner, analyticsEnabled
    }`,
    tags: ["siteSettings"],
  });
  return data ? mapSiteSettings(data) : demoSiteSettings;
}

export async function getNavigation(): Promise<NavigationView> {
  const data = await sanityFetch<Navigation>({
    query: `*[_type == "navigation"][0]{ links, primaryCtaLabel }`,
    tags: ["navigation"],
  });
  return data ? mapNavigation(data) : demoNavigation;
}

export async function getFooter(): Promise<FooterView> {
  const data = await sanityFetch<Footer>({
    query: `*[_type == "footer"][0]{ footerText, links, copyrightText }`,
    tags: ["footer"],
  });
  return data ? mapFooter(data) : demoFooter;
}

export async function getSeoDefaults(): Promise<SeoDefaultsView> {
  const data = await sanityFetch<SeoDefaults>({
    query: `*[_type == "seoDefaults"][0]{
      titleTemplate, defaultTitle, defaultDescription, keywords, twitterHandle, googleSiteVerification
    }`,
    tags: ["seoDefaults"],
  });
  return data ? mapSeoDefaults(data) : demoSeoDefaults;
}
