import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPageBody } from "@/components/LegalPageBody";
import { getLegalPageBySlug } from "@/lib/queries/legalPages";
import { buildMetadata } from "@/lib/seo/metadata";

const SLUG = "termeni-si-conditii";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Termeni și condiții",
    fallbackDescription: "Termenii și condițiile de utilizare a site-ului alexandramakeup.ro.",
    path: `/${SLUG}`,
  });
}

export default async function TermsPage() {
  const page = await getLegalPageBySlug(SLUG);
  if (!page) notFound();
  return <LegalPageBody page={page} />;
}
