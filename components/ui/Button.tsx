import Link from "next/link";

import { cn } from "@/lib/utils";

type ButtonStyle = "primary" | "secondary" | "ghost";

const baseClasses =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm tracking-wide transition-colors duration-300 focus-visible:outline-2";

const styleClasses: Record<ButtonStyle, string> = {
  primary: "bg-espresso text-pearl hover:bg-espresso-soft",
  secondary: "border border-espresso text-espresso hover:bg-espresso hover:text-pearl",
  ghost:
    "text-espresso underline underline-offset-4 decoration-champagne hover:decoration-espresso",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonStyle;
  className?: string;
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonLinkProps) {
  const classes = cn(baseClasses, styleClasses[variant], className);
  if (
    external ||
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:")
  ) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonStyle }) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        baseClasses,
        styleClasses[variant],
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
