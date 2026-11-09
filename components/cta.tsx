import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: Props) {
  const base =
    "group inline-flex items-center gap-3 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] transition-[background-color,color,border-color,gap] duration-500 ease-[var(--ease-out-expo)] hover:gap-5";
  const look =
    variant === "primary"
      ? "bg-accent text-bg hover:bg-ink"
      : "border border-rule text-soft hover:border-accent/50 hover:text-ink";

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(base, look, className)}
    >
      {children}
      <span aria-hidden>→</span>
    </a>
  );
}
