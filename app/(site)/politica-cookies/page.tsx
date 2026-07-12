import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPageBody } from "@/components/LegalPageBody";
import { getLegalPageBySlug } from "@/lib/queries/legalPages";
import { buildMetadata } from "@/lib/seo/metadata";

const SLUG = "politica-cookies";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Politica de cookies",
    fallbackDescription: "Ce cookie-uri folosește alexandramakeup.ro și cum le poți controla.",
    path: `/${SLUG}`,
  });
}

export default async function CookiesPolicyPage() {
  const page = await getLegalPageBySlug(SLUG);
  if (!page) notFound();
  return <LegalPageBody page={page} />;
}
