import { Link } from "react-router-dom";

const variants = {
  solid: "bg-forest text-white hover:bg-forest-mid",
  light: "bg-white text-forest hover:bg-paper",
  line: "border border-white/70 text-white hover:bg-white/10",
  "line-dark": "border border-ink/20 text-ink hover:border-forest hover:text-forest",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant = "solid") {
  return `inline-flex min-h-11 items-center justify-center rounded-[2px] px-4 text-[0.95rem] font-semibold transition duration-200 hover:-translate-y-px active:translate-y-0 ${variants[variant]}`;
}

export function ButtonLink({
  href,
  variant = "solid",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link to={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </Link>
  );
}
