import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container className="max-w-xl text-center">
        <p className="text-champagne-dark font-serif text-6xl">404</p>
        <h1 className="text-espresso mt-4 font-serif text-3xl font-light">
          Pagina nu a fost găsită
        </h1>
        <p className="text-espresso-soft/85 mt-4">
          Se pare că pagina pe care o cauți nu mai există sau adresa a fost scrisă greșit.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Înapoi la pagina principală</ButtonLink>
          <Link
            href="/contact"
            className="border-espresso text-espresso inline-flex items-center border px-7 py-3.5 text-sm"
          >
            Contactează-ne
          </Link>
        </div>
      </Container>
    </section>
  );
}
