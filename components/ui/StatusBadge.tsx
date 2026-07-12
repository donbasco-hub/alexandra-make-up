import { cn } from "@/lib/utils";
import type { CourseStatus } from "@/types/content";

const labels: Record<CourseStatus, string> = {
  disponibil: "Disponibil",
  grupa_completa: "Grupă completă",
  in_pregatire: "În pregătire",
  indisponibil: "Indisponibil",
};

const styles: Record<CourseStatus, string> = {
  disponibil: "bg-champagne/20 text-champagne-dark border-champagne/40",
  grupa_completa: "bg-nude-soft text-espresso-soft border-nude",
  in_pregatire: "bg-taupe/15 text-taupe-dark border-taupe/30",
  indisponibil: "bg-transparent text-taupe-dark border-taupe/30",
};

export function StatusBadge({ status, className }: { status: CourseStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-3 py-1 text-xs tracking-wide uppercase",
        styles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}
