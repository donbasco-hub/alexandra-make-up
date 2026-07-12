import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPageBody } from "@/components/LegalPageBody";
import { getLegalPageBySlug } from "@/lib/queries/legalPages";
import { buildMetadata } from "@/lib/seo/metadata";

const SLUG = "politica-de-confidentialitate";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    fallbackTitle: "Politica de confidențialitate",
    fallbackDescription: "Cum colectăm și folosim datele tale personale pe alexandramakeup.ro.",
    path: `/${SLUG}`,
  });
}

export default async function PrivacyPolicyPage() {
  const page = await getLegalPageBySlug(SLUG);
  if (!page) notFound();
  return <LegalPageBody page={page} />;
}
