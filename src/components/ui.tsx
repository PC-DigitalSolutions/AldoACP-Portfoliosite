import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-cyan text-[#04121a] shadow-[0_14px_40px_-14px_rgba(56,225,255,0.7)] hover:shadow-[0_18px_50px_-14px_rgba(56,225,255,0.9)] hover:brightness-110",
  gold: "bg-gold text-[#1c1405] shadow-[0_14px_40px_-14px_rgba(246,189,74,0.7)] hover:brightness-110",
  ghost:
    "border border-border bg-white/[0.03] text-foreground hover:border-cyan/60 hover:bg-white/[0.06]",
};

export function CTA({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const cls =
    `group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight transition-all duration-200 ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow text-cyan/80">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-muted leading-relaxed">{intro}</p> : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  );
}
