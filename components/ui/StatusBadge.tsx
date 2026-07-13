import { cn } from "@/lib/utils";
import type { CourseStatus } from "@/types/content";

const labels: Record<CourseStatus, string> = {
  disponibil: "Disponibil",
  locuri_limitate: "Locuri limitate",
  grupa_completa: "Grupă completă",
  in_pregatire: "În pregătire",
  indisponibil: "Indisponibil",
};

const styles: Record<CourseStatus, string> = {
  disponibil: "bg-champagne/20 text-champagne-dark border-champagne/40",
  locuri_limitate: "bg-champagne/35 text-champagne-dark border-champagne/60",
  grupa_completa: "bg-nude-soft text-espresso-soft border-nude",
  in_pregatire: "bg-taupe/15 text-taupe-dark border-taupe/30",
  indisponibil: "bg-transparent text-taupe-dark border-taupe/30",
};

const darkStyles: Record<CourseStatus, string> = {
  disponibil: "bg-rose/20 text-rose-light border-rose/40",
  locuri_limitate: "bg-rose/35 text-rose-light border-rose/60",
  grupa_completa: "bg-bone/10 text-bone-dim border-bone/20",
  in_pregatire: "bg-bone/5 text-bone-dim border-bone/20",
  indisponibil: "bg-transparent text-bone-dim border-bone/20",
};

export function StatusBadge({
  status,
  tone = "light",
  className,
}: {
  status: CourseStatus;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-3 py-1 text-xs tracking-wide uppercase",
        tone === "dark" ? darkStyles[status] : styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}
