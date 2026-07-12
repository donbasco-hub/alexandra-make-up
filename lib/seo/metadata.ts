import type { Metadata } from "next";

import { siteUrl } from "@/lib/seo/site";
import type { SeoView } from "@/types/content";

export function buildMetadata({
  seo,
  fallbackTitle,
  fallbackDescription,
  path,
  ogImageFallback,
}: {
  seo?: SeoView;
  fallbackTitle: string;
  fallbackDescription: string;
  path: string;
  ogImageFallback?: string;
}): Metadata {
  const title = seo?.title || fallbackTitle;
  const description = seo?.description || fallbackDescription;
  const ogImage = seo?.ogImage || ogImageFallback || `${siteUrl}/opengraph-image`;
  const url = `${siteUrl}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: seo?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}
