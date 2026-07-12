import Link from "next/link";

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`text-espresso decoration-champagne hover:decoration-espresso inline-flex items-center gap-2 text-sm underline underline-offset-4 transition-colors ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}
