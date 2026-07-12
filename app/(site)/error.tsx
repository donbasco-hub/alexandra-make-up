"use client";

import { useEffect } from "react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-24 md:py-32">
      <Container className="max-w-xl text-center">
        <h1 className="text-espresso font-serif text-3xl font-light">A apărut o eroare</h1>
        <p className="text-espresso-soft/85 mt-4">
          Ne cerem scuze pentru neplăcere. Te rugăm să încerci din nou sau să revii pe pagina
          principală.
        </p>
        <Button onClick={() => reset()} className="mt-8">
          Încearcă din nou
        </Button>
      </Container>
    </section>
  );
}
