import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="text-champagne-dark mb-3 text-xs font-medium tracking-[0.2em] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-espresso text-3xl font-light text-balance sm:text-4xl">{title}</h2>
      {intro ? (
        <p className="text-espresso-soft/80 mt-4 text-base leading-relaxed">{intro}</p>
      ) : null}
    </div>
  );
}
