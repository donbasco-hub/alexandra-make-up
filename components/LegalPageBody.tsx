import { PortableText } from "@portabletext/react";

import { Container } from "@/components/ui/Container";
import { DemoNotice } from "@/components/ui/DemoNotice";
import type { LegalPageView } from "@/types/content";

export function LegalPageBody({ page }: { page: LegalPageView }) {
  return (
    <section className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <h1 className="text-espresso font-serif text-3xl font-light sm:text-4xl">{page.title}</h1>
        {page.lastUpdated ? (
          <p className="text-taupe-dark mt-2 text-sm">
            Ultima actualizare: {new Date(page.lastUpdated).toLocaleDateString("ro-RO")}
          </p>
        ) : null}

        {page.isModelContent ? (
          <div className="mt-6">
            <DemoNotice>
              Acest text este un model orientativ și trebuie verificat/completat de administrator
              sau de un consultant juridic înainte de lansare.
            </DemoNotice>
          </div>
        ) : null}

        <div className="portable-text text-espresso-soft/85 mt-8">
          <PortableText value={page.body as never} />
        </div>
      </Container>
    </section>
  );
}
