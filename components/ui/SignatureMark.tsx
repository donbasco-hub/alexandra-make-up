import { cn } from "@/lib/utils";

/**
 * Recurring brand mark — a hand-drawn signature flourish used as a
 * transition device between scenes and next to Alexandra's own words,
 * instead of a generic divider line.
 */
export function SignatureMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 32"
      aria-hidden="true"
      className={cn("h-6 w-32 text-current", className)}
    >
      <path
        d="M2 24C16 6 24 6 30 18C36 30 44 8 54 8C64 8 66 26 76 26C86 26 90 4 100 4C110 4 112 24 124 24C132 24 136 14 144 14C149 14 152 17 158 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
