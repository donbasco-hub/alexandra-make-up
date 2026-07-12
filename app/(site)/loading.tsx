import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function SiteLoading() {
  return (
    <section className="py-16 md:py-24" aria-busy="true" aria-live="polite">
      <Container>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-4 h-4 w-full max-w-md" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[4/5] w-full" />
              <Skeleton className="mt-4 h-5 w-2/3" />
              <Skeleton className="mt-2 h-4 w-1/2" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
