import Link from "next/link";

import { cn } from "@/lib/utils";

export function ArrowLink({
  href,
  children,
  className,
  tone = "default",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "light";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 text-sm underline underline-offset-4 transition-colors",
        tone === "light"
          ? "text-bone decoration-rose-light hover:decoration-bone"
          : "text-espresso decoration-champagne hover:decoration-espresso",
        className,
      )}
    >
      {children}
    </Link>
  );
}
